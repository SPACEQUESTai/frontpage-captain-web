(()=>{var wv=Object.defineProperty;var Tv=(r,e,t)=>e in r?wv(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var It=(r,e,t)=>()=>{if(t)throw t[0];try{return r&&(e=r(r=0)),e}catch(i){throw t=[i],i}};var Ev=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var De=(r,e,t)=>Tv(r,typeof e!="symbol"?e+"":e,t);function br(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function Tm(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}var fn,wa,Uf,Pi,Xt,In,Lt,Cf,Av,Cv,Em,Rv,Pv,mi,ti,Tr,Tc,rr,un,Of,pc,Am,zi,Iv,Lv,_m,Bf,Ps,Sf,zf,Dv,Nv,$t,ir,Rf,kf,vn,xc,Cm,Rm,Ec,Ta,Pm,Ea,Fv,mc,Uv,Hf,Kr,Pf,Im,cn,Mf,xm,gc,Vf,Gf,Qr,Wf,Ki,ii,Jt,Is,Ov,vc,Xf,Lm,Dm,Nm,yn,Bv,co,vm,yc,Sa,zv,Fm,Ac,jr,As,kv,If,Hv,ym,ho,Sc,Cc,Rc,Um,nr,Om,Bm,Vv,Mc,Gv,Wv,uo,Sm,Xv,Pn,Ma,es,Pa,Ii,qv,Lf,zm,Yv,Ln,Df,km,Hm,Nf,Vm,Gm,Zv,Jv,$v,Wm,Kv,Qv,po,Xm,jv,Mm,xn,va,lo,qm,Ym,Ft,ya,bf,Zm,Jm,bm,wr,ey,qf,Aa,hn,fo,gt,ty,iy,ny,ry,sy,oy,Cs,Ls,$m,wf,Tf,Yf,Ca,Bi,ay,Zf,ly,Jf,$r,Ff,$f,cy,hy,uy,ba,bc,Km,ai,Kf,Qm,fy,dy,Pc,jm,py,Qf,jf,my,gy,_y,ed,Qi,Rs,_c,xy,wm,vy,Ef,Ra,eg,yy,wc,Sy,My,Af,ki,by,wy,Ty,Ey,Ay,Cy,Ry,Py,Iy,Ly,Dy,Ny,Fy,Uy,Oy,By,zy,ky,td=It(()=>{fn={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},wa={duration:.5,overwrite:!1,delay:0},In=1e8,Lt=1/In,Cf=Math.PI*2,Av=Cf/4,Cv=0,Em=Math.sqrt,Rv=Math.cos,Pv=Math.sin,mi=function(e){return typeof e=="string"},ti=function(e){return typeof e=="function"},Tr=function(e){return typeof e=="number"},Tc=function(e){return typeof e>"u"},rr=function(e){return typeof e=="object"},un=function(e){return e!==!1},Of=function(){return typeof window<"u"},pc=function(e){return ti(e)||mi(e)},Am=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},zi=Array.isArray,Iv=/random\([^)]+\)/g,Lv=/,\s*/g,_m=/(?:-?\.?\d|\.)+/gi,Bf=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Ps=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Sf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,zf=/[+-]=-?[.\d]+/,Dv=/[^,'"\[\]\s]+/gi,Nv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,vn={},xc={},Rm=function(e){return(xc=co(e,vn))&&ki},Ec=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ta=function(e,t){return!t&&console.warn(e)},Pm=function(e,t){return e&&(vn[e]=t)&&xc&&(xc[e]=t)||vn},Ea=function(){return 0},Fv={suppressEvents:!0,isStart:!0,kill:!1},mc={suppressEvents:!0,kill:!1},Uv={suppressEvents:!0},Hf={},Kr=[],Pf={},cn={},Mf={},xm=30,gc=[],Vf="",Gf=function(e){var t=e[0],i,n;if(rr(t)||ti(t)||(e=[e]),!(i=(t._gsap||{}).harness)){for(n=gc.length;n--&&!gc[n].targetTest(t););i=gc[n]}for(n=e.length;n--;)e[n]&&(e[n]._gsap||(e[n]._gsap=new Yf(e[n],i)))||e.splice(n,1);return e},Qr=function(e){return e._gsap||Gf(Ln(e))[0]._gsap},Wf=function(e,t,i){return(i=e[t])&&ti(i)?e[t]():Tc(i)&&e.getAttribute&&e.getAttribute(t)||i},Ki=function(e,t){return(e=e.split(",")).forEach(t)||e},ii=function(e){return Math.round(e*1e5)/1e5||0},Jt=function(e){return Math.round(e*1e7)/1e7||0},Is=function(e,t){var i=t.charAt(0),n=parseFloat(t.substr(2));return e=parseFloat(e),i==="+"?e+n:i==="-"?e-n:i==="*"?e*n:e/n},Ov=function(e,t){for(var i=t.length,n=0;e.indexOf(t[n])<0&&++n<i;);return n<i},vc=function(){var e=Kr.length,t=Kr.slice(0),i,n;for(Pf={},Kr.length=0,i=0;i<e;i++)n=t[i],n&&n._lazy&&(n.render(n._lazy[0],n._lazy[1],!0)._lazy=0)},Xf=function(e){return!!(e._initted||e._startAt||e.add)},Lm=function(e,t,i,n){Kr.length&&!Pi&&vc(),e.render(t,i,n||!!(Pi&&t<0&&Xf(e))),Kr.length&&!Pi&&vc()},Dm=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Dv).length<2?t:mi(e)?e.trim():e},Nm=function(e){return e},yn=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Bv=function(e){return function(t,i){for(var n in i)n in t||n==="duration"&&e||n==="ease"||(t[n]=i[n])}},co=function(e,t){for(var i in t)e[i]=t[i];return e},vm=function r(e,t){for(var i in t)i!=="__proto__"&&i!=="constructor"&&i!=="prototype"&&(e[i]=rr(t[i])?r(e[i]||(e[i]={}),t[i]):t[i]);return e},yc=function(e,t){var i={},n;for(n in e)n in t||(i[n]=e[n]);return i},Sa=function(e){var t=e.parent||$t,i=e.keyframes?Bv(zi(e.keyframes)):yn;if(un(e.inherit))for(;t;)i(e,t.vars.defaults),t=t.parent||t._dp;return e},zv=function(e,t){for(var i=e.length,n=i===t.length;n&&i--&&e[i]===t[i];);return i<0},Fm=function(e,t,i,n,s){i===void 0&&(i="_first"),n===void 0&&(n="_last");var o=e[n],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[i],e[i]=t),t._next?t._next._prev=t:e[n]=t,t._prev=o,t.parent=t._dp=e,t},Ac=function(e,t,i,n){i===void 0&&(i="_first"),n===void 0&&(n="_last");var s=t._prev,o=t._next;s?s._next=o:e[i]===t&&(e[i]=o),o?o._prev=s:e[n]===t&&(e[n]=s),t._next=t._prev=t.parent=null},jr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},As=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var i=e;i;)i._dirty=1,i=i.parent;return e},kv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},If=function(e,t,i,n){return e._startAt&&(Pi?e._startAt.revert(mc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,n))},Hv=function r(e){return!e||e._ts&&r(e.parent)},ym=function(e){return e._repeat?ho(e._tTime,e=e.duration()+e._rDelay)*e:0},ho=function(e,t){var i=Math.floor(e=Jt(e/t));return e&&i===e?i-1:i},Sc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Cc=function(e){return e._end=Jt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Rc=function(e,t){var i=e._dp;return i&&i.smoothChildTiming&&e._ts&&(e._start=Jt(i._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Cc(e),i._dirty||As(i,e)),e},Um=function(e,t){var i;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(i=Sc(e.rawTime(),t),(!t._dur||Pa(0,t.totalDuration(),i)-t._tTime>Lt)&&t.render(i,!0)),As(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(i=e;i._dp;)i.rawTime()>=0&&i.totalTime(i._tTime),i=i._dp;e._zTime=-Lt}},nr=function(e,t,i,n){return t.parent&&jr(t),t._start=Jt((Tr(i)?i:!i&&Mc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:i||e!==$t?Pn(e,i,t):e._time)+t._delay),t._end=Jt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Fm(e,t,"_first","_last",e._sort?"_start":0),Mc(t)||(e._recent=t),n||Um(e,t),e._ts<0&&Rc(e,e._tTime),e},Om=function(e,t){return(vn.ScrollTrigger||Ec("scrollTrigger",t))&&vn.ScrollTrigger.create(t,e)},Bm=function(e,t,i,n,s){if($f(e,t,s),!e._initted)return 1;if(!i&&e._pt&&!Pi&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&Im!==hn.frame)return Kr.push(e),e._lazy=[s,n],1},Vv=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Mc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Gv=function(e,t,i,n){var s=e.ratio,o=t<0||!t&&(!e._start&&Vv(e)&&!(!e._initted&&Mc(e))||(e._ts<0||e._dp._ts<0)&&!Mc(e))?0:1,a=e._rDelay,l=0,c,h,d;if(a&&e._repeat&&(l=Pa(0,e._tDur,t),h=ho(l,a),e._yoyo&&h&1&&(o=1-o),h!==ho(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||Pi||n||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&Bm(e,t,n,i,l))return;for(d=e._zTime,e._zTime=t||(i?Lt:0),i||(i=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&If(e,t,i,!0),e._onUpdate&&!i&&xn(e,"onUpdate"),l&&e._repeat&&!i&&e.parent&&xn(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&jr(e,1),!i&&!Pi&&(xn(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Wv=function(e,t,i){var n;if(i>t)for(n=e._first;n&&n._start<=i;){if(n.data==="isPause"&&n._start>t)return n;n=n._next}else for(n=e._last;n&&n._start>=i;){if(n.data==="isPause"&&n._start<t)return n;n=n._prev}},uo=function(e,t,i,n){var s=e._repeat,o=Jt(t)||0,a=e._tTime/e._tDur;return a&&!n&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:Jt(o*(s+1)+e._rDelay*s):o,a>0&&!n&&Rc(e,e._tTime=e._tDur*a),e.parent&&Cc(e),i||As(e.parent,e),e},Sm=function(e){return e instanceof Bi?As(e):uo(e,e._dur)},Xv={_start:0,endTime:Ea,totalDuration:Ea},Pn=function r(e,t,i){var n=e.labels,s=e._recent||Xv,o=e.duration()>=In?s.endTime(!1):e._dur,a,l,c;return mi(t)&&(isNaN(t)||t in n)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:i).totalDuration()/100:1)):a<0?(t in n||(n[t]=o),n[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&i&&(l=l/100*(zi(i)?i[0]:i).totalDuration()),a>1?r(e,t.substr(0,a-1),i)+l:o+l)):t==null?o:+t},Ma=function(e,t,i){var n=Tr(t[1]),s=(n?2:1)+(e<2?0:1),o=t[s],a,l;if(n&&(o.duration=t[1]),o.parent=i,e){for(a=o,l=i;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=un(l.vars.inherit)&&l.parent;o.immediateRender=un(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new ai(t[0],o,t[s+1])},es=function(e,t){return e||e===0?t(e):t},Pa=function(e,t,i){return i<e?e:i>t?t:i},Ii=function(e,t){return!mi(e)||!(t=Nv.exec(e))?"":t[1]},qv=function(e,t,i){return es(i,function(n){return Pa(e,t,n)})},Lf=[].slice,zm=function(e,t){return e&&rr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&rr(e[0]))&&!e.nodeType&&e!==ir},Yv=function(e,t,i){return i===void 0&&(i=[]),e.forEach(function(n){var s;return mi(n)&&!t||zm(n,1)?(s=i).push.apply(s,Ln(n)):i.push(n)})||i},Ln=function(e,t,i){return Xt&&!t&&Xt.selector?Xt.selector(e):mi(e)&&!i&&(Rf||!fo())?Lf.call((t||kf).querySelectorAll(e),0):zi(e)?Yv(e,i):zm(e)?Lf.call(e,0):e?[e]:[]},Df=function(e){return e=Ln(e)[0]||Ta("Invalid scope")||{},function(t){var i=e.current||e.nativeElement||e;return Ln(t,i.querySelectorAll?i:i===e?Ta("Invalid scope")||kf.createElement("div"):e)}},km=function(e){return e.sort(function(){return .5-Math.random()})},Hm=function(e){if(ti(e))return e;var t=rr(e)?e:{each:e},i=Cs(t.ease),n=t.from||0,s=parseFloat(t.base)||0,o={},a=n>0&&n<1,l=isNaN(n)||a,c=t.axis,h=n,d=n;return mi(n)?h=d={center:.5,edges:.5,end:1}[n]||0:!a&&l&&(h=n[0],d=n[1]),function(f,u,p){var _=(p||t).length,m=o[_],g,y,w,v,b,E,x,M,C;if(!m){if(C=t.grid==="auto"?0:(t.grid||[1,In])[1],!C){for(x=-In;x<(x=p[C++].getBoundingClientRect().left)&&C<_;);C<_&&C--}for(m=o[_]=[],g=l?Math.min(C,_)*h-.5:n%C,y=C===In?0:l?_*d/C-.5:n/C|0,x=0,M=In,E=0;E<_;E++)w=E%C-g,v=y-(E/C|0),m[E]=b=c?Math.abs(c==="y"?v:w):Em(w*w+v*v),b>x&&(x=b),b<M&&(M=b);n==="random"&&km(m),m.max=x-M,m.min=M,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(C>_?_-1:c?c==="y"?_/C:C:Math.max(C,_/C))||0)*(n==="edges"?-1:1),m.b=_<0?s-_:s,m.u=Ii(t.amount||t.each)||0,i=i&&_<0?oy(i):i}return _=(m[f]-m.min)/m.max||0,Jt(m.b+(i?i(_):_)*m.v)+m.u}},Nf=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(i){var n=Jt(Math.round(parseFloat(i)/e)*e*t);return(n-n%1)/t+(Tr(i)?0:Ii(i))}},Vm=function(e,t){var i=zi(e),n,s;return!i&&rr(e)&&(n=i=e.radius||In,e.values?(e=Ln(e.values),(s=!Tr(e[0]))&&(n*=n)):e=Nf(e.increment)),es(t,i?ti(e)?function(o){return s=e(o),Math.abs(s-o)<=n?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=In,h=0,d=e.length,f,u;d--;)s?(f=e[d].x-a,u=e[d].y-l,f=f*f+u*u):f=Math.abs(e[d]-a),f<c&&(c=f,h=d);return h=!n||c<=n?e[h]:o,s||h===o||Tr(o)?h:h+Ii(o)}:Nf(e))},Gm=function(e,t,i,n){return es(zi(e)?!t:i===!0?!!(i=0):!n,function(){return zi(e)?e[~~(Math.random()*e.length)]:(i=i||1e-5)&&(n=i<1?Math.pow(10,(i+"").length-2):1)&&Math.floor(Math.round((e-i/2+Math.random()*(t-e+i*.99))/i)*i*n)/n})},Zv=function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];return function(n){return t.reduce(function(s,o){return o(s)},n)}},Jv=function(e,t){return function(i){return e(parseFloat(i))+(t||Ii(i))}},$v=function(e,t,i){return Xm(e,t,0,1,i)},Wm=function(e,t,i){return es(i,function(n){return e[~~t(n)]})},Kv=function r(e,t,i){var n=t-e;return zi(e)?Wm(e,r(0,e.length),t):es(i,function(s){return(n+(s-e)%n)%n+e})},Qv=function r(e,t,i){var n=t-e,s=n*2;return zi(e)?Wm(e,r(0,e.length-1),t):es(i,function(o){return o=(s+(o-e)%s)%s||0,e+(o>n?s-o:o)})},po=function(e){return e.replace(Iv,function(t){var i=t.indexOf("[")+1,n=t.substring(i||7,i?t.indexOf("]"):t.length-1).split(Lv);return Gm(i?n:+n[0],i?0:+n[1],+n[2]||1e-5)})},Xm=function(e,t,i,n,s){var o=t-e,a=n-i;return es(s,function(l){return i+((l-e)/o*a||0)})},jv=function r(e,t,i,n){var s=isNaN(e+t)?0:function(u){return(1-u)*e+u*t};if(!s){var o=mi(e),a={},l,c,h,d,f;if(i===!0&&(n=1)&&(i=null),o)e={p:e},t={p:t};else if(zi(e)&&!zi(t)){for(h=[],d=e.length,f=d-2,c=1;c<d;c++)h.push(r(e[c-1],e[c]));d--,s=function(p){p*=d;var _=Math.min(f,~~p);return h[_](p-_)},i=t}else n||(e=co(zi(e)?[]:{},e));if(!h){for(l in t)Zf.call(a,e,l,"get",t[l]);s=function(p){return jf(p,a)||(o?e.p:e)}}}return es(i,s)},Mm=function(e,t,i){var n=e.labels,s=In,o,a,l;for(o in n)a=n[o]-t,a<0==!!i&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},xn=function(e,t,i){var n=e.vars,s=n[t],o=Xt,a=e._ctx,l,c,h;if(s)return l=n[t+"Params"],c=n.callbackScope||e,i&&Kr.length&&vc(),a&&(Xt=a),h=l?s.apply(c,l):s.call(c),Xt=o,h},va=function(e){return jr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Pi),e.progress()<1&&xn(e,"onInterrupt"),e},qm=[],Ym=function(e){if(e)if(e=!e.name&&e.default||e,Of()||e.headless){var t=e.name,i=ti(e),n=t&&!i&&e.init?function(){this._props=[]}:e,s={init:Ea,render:jf,add:Zf,kill:gy,modifier:my,rawVars:0},o={targetTest:0,get:0,getSetter:Pc,aliases:{},register:0};if(fo(),e!==n){if(cn[t])return;yn(n,yn(yc(e,s),o)),co(n.prototype,co(s,yc(e,o))),cn[n.prop=t]=n,e.targetTest&&(gc.push(n),Hf[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Pm(t,n),e.register&&e.register(ki,n,Qi)}else qm.push(e)},Ft=255,ya={aqua:[0,Ft,Ft],lime:[0,Ft,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ft],navy:[0,0,128],white:[Ft,Ft,Ft],olive:[128,128,0],yellow:[Ft,Ft,0],orange:[Ft,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ft,0,0],pink:[Ft,192,203],cyan:[0,Ft,Ft],transparent:[Ft,Ft,Ft,0]},bf=function(e,t,i){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(i-t)*e*6:e<.5?i:e*3<2?t+(i-t)*(2/3-e)*6:t)*Ft+.5|0},Zm=function(e,t,i){var n=e?Tr(e)?[e>>16,e>>8&Ft,e&Ft]:0:ya.black,s,o,a,l,c,h,d,f,u,p;if(!n){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ya[e])n=ya[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return n=parseInt(e.substr(1,6),16),[n>>16,n>>8&Ft,n&Ft,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),n=[e>>16,e>>8&Ft,e&Ft]}else if(e.substr(0,3)==="hsl"){if(n=p=e.match(_m),!t)l=+n[0]%360/360,c=+n[1]/100,h=+n[2]/100,o=h<=.5?h*(c+1):h+c-h*c,s=h*2-o,n.length>3&&(n[3]*=1),n[0]=bf(l+1/3,s,o),n[1]=bf(l,s,o),n[2]=bf(l-1/3,s,o);else if(~e.indexOf("="))return n=e.match(Bf),i&&n.length<4&&(n[3]=1),n}else n=e.match(_m)||ya.transparent;n=n.map(Number)}return t&&!p&&(s=n[0]/Ft,o=n[1]/Ft,a=n[2]/Ft,d=Math.max(s,o,a),f=Math.min(s,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===s?(o-a)/u+(o<a?6:0):d===o?(a-s)/u+2:(s-o)/u+4,l*=60),n[0]=~~(l+.5),n[1]=~~(c*100+.5),n[2]=~~(h*100+.5)),i&&n.length<4&&(n[3]=1),n},Jm=function(e){var t=[],i=[],n=-1;return e.split(wr).forEach(function(s){var o=s.match(Ps)||[];t.push.apply(t,o),i.push(n+=o.length+1)}),t.c=i,t},bm=function(e,t,i){var n="",s=(e+n).match(wr),o=t?"hsla(":"rgba(",a=0,l,c,h,d;if(!s)return e;if(s=s.map(function(f){return(f=Zm(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),i&&(h=Jm(e),l=i.c,l.join(n)!==h.c.join(n)))for(c=e.replace(wr,"1").split(Ps),d=c.length-1;a<d;a++)n+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(h.length?h:s.length?s:i).shift());if(!c)for(c=e.split(wr),d=c.length-1;a<d;a++)n+=c[a]+s[a];return n+c[d]},wr=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ya)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),ey=/hsl[a]?\(/,qf=function(e){var t=e.join(" "),i;if(wr.lastIndex=0,wr.test(t))return i=ey.test(t),e[1]=bm(e[1],i),e[0]=bm(e[0],i,Jm(e[1])),!0},hn=(function(){var r=Date.now,e=500,t=33,i=r(),n=i,s=1e3/240,o=s,a=[],l,c,h,d,f,u,p=function _(m){var g=r()-n,y=m===!0,w,v,b,E;if((g>e||g<0)&&(i+=g-t),n+=g,b=n-i,w=b-o,(w>0||y)&&(E=++d.frame,f=b-d.time*1e3,d.time=b=b/1e3,o+=w+(w>=s?0:s-w),v=1),y||(l=c(_)),v)for(u=0;u<a.length;u++)a[u](b,f,E,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){Cm&&(!Rf&&Of()&&(ir=Rf=window,kf=ir.document||{},vn.gsap=ki,(ir.gsapVersions||(ir.gsapVersions=[])).push(ki.version),Rm(xc||ir.GreenSockGlobals||!ir.gsap&&ir||{}),qm.forEach(Ym)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},Aa=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),Aa=0,c=Ea},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){s=1e3/(m||240),o=d.time*1e3+s},add:function(m,g,y){var w=g?function(v,b,E,x){m(v,b,E,x),d.remove(w)}:m;return d.remove(m),a[y?"unshift":"push"](w),fo(),w},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&u>=g&&u--},_listeners:a},d})(),fo=function(){return!Aa&&hn.wake()},gt={},ty=/^[\d.\-M][\d.\-,\s]/,iy=/["']/g,ny=function(e){for(var t={},i=e.substr(1,e.length-3).split(":"),n=i[0],s=1,o=i.length,a,l,c;s<o;s++)l=i[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[n]=isNaN(c)?c.replace(iy,"").trim():+c,n=l.substr(a+1).trim();return t},ry=function(e){var t=e.indexOf("(")+1,i=e.indexOf(")"),n=e.indexOf("(",t);return e.substring(t,~n&&n<i?e.indexOf(")",i+1):i)},sy=function(e){var t=(e+"").split("("),i=gt[t[0]];return i&&t.length>1&&i.config?i.config.apply(null,~e.indexOf("{")?[ny(t[1])]:ry(e).split(",").map(Dm)):gt._CE&&ty.test(e)?gt._CE("",e):i},oy=function(e){return function(t){return 1-e(1-t)}},Cs=function(e,t){return e&&(ti(e)?e:gt[e]||sy(e))||t},Ls=function(e,t,i,n){i===void 0&&(i=function(l){return 1-t(1-l)}),n===void 0&&(n=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:i,easeInOut:n},o;return Ki(e,function(a){gt[a]=vn[a]=s,gt[o=a.toLowerCase()]=i;for(var l in s)gt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=gt[a+"."+l]=s[l]}),s},$m=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},wf=function r(e,t,i){var n=t>=1?t:1,s=(i||(e?.3:.45))/(t<1?t:1),o=s/Cf*(Math.asin(1/n)||0),a=function(h){return h===1?1:n*Math.pow(2,-10*h)*Pv((h-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:$m(a);return s=Cf/s,l.config=function(c,h){return r(e,c,h)},l},Tf=function r(e,t){t===void 0&&(t=1.70158);var i=function(o){return o?--o*o*((t+1)*o+t)+1:0},n=e==="out"?i:e==="in"?function(s){return 1-i(1-s)}:$m(i);return n.config=function(s){return r(e,s)},n};Ki("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ls(r+",Power"+(t-1),e?function(i){return Math.pow(i,t)}:function(i){return i},function(i){return 1-Math.pow(1-i,t)},function(i){return i<.5?Math.pow(i*2,t)/2:1-Math.pow((1-i)*2,t)/2})});gt.Linear.easeNone=gt.none=gt.Linear.easeIn;Ls("Elastic",wf("in"),wf("out"),wf());(function(r,e){var t=1/e,i=2*t,n=2.5*t,s=function(a){return a<t?r*a*a:a<i?r*Math.pow(a-1.5/e,2)+.75:a<n?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ls("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ls("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ls("Circ",function(r){return-(Em(1-r*r)-1)});Ls("Sine",function(r){return r===1?1:-Rv(r*Av)+1});Ls("Back",Tf("in"),Tf("out"),Tf());gt.SteppedEase=gt.steps=vn.SteppedEase={config:function(e,t){e===void 0&&(e=1);var i=1/e,n=e+(t?0:1),s=t?1:0,o=1-Lt;return function(a){return((n*Pa(0,o,a)|0)+s)*i}}};wa.ease=gt["quad.out"];Ki("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Vf+=r+","+r+"Params,"});Yf=function(e,t){this.id=Cv++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:Wf,this.set=t?t.getSetter:Pc},Ca=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,uo(this,+t.duration,1,1),this.data=t.data,Xt&&(this._ctx=Xt,Xt.data.push(this)),Aa||hn.wake()}var e=r.prototype;return e.delay=function(i){return i||i===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+i-this._delay),this._delay=i,this):this._delay},e.duration=function(i){return arguments.length?this.totalDuration(this._repeat>0?i+(i+this._rDelay)*this._repeat:i):this.totalDuration()&&this._dur},e.totalDuration=function(i){return arguments.length?(this._dirty=0,uo(this,this._repeat<0?i:(i-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(i,n){if(fo(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(Rc(this,i),!s._dp||s.parent||Um(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&i<this._tDur||this._ts<0&&i>0||!this._tDur&&!i)&&nr(this._dp,this,this._start-this._delay)}return(this._tTime!==i||!this._dur&&!n||this._initted&&Math.abs(this._zTime)===Lt||!this._initted&&this._dur&&i||!i&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=i),Lm(this,i,n)),this},e.time=function(i,n){return arguments.length?this.totalTime(Math.min(this.totalDuration(),i+ym(this))%(this._dur+this._rDelay)||(i?this._dur:0),n):this._time},e.totalProgress=function(i,n){return arguments.length?this.totalTime(this.totalDuration()*i,n):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(i,n){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-i:i)+ym(this),n):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(i,n){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(i-1)*s,n):this._repeat?ho(this._tTime,s)+1:1},e.timeScale=function(i,n){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===i)return this;var s=this.parent&&this._ts?Sc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+i||0,this._ts=this._ps||i===-Lt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(Pa(-Math.abs(this._delay),a,s),n!==!1),Cc(this),kv(this)},e.paused=function(i){if(!arguments.length)return this._ps;if(this._ps!==i)if(this._ps=i,i)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{fo(),this._ts=this._rts;var n=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==Lt,o;if(s)for(this._tTime-=Lt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=n+Lt){s=!1;break}o=o._next}this.totalTime(n,s)}return this},e.startTime=function(i){if(arguments.length){this._start=Jt(i);var n=this.parent||this._dp;return n&&(n._sort||!this.parent)&&nr(n,this,this._start-this._delay),this}return this._start},e.endTime=function(i){return this._start+(un(i)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(i){var n=this.parent||this._dp;return n?i&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Sc(n.rawTime(i),this):this._tTime:this._tTime},e.revert=function(i){i===void 0&&(i=Uv);var n=Pi;return Pi=i,Xf(this)&&(this.timeline&&this.timeline.revert(i),this.totalTime(-.01,i.suppressEvents)),this.data!=="nested"&&i.kill!==!1&&this.kill(),Pi=n,this},e.globalTime=function(i){for(var n=this,s=arguments.length?i:n.rawTime();n;)s=n._start+s/(Math.abs(n._ts)||1),n=n._dp;return!this.parent&&this._sat?this._sat.globalTime(i):s},e.repeat=function(i){return arguments.length?(this._repeat=i===1/0?-2:i,Sm(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(i){if(arguments.length){var n=this._time;return this._rDelay=i,Sm(this),n?this.time(n):this}return this._rDelay},e.yoyo=function(i){return arguments.length?(this._yoyo=i,this):this._yoyo},e.seek=function(i,n){return this.totalTime(Pn(this,i),un(n))},e.restart=function(i,n){return this.play().totalTime(i?-this._delay:0,un(n)),this._dur||(this._zTime=-Lt),this},e.play=function(i,n){return i!=null&&this.seek(i,n),this.reversed(!1).paused(!1)},e.reverse=function(i,n){return i!=null&&this.seek(i||this.totalDuration(),n),this.reversed(!0).paused(!1)},e.pause=function(i,n){return i!=null&&this.seek(i,n),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(i){return arguments.length?(!!i!==this.reversed()&&this.timeScale(-this._rts||(i?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var i=this.parent||this._dp,n=this._start,s;return!!(!i||this._ts&&this._initted&&i.isActive()&&(s=i.rawTime(!0))>=n&&s<this.endTime(!0)-Lt)},e.eventCallback=function(i,n,s){var o=this.vars;return arguments.length>1?(n?(o[i]=n,s&&(o[i+"Params"]=s),i==="onUpdate"&&(this._onUpdate=n)):delete o[i],this):o[i]},e.then=function(i){var n=this,s=n._prom;return new Promise(function(o){var a=ti(i)?i:Nm,l=function(){var h=n.then;n.then=null,s&&s(),ti(a)&&(a=a(n))&&(a.then||a===n)&&(n.then=h),o(a),n.then=h};n._initted&&n.totalProgress()===1&&n._ts>=0||!n._tTime&&n._ts<0?l():n._prom=l})},e.kill=function(){va(this)},r})();yn(Ca.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});Bi=(function(r){Tm(e,r);function e(i,n){var s;return i===void 0&&(i={}),s=r.call(this,i)||this,s.labels={},s.smoothChildTiming=!!i.smoothChildTiming,s.autoRemoveChildren=!!i.autoRemoveChildren,s._sort=un(i.sortChildren),$t&&nr(i.parent||$t,br(s),n),i.reversed&&s.reverse(),i.paused&&s.paused(!0),i.scrollTrigger&&Om(br(s),i.scrollTrigger),s}var t=e.prototype;return t.to=function(n,s,o){return Ma(0,arguments,this),this},t.from=function(n,s,o){return Ma(1,arguments,this),this},t.fromTo=function(n,s,o,a){return Ma(2,arguments,this),this},t.set=function(n,s,o){return s.duration=0,s.parent=this,Sa(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new ai(n,s,Pn(this,o),1),this},t.call=function(n,s,o){return nr(this,ai.delayedCall(0,n,s),o)},t.staggerTo=function(n,s,o,a,l,c,h){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new ai(n,o,Pn(this,l)),this},t.staggerFrom=function(n,s,o,a,l,c,h){return o.runBackwards=1,Sa(o).immediateRender=un(o.immediateRender),this.staggerTo(n,s,o,a,l,c,h)},t.staggerFromTo=function(n,s,o,a,l,c,h,d){return a.startAt=o,Sa(a).immediateRender=un(a.immediateRender),this.staggerTo(n,s,a,l,c,h,d)},t.render=function(n,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=n<=0?0:Jt(n),d=this._zTime<0!=n<0&&(this._initted||!c),f,u,p,_,m,g,y,w,v,b,E,x;if(this!==$t&&h>l&&n>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,n+=this._time-a),f=h,v=this._start,w=this._ts,g=!w,d&&(c||(a=this._zTime),(n||!s)&&(this._zTime=n)),this._repeat){if(E=this._yoyo,m=c+this._rDelay,this._repeat<-1&&n<0)return this.totalTime(m*100+n,s,o);if(f=Jt(h%m),h===l?(_=this._repeat,f=c):(b=Jt(h/m),_=~~b,_&&_===b&&(f=c,_--),f>c&&(f=c)),b=ho(this._tTime,m),!a&&this._tTime&&b!==_&&this._tTime-b*m-this._dur<=0&&(b=_),E&&_&1&&(f=c-f,x=1),_!==b&&!this._lock){var M=E&&b&1,C=M===(E&&_&1);if(_<b&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(x?0:Jt(_*m)),s,!c)._lock=0,this._tTime=h,!s&&this.parent&&xn(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,b=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,C&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(y=Wv(this,Jt(a),Jt(f)),y&&(h-=f-(f=y._start))),this._tTime=h,this._time=f,this._act=!!w,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=n,a=0),!a&&h&&c&&!s&&!b&&(xn(this,"onStart"),this._tTime!==h))return this;if(f>=a&&n>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&y!==u){if(u.parent!==this)return this.render(n,s,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,s,o),f!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=-Lt);break}}u=p}else{u=this._last;for(var A=n<0?n:f;u;){if(p=u._prev,(u._act||A<=u._end)&&u._ts&&y!==u){if(u.parent!==this)return this.render(n,s,o);if(u.render(u._ts>0?(A-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(A-u._start)*u._ts,s,o||Pi&&Xf(u)),f!==this._time||!this._ts&&!g){y=0,p&&(h+=this._zTime=A?-Lt:Lt);break}}u=p}}if(y&&!s&&(this.pause(),y.render(f>=a?0:-Lt)._zTime=f>=a?1:-1,this._ts))return this._start=v,Cc(this),this.render(n,s,o);this._onUpdate&&!s&&xn(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(v===this._start||Math.abs(w)!==Math.abs(this._ts))&&(this._lock||((n||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&jr(this,1),!s&&!(n<0&&!a)&&(h||a||!l)&&(xn(this,h===l&&n>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(n,s){var o=this;if(Tr(s)||(s=Pn(this,s,n)),!(n instanceof Ca)){if(zi(n))return n.forEach(function(a){return o.add(a,s)}),this;if(mi(n))return this.addLabel(n,s);if(ti(n))n=ai.delayedCall(0,n);else return this}return this!==n?nr(this,n,s):this},t.getChildren=function(n,s,o,a){n===void 0&&(n=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-In);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof ai?s&&l.push(c):(o&&l.push(c),n&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(n){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===n)return s[o]},t.remove=function(n){return mi(n)?this.removeLabel(n):ti(n)?this.killTweensOf(n):(n.parent===this&&Ac(this,n),n===this._recent&&(this._recent=this._last),As(this))},t.totalTime=function(n,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=Jt(hn.time-(this._ts>0?n/this._ts:(this.totalDuration()-n)/-this._ts))),r.prototype.totalTime.call(this,n,s),this._forcing=0,this):this._tTime},t.addLabel=function(n,s){return this.labels[n]=Pn(this,s),this},t.removeLabel=function(n){return delete this.labels[n],this},t.addPause=function(n,s,o){var a=ai.delayedCall(0,s||Ea,o);return a.data="isPause",this._hasPause=1,nr(this,a,Pn(this,n))},t.removePause=function(n){var s=this._first;for(n=Pn(this,n);s;)s._start===n&&s.data==="isPause"&&jr(s),s=s._next},t.killTweensOf=function(n,s,o){for(var a=this.getTweensOf(n,o),l=a.length;l--;)$r!==a[l]&&a[l].kill(n,s);return this},t.getTweensOf=function(n,s){for(var o=[],a=Ln(n),l=this._first,c=Tr(s),h;l;)l instanceof ai?Ov(l._targets,a)&&(c?(!$r||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(h=l.getTweensOf(a,s)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(n,s){s=s||{};var o=this,a=Pn(o,n),l=s,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,p=ai.to(o,yn({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!u){var m=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&uo(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},s));return f?p.render(0):p},t.tweenFromTo=function(n,s,o){return this.tweenTo(s,yn({startAt:{time:Pn(this,n)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(n){return n===void 0&&(n=this._time),Mm(this,Pn(this,n))},t.previousLabel=function(n){return n===void 0&&(n=this._time),Mm(this,Pn(this,n),1)},t.currentLabel=function(n){return arguments.length?this.seek(n,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(n,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(n=Jt(n);a;)a._start>=o&&(a._start+=n,a._end+=n),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=n);return As(this)},t.invalidate=function(n){var s=this._first;for(this._lock=0;s;)s.invalidate(n),s=s._next;return r.prototype.invalidate.call(this,n)},t.clear=function(n){n===void 0&&(n=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),n&&(this.labels={}),As(this)},t.totalDuration=function(n){var s=0,o=this,a=o._last,l=In,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-n:n));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,nr(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(s-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=Jt(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;uo(o,o===$t&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(n){if($t._ts&&(Lm($t,Sc(n,$t)),Im=hn.frame),hn.frame>=xm){xm+=fn.autoSleep||120;var s=$t._first;if((!s||!s._ts)&&fn.autoSleep&&hn._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||hn.sleep()}}},e})(Ca);yn(Bi.prototype,{_lock:0,_hasPause:0,_forcing:0});ay=function(e,t,i,n,s,o,a){var l=new Qi(this._pt,e,t,0,1,Qf,null,s),c=0,h=0,d,f,u,p,_,m,g,y;for(l.b=i,l.e=n,i+="",n+="",(g=~n.indexOf("random("))&&(n=po(n)),o&&(y=[i,n],o(y,e,t),i=y[0],n=y[1]),f=i.match(Sf)||[];d=Sf.exec(n);)p=d[0],_=n.substring(c,d.index),u?u=(u+1)%5:_.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:_||h===1?_:",",s:m,c:p.charAt(1)==="="?Is(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=Sf.lastIndex);return l.c=c<n.length?n.substring(c,n.length):"",l.fp=a,(zf.test(n)||g)&&(l.e=0),this._pt=l,l},Zf=function(e,t,i,n,s,o,a,l,c,h){ti(n)&&(n=n(s||0,e,o));var d=e[t],f=i!=="get"?i:ti(d)?c?e[t.indexOf("set")||!ti(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,u=ti(d)?c?fy:Qm:Kf,p;if(mi(n)&&(~n.indexOf("random(")&&(n=po(n)),n.charAt(1)==="="&&(p=Is(f,n)+(Ii(f)||0),(p||p===0)&&(n=p))),!h||f!==n||Ff)return!isNaN(f*n)&&n!==""?(p=new Qi(this._pt,e,t,+f||0,n-(f||0),typeof d=="boolean"?py:jm,0,u),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Ec(t,n),ay.call(this,e,t,f,n,u,l||fn.stringFilter,c))},ly=function(e,t,i,n,s){if(ti(e)&&(e=ba(e,s,t,i,n)),!rr(e)||e.style&&e.nodeType||zi(e)||Am(e))return mi(e)?ba(e,s,t,i,n):e;var o={},a;for(a in e)o[a]=ba(e[a],s,t,i,n);return o},Jf=function(e,t,i,n,s,o){var a,l,c,h;if(cn[e]&&(a=new cn[e]).init(s,a.rawVars?t[e]:ly(t[e],n,s,o,i),i,n,o)!==!1&&(i._pt=l=new Qi(i._pt,s,e,0,1,a.render,a,0,a.priority),i!==lo))for(c=i._ptLookup[i._targets.indexOf(s)],h=a._props.length;h--;)c[a._props[h]]=l;return a},$f=function r(e,t,i){var n=e.vars,s=n.ease,o=n.startAt,a=n.immediateRender,l=n.lazy,c=n.onUpdate,h=n.runBackwards,d=n.yoyoEase,f=n.keyframes,u=n.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,y=g&&g.data==="nested"?g.vars.targets:m,w=e._overwrite==="auto"&&!Uf,v=e.timeline,b=n.easeReverse||d,E,x,M,C,A,D,I,O,L,k,V,B,Q;if(v&&(!f||!s)&&(s="none"),e._ease=Cs(s,wa.ease),e._rEase=b&&(Cs(b)||e._ease),e._from=!v&&!!n.runBackwards,e._from&&(e.ratio=1),!v||f&&!n.stagger){if(O=m[0]?Qr(m[0]).harness:0,B=O&&n[O.prop],E=yc(n,Hf),_&&(_._zTime<0&&_.progress(1),t<0&&h&&a&&!u?_.render(-1,!0):_.revert(h&&p?mc:Fv),_._lazy=0),o){if(jr(e._startAt=ai.set(m,yn({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&un(l),startAt:null,delay:0,onUpdate:c&&function(){return xn(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pi||!a&&!u)&&e._startAt.revert(mc),a&&p&&t<=0&&i<=0){t&&(e._zTime=t);return}}else if(h&&p&&!_){if(t&&(a=!1),M=yn({overwrite:!1,data:"isFromStart",lazy:a&&!_&&un(l),immediateRender:a,stagger:0,parent:g},E),B&&(M[O.prop]=B),jr(e._startAt=ai.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Pi?e._startAt.revert(mc):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&un(l)||l&&!p,x=0;x<m.length;x++){if(A=m[x],I=A._gsap||Gf(m)[x]._gsap,e._ptLookup[x]=k={},Pf[I.id]&&Kr.length&&vc(),V=y===m?x:y.indexOf(A),O&&(L=new O).init(A,B||E,e,V,y)!==!1&&(e._pt=C=new Qi(e._pt,A,L.name,0,1,L.render,L,0,L.priority),L._props.forEach(function(q){k[q]=C}),L.priority&&(D=1)),!O||B)for(M in E)cn[M]&&(L=Jf(M,E,e,V,A,y))?L.priority&&(D=1):k[M]=C=Zf.call(e,A,M,"get",E[M],V,y,0,n.stringFilter);e._op&&e._op[x]&&e.kill(A,e._op[x]),w&&e._pt&&($r=e,$t.killTweensOf(A,k,e.globalTime(t)),Q=!e.parent,$r=0),e._pt&&l&&(Pf[I.id]=1)}D&&ed(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!Q,f&&t<=0&&v.render(In,!0,!0)},cy=function(e,t,i,n,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,f,u;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,u=e._targets.length;u--;){if(h=f[u][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return Ff=1,e.vars[t]="+=0",$f(e,a),Ff=0,l?Ta(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(n||n===0)&&!s?n:h.s+(n||0)+o*h.c,h.c=i-h.s,d.e&&(d.e=ii(i)+Ii(d.e)),d.b&&(d.b=h.s+Ii(d.b))},hy=function(e,t){var i=e[0]?Qr(e[0]).harness:0,n=i&&i.aliases,s,o,a,l;if(!n)return t;s=co({},t);for(o in n)if(o in s)for(l=n[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},uy=function(e,t,i,n){var s=t.ease||n||"power1.inOut",o,a;if(zi(t))a=i[e]||(i[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=i[o]||(i[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},ba=function(e,t,i,n,s){return ti(e)?e.call(t,i,n,s):mi(e)&&~e.indexOf("random(")?po(e):e},bc=Vf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Km={};Ki(bc+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return Km[r]=1});bc=bc.split(",");ai=(function(r){Tm(e,r);function e(i,n,s,o){var a;typeof n=="number"&&(s.duration=n,n=s,s=null),a=r.call(this,o?n:Sa(n))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=n.parent||$t,y=(zi(i)||Am(i)?Tr(i[0]):"length"in n)?[i]:Ln(i),w,v,b,E,x,M,C,A;if(a._targets=y.length?Gf(y):Ta("GSAP target "+i+" not found. https://gsap.com",!fn.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||f||pc(c)||pc(h)){n=a.vars;var D=n.easeReverse||n.yoyoEase;if(w=a.timeline=new Bi({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:y}),w.kill(),w.parent=w._dp=br(a),w._start=0,f||pc(c)||pc(h)){if(E=y.length,C=f&&Hm(f),rr(f))for(x in f)~bc.indexOf(x)&&(A||(A={}),A[x]=f[x]);for(v=0;v<E;v++)b=yc(n,Km),b.stagger=0,D&&(b.easeReverse=D),A&&co(b,A),M=y[v],b.duration=+ba(c,br(a),v,M,y),b.delay=(+ba(h,br(a),v,M,y)||0)-a._delay,!f&&E===1&&b.delay&&(a._delay=h=b.delay,a._start+=h,b.delay=0),w.to(M,b,C?C(v,M,y):0),w._ease=gt.none;w.duration()?c=h=0:a.timeline=0}else if(p){Sa(yn(w.vars.defaults,{ease:"none"})),w._ease=Cs(p.ease||n.ease||"none");var I=0,O,L,k;if(zi(p))p.forEach(function(V){return w.to(y,V,">")}),w.duration();else{b={};for(x in p)x==="ease"||x==="easeEach"||uy(x,p[x],b,p.easeEach);for(x in b)for(O=b[x].sort(function(V,B){return V.t-B.t}),I=0,v=0;v<O.length;v++)L=O[v],k={ease:L.e,duration:(L.t-(v?O[v-1].t:0))/100*c},k[x]=L.v,w.to(y,k,I),I+=k.duration;w.duration()<c&&w.to({},{duration:c-w.duration()})}}c||a.duration(c=w.duration())}else a.timeline=0;return u===!0&&!Uf&&($r=br(a),$t.killTweensOf(y),$r=0),nr(g,br(a),s),n.reversed&&a.reverse(),n.paused&&a.paused(!0),(d||!c&&!p&&a._start===Jt(g._time)&&un(d)&&Hv(br(a))&&g.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-h)||0)),m&&Om(br(a),m),a}var t=e.prototype;return t.render=function(n,s,o){var a=this._time,l=this._tDur,c=this._dur,h=n<0,d=n>l-Lt&&!h?l:n<Lt?0:n,f,u,p,_,m,g,y,w;if(!c)Gv(this,n,s,o);else if(d!==this._tTime||!n||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,w=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(_*100+n,s,o);if(f=Jt(d%_),d===l?(p=this._repeat,f=c):(m=Jt(d/_),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),g=this._yoyo&&p&1,g&&(f=c-f),m=ho(this._tTime,_),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(Jt(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Bm(this,h?n:f,o,s,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(n,s,o)}if(this._rEase){var v=f<a;if(v!==this._inv){var b=v?a:c-a;this._inv=v,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=b?(v?-1:1)/b:0,this._invScale=v?-this.ratio:1-this.ratio,this._invEase=v?this._rEase:this._ease}this.ratio=y=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=y=this._ease(f/c);if(this._from&&(this.ratio=y=1-y),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!s&&!m&&(xn(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(y,u.d),u=u._next;w&&w.render(n<0?n:w._dur*w._ease(f/this._dur),s,o)||this._startAt&&(this._zTime=n),this._onUpdate&&!s&&(h&&If(this,n,s,o),xn(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!s&&this.parent&&xn(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&If(this,n,!0,!0),(n||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&jr(this,1),!s&&!(h&&!a)&&(d||a||g)&&(xn(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(n){return(!n||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(n),r.prototype.invalidate.call(this,n)},t.resetTo=function(n,s,o,a,l){Aa||hn.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||$f(this,c),h=this._ease(c/this._dur),cy(this,n,s,o,a,h,c,l)?this.resetTo(n,s,o,a,1):(Rc(this,0),this.parent||Fm(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(n,s){if(s===void 0&&(s="all"),!n&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?va(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Pi),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(n,s,$r&&$r.vars.overwrite!==!0)._first||va(this),this.parent&&o!==this.timeline.totalDuration()&&uo(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=n?Ln(n):a,c=this._ptLookup,h=this._pt,d,f,u,p,_,m,g;if((!s||s==="all")&&zv(a,l))return s==="all"&&(this._pt=0),va(this);for(d=this._op=this._op||[],s!=="all"&&(mi(s)&&(_={},Ki(s,function(y){return _[y]=1}),s=_),s=hy(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],s==="all"?(d[g]=s,p=f,u={}):(u=d[g]=d[g]||{},p=s);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Ac(this,m,"_pt"),delete f[_]),u!=="all"&&(u[_]=1)}return this._initted&&!this._pt&&h&&va(this),this},e.to=function(n,s){return new e(n,s,arguments[2])},e.from=function(n,s){return Ma(1,arguments)},e.delayedCall=function(n,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:n,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(n,s,o){return Ma(2,arguments)},e.set=function(n,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(n,s)},e.killTweensOf=function(n,s,o){return $t.killTweensOf(n,s,o)},e})(Ca);yn(ai.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Ki("staggerTo,staggerFrom,staggerFromTo",function(r){ai[r]=function(){var e=new Bi,t=Lf.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});Kf=function(e,t,i){return e[t]=i},Qm=function(e,t,i){return e[t](i)},fy=function(e,t,i,n){return e[t](n.fp,i)},dy=function(e,t,i){return e.setAttribute(t,i)},Pc=function(e,t){return ti(e[t])?Qm:Tc(e[t])&&e.setAttribute?dy:Kf},jm=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},py=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Qf=function(e,t){var i=t._pt,n="";if(!e&&t.b)n=t.b;else if(e===1&&t.e)n=t.e;else{for(;i;)n=i.p+(i.m?i.m(i.s+i.c*e):Math.round((i.s+i.c*e)*1e4)/1e4)+n,i=i._next;n+=t.c}t.set(t.t,t.p,n,t)},jf=function(e,t){for(var i=t._pt;i;)i.r(e,i.d),i=i._next},my=function(e,t,i,n){for(var s=this._pt,o;s;)o=s._next,s.p===n&&s.modifier(e,t,i),s=o},gy=function(e){for(var t=this._pt,i,n;t;)n=t._next,t.p===e&&!t.op||t.op===e?Ac(this,t,"_pt"):t.dep||(i=1),t=n;return!i},_y=function(e,t,i,n){n.mSet(e,t,n.m.call(n.tween,i,n.mt),n)},ed=function(e){for(var t=e._pt,i,n,s,o;t;){for(i=t._next,n=s;n&&n.pr>t.pr;)n=n._next;(t._prev=n?n._prev:o)?t._prev._next=t:s=t,(t._next=n)?n._prev=t:o=t,t=i}e._pt=s},Qi=(function(){function r(t,i,n,s,o,a,l,c,h){this.t=i,this.s=s,this.c=o,this.p=n,this.r=a||jm,this.d=l||this,this.set=c||Kf,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(i,n,s){this.mSet=this.mSet||this.set,this.set=_y,this.m=i,this.mt=s,this.tween=n},r})();Ki(Vf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Hf[r]=1});vn.TweenMax=vn.TweenLite=ai;vn.TimelineLite=vn.TimelineMax=Bi;$t=new Bi({sortChildren:!1,defaults:wa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});fn.stringFilter=qf;Rs=[],_c={},xy=[],wm=0,vy=0,Ef=function(e){return(_c[e]||xy).map(function(t){return t()})},Ra=function(){var e=Date.now(),t=[];e-wm>2&&(Ef("matchMediaInit"),Rs.forEach(function(i){var n=i.queries,s=i.conditions,o,a,l,c;for(a in n)o=ir.matchMedia(n[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(i.revert(),l&&t.push(i))}),Ef("matchMediaRevert"),t.forEach(function(i){return i.onMatch(i,function(n){return i.add(null,n)})}),wm=e,Ef("matchMedia"))},eg=(function(){function r(t,i){this.selector=i&&Df(i),this.data=[],this._r=[],this.isReverted=!1,this.id=vy++,t&&this.add(t)}var e=r.prototype;return e.add=function(i,n,s){ti(i)&&(s=n,n=i,i=ti);var o=this,a=function(){var c=Xt,h=o.selector,d;return c&&c!==o&&c.data.push(o),s&&(o.selector=Df(s)),Xt=o,d=n.apply(o,arguments),ti(d)&&o._r.push(d),Xt=c,o.selector=h,o.isReverted=!1,d};return o.last=a,i===ti?a(o,function(l){return o.add(null,l)}):i?o[i]=a:a},e.ignore=function(i){var n=Xt;Xt=null,i(this),Xt=n},e.getTweens=function(){var i=[];return this.data.forEach(function(n){return n instanceof r?i.push.apply(i,n.getTweens()):n instanceof ai&&!(n.parent&&n.parent.data==="nested")&&i.push(n)}),i},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(i,n){var s=this;if(i?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(i)}),l=s.data.length;l--;)c=s.data[l],c instanceof Bi?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof ai)&&c.revert&&c.revert(i);s._r.forEach(function(h){return h(i,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),n){for(var o=Rs.length;o--;)Rs[o].id===this.id&&Rs.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Ra):a.removeEventListener("change",Ra)}),this._mqs=null}},e.revert=function(i){this.kill(i||{})},r})(),yy=(function(){function r(t){this.contexts=[],this.scope=t,Xt&&Xt.data.push(this)}var e=r.prototype;return e.add=function(i,n,s){rr(i)||(i={matches:i});var o=new eg(0,s||this.scope),a=o.conditions={},l,c,h;Xt&&!o.selector&&(o.selector=Xt.selector),this.contexts.push(o),n=o.add("onMatch",n),o.queries=i;for(c in i)c==="all"?h=1:(l=ir.matchMedia(i[c]),l&&(Rs.indexOf(o)<0&&Rs.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(Ra):l.addEventListener("change",Ra),(o._mqs||(o._mqs=[])).push(l)));return h&&n(o,function(d){return o.add(null,d)}),this},e.revert=function(i){this.kill(i||{})},e.kill=function(i){this.contexts.forEach(function(n){return n.kill(i,!0)})},r})(),wc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),i=0;i<e;i++)t[i]=arguments[i];t.forEach(function(n){return Ym(n)})},timeline:function(e){return new Bi(e)},getTweensOf:function(e,t){return $t.getTweensOf(e,t)},getProperty:function(e,t,i,n){mi(e)&&(e=Ln(e)[0]);var s=Qr(e||{}).get,o=i?Nm:Dm;return i==="native"&&(i=""),e&&(t?o((cn[t]&&cn[t].get||s)(e,t,i,n)):function(a,l,c){return o((cn[a]&&cn[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,i){if(e=Ln(e),e.length>1){var n=e.map(function(h){return ki.quickSetter(h,t,i)}),s=n.length;return function(h){for(var d=s;d--;)n[d](h)}}e=e[0]||{};var o=cn[t],a=Qr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var d=new o;lo._pt=0,d.init(e,i?h+i:h,lo,0,[e]),d.render(1,d),lo._pt&&jf(1,lo)}:a.set(e,l);return o?c:function(h){return c(e,l,i?h+i:h,a,1)}},quickTo:function(e,t,i){var n,s=ki.to(e,yn((n={},n[t]="+=0.1",n.paused=!0,n.stagger=0,n),i||{})),o=function(l,c,h){return s.resetTo(t,l,c,h)};return o.tween=s,o},isTweening:function(e){return $t.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=Cs(e.ease,wa.ease)),vm(wa,e||{})},config:function(e){return vm(fn,e||{})},registerEffect:function(e){var t=e.name,i=e.effect,n=e.plugins,s=e.defaults,o=e.extendTimeline;(n||"").split(",").forEach(function(a){return a&&!cn[a]&&!vn[a]&&Ta(t+" effect requires "+a+" plugin.")}),Mf[t]=function(a,l,c){return i(Ln(a),yn(l||{},s),c)},o&&(Bi.prototype[t]=function(a,l,c){return this.add(Mf[t](a,rr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){gt[e]=Cs(t)},parseEase:function(e,t){return arguments.length?Cs(e,t):gt},getById:function(e){return $t.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var i=new Bi(e),n,s;for(i.smoothChildTiming=un(e.smoothChildTiming),$t.remove(i),i._dp=0,i._time=i._tTime=$t._time,n=$t._first;n;)s=n._next,(t||!(!n._dur&&n instanceof ai&&n.vars.onComplete===n._targets[0]))&&nr(i,n,n._start-n._delay),n=s;return nr($t,i,0),i},context:function(e,t){return e?new eg(e,t):Xt},matchMedia:function(e){return new yy(e)},matchMediaRefresh:function(){return Rs.forEach(function(e){var t=e.conditions,i,n;for(n in t)t[n]&&(t[n]=!1,i=1);i&&e.revert()})||Ra()},addEventListener:function(e,t){var i=_c[e]||(_c[e]=[]);~i.indexOf(t)||i.push(t)},removeEventListener:function(e,t){var i=_c[e],n=i&&i.indexOf(t);n>=0&&i.splice(n,1)},utils:{wrap:Kv,wrapYoyo:Qv,distribute:Hm,random:Gm,snap:Vm,normalize:$v,getUnit:Ii,clamp:qv,splitColor:Zm,toArray:Ln,selector:Df,mapRange:Xm,pipe:Zv,unitize:Jv,interpolate:jv,shuffle:km},install:Rm,effects:Mf,ticker:hn,updateRoot:Bi.updateRoot,plugins:cn,globalTimeline:$t,core:{PropTween:Qi,globals:Pm,Tween:ai,Timeline:Bi,Animation:Ca,getCache:Qr,_removeLinkedListItem:Ac,reverting:function(){return Pi},context:function(e){return e&&Xt&&(Xt.data.push(e),e._ctx=Xt),Xt},suppressOverwrites:function(e){return Uf=e}}};Ki("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return wc[r]=ai[r]});hn.add(Bi.updateRoot);lo=wc.to({},{duration:0});Sy=function(e,t){for(var i=e._pt;i&&i.p!==t&&i.op!==t&&i.fp!==t;)i=i._next;return i},My=function(e,t){var i=e._targets,n,s,o;for(n in t)for(s=i.length;s--;)o=e._ptLookup[s][n],o&&(o=o.d)&&(o._pt&&(o=Sy(o,n)),o&&o.modifier&&o.modifier(t[n],e,i[s],n))},Af=function(e,t){return{name:e,headless:1,rawVars:1,init:function(n,s,o){o._onInit=function(a){var l,c;if(mi(s)&&(l={},Ki(s,function(h){return l[h]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}My(a,s)}}}},ki=wc.registerPlugin({name:"attr",init:function(e,t,i,n,s){var o,a,l;this.tween=i;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],n,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var i=t._pt;i;)Pi?i.set(i.t,i.p,i.b,i):i.r(e,i.d),i=i._next}},{name:"endArray",headless:1,init:function(e,t){for(var i=t.length;i--;)this.add(e,i,e[i]||0,t[i],0,0,0,0,0,1)}},Af("roundProps",Nf),Af("modifiers"),Af("snap",Vm))||wc;ai.version=Bi.version=ki.version="3.15.1";Cm=1;Of()&&fo();by=gt.Power0,wy=gt.Power1,Ty=gt.Power2,Ey=gt.Power3,Ay=gt.Power4,Cy=gt.Linear,Ry=gt.Quad,Py=gt.Cubic,Iy=gt.Quart,Ly=gt.Quint,Dy=gt.Strong,Ny=gt.Elastic,Fy=gt.Back,Uy=gt.SteppedEase,Oy=gt.Bounce,By=gt.Sine,zy=gt.Expo,ky=gt.Circ});var tg,ts,go,ad,Us,Hy,ig,ld,Vy,Ar,Fs,_o,mo,ng,cd,Gy,Wy,sr,nd,Xy,qy,Yy,Zy,ug,fg,Jy,$y,Ky,Qy,jy,eS,Kt,dn,tS,dg,iS,pg,mg,rd,Sn,rg,xo,sd,sg,og,gg,_g,ns,is,ag,nS,rs,Er,rS,lg,sS,oS,Ic,La,xg,vg,cg,hd,od,Da,Lc,id,aS,Ds,Ia,Ns,yg,lS,cS,hg,hS,ud,Sg=It(()=>{td();Vy=function(){return typeof window<"u"},Ar={},Fs=180/Math.PI,_o=Math.PI/180,mo=Math.atan2,ng=1e8,cd=/([A-Z])/g,Gy=/(left|right|width|margin|padding|x)/i,Wy=/[\s,\(]\S/,sr={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},nd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Xy=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},qy=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Yy=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Zy=function(e,t){var i=t.s+t.c*e;t.set(t.t,t.p,~~(i+(i<0?-.5:.5))+t.u,t)},ug=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},fg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Jy=function(e,t,i){return e.style[t]=i},$y=function(e,t,i){return e.style.setProperty(t,i)},Ky=function(e,t,i){return e._gsap[t]=i},Qy=function(e,t,i){return e._gsap.scaleX=e._gsap.scaleY=i},jy=function(e,t,i,n,s){var o=e._gsap;o.scaleX=o.scaleY=i,o.renderTransform(s,o)},eS=function(e,t,i,n,s){var o=e._gsap;o[t]=i,o.renderTransform(s,o)},Kt="transform",dn=Kt+"Origin",tS=function r(e,t){var i=this,n=this.target,s=n.style,o=n._gsap;if(e in Ar&&s){if(this.tfm=this.tfm||{},e!=="transform")e=sr[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return i.tfm[a]=Er(n,a)}):this.tfm[e]=o.x?o[e]:Er(n,e),e===dn&&(this.tfm.zOrigin=o.zOrigin);else return sr.transform.split(",").forEach(function(a){return r.call(i,a,t)});if(this.props.indexOf(Kt)>=0)return;o.svg&&(this.svgo=n.getAttribute("data-svg-origin"),this.props.push(dn,t,"")),e=Kt}(s||t)&&this.props.push(e,t,s[e])},dg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},iS=function(){var e=this.props,t=this.target,i=t.style,n=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?i[e[s]]=e[s+2]:i.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(cd,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)n[o]=this.tfm[o];n.svg&&(n.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=ld(),(!s||!s.isStart)&&!i[Kt]&&(dg(i),n.zOrigin&&i[dn]&&(i[dn]+=" "+n.zOrigin+"px",n.zOrigin=0,n.renderTransform()),n.uncache=1)}},pg=function(e,t){var i={target:e,props:[],revert:iS,save:tS};return e._gsap||ki.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(n){return i.save(n)}),i},rd=function(e,t){var i=ts.createElementNS?ts.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ts.createElement(e);return i&&i.style?i:ts.createElement(e)},Sn=function r(e,t,i){var n=getComputedStyle(e);return n[t]||n.getPropertyValue(t.replace(cd,"-$1").toLowerCase())||n.getPropertyValue(t)||!i&&r(e,xo(t)||t,1)||""},rg="O,Moz,ms,Ms,Webkit".split(","),xo=function(e,t,i){var n=t||Us,s=n.style,o=5;if(e in s&&!i)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(rg[o]+e in s););return o<0?null:(o===3?"ms":o>=0?rg[o]:"")+e},sd=function(){Vy()&&window.document&&(tg=window,ts=tg.document,go=ts.documentElement,Us=rd("div")||{style:{}},Hy=rd("div"),Kt=xo(Kt),dn=Kt+"Origin",Us.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",mg=!!xo("perspective"),ld=ki.core.reverting,ad=1)},sg=function(e){var t=e.ownerSVGElement,i=rd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),n=e.cloneNode(!0),s;n.style.display="block",i.appendChild(n),go.appendChild(i);try{s=n.getBBox()}catch{}return i.removeChild(n),go.removeChild(i),s},og=function(e,t){for(var i=t.length;i--;)if(e.hasAttribute(t[i]))return e.getAttribute(t[i])},gg=function(e){var t,i;try{t=e.getBBox()}catch{t=sg(e),i=1}return t&&(t.width||t.height)||i||(t=sg(e)),t&&!t.width&&!t.x&&!t.y?{x:+og(e,["x","cx","x1"])||0,y:+og(e,["y","cy","y1"])||0,width:0,height:0}:t},_g=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&gg(e))},ns=function(e,t){if(t){var i=e.style,n;t in Ar&&t!==dn&&(t=Kt),i.removeProperty?(n=t.substr(0,2),(n==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),i.removeProperty(n==="--"?t:t.replace(cd,"-$1").toLowerCase())):i.removeAttribute(t)}},is=function(e,t,i,n,s,o){var a=new Qi(e._pt,t,i,0,1,o?fg:ug);return e._pt=a,a.b=n,a.e=s,e._props.push(i),a},ag={deg:1,rad:1,turn:1},nS={grid:1,flex:1},rs=function r(e,t,i,n){var s=parseFloat(i)||0,o=(i+"").trim().substr((s+"").length)||"px",a=Us.style,l=Gy.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=n==="px",u=n==="%",p,_,m,g;if(n===o||!s||ag[n]||ag[o])return s;if(o!=="px"&&!f&&(s=r(e,t,i,"px")),g=e.getCTM&&_g(e),(u||o==="%")&&(Ar[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[h],ii(u?s/p*d:s/100*p);if(a[l?"width":"height"]=d+(f?o:n),_=n!=="rem"&&~t.indexOf("adius")||n==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===ts||!_.appendChild)&&(_=ts.body),m=_._gsap,m&&u&&m.width&&l&&m.time===hn.time&&!m.uncache)return ii(s/m.width*d);if(u&&(t==="height"||t==="width")){var y=e.style[t];e.style[t]=d+n,p=e[h],y?e.style[t]=y:ns(e,t)}else(u||o==="%")&&!nS[Sn(_,"display")]&&(a.position=Sn(e,"position")),_===e&&(a.position="static"),_.appendChild(Us),p=Us[h],_.removeChild(Us),a.position="absolute";return l&&u&&(m=Qr(_),m.time=hn.time,m.width=_[h]),ii(f?p*s/d:p&&s?d/p*s:0)},Er=function(e,t,i,n){var s;return ad||sd(),t in sr&&t!=="transform"&&(t=sr[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ar[t]&&t!=="transform"?(s=Da(e,n),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Lc(Sn(e,dn))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||n||~(s+"").indexOf("calc("))&&(s=Ic[t]&&Ic[t](e,t,i)||Sn(e,t)||Wf(e,t)||(t==="opacity"?1:0))),i&&!~(s+"").trim().indexOf(" ")?rs(e,t,s,i)+i:s},rS=function(e,t,i,n){if(!i||i==="none"){var s=xo(t,e,1),o=s&&Sn(e,s,1);o&&o!==i?(t=s,i=o):t==="borderColor"&&(i=Sn(e,"borderTopColor"))}var a=new Qi(this._pt,e.style,t,0,1,Qf),l=0,c=0,h,d,f,u,p,_,m,g,y,w,v,b;if(a.b=i,a.e=n,i+="",n+="",n.substring(0,6)==="var(--"&&(n=Sn(e,n.substring(4,n.indexOf(")")))),n==="auto"&&(_=e.style[t],e.style[t]=n,n=Sn(e,t)||n,_?e.style[t]=_:ns(e,t)),h=[i,n],qf(h),i=h[0],n=h[1],f=i.match(Ps)||[],b=n.match(Ps)||[],b.length){for(;d=Ps.exec(n);)m=d[0],y=n.substring(l,d.index),p?p=(p+1)%5:(y.substr(-5)==="rgba("||y.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(u=parseFloat(_)||0,v=_.substr((u+"").length),m.charAt(1)==="="&&(m=Is(u,m)+v),g=parseFloat(m),w=m.substr((g+"").length),l=Ps.lastIndex-w.length,w||(w=w||fn.units[t]||v,l===n.length&&(n+=w,a.e+=w)),v!==w&&(u=rs(e,t,_,w)||0),a._pt={_next:a._pt,p:y||c===1?y:",",s:u,c:g-u,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<n.length?n.substring(l,n.length):""}else a.r=t==="display"&&n==="none"?fg:ug;return zf.test(n)&&(a.e=0),this._pt=a,a},lg={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},sS=function(e){var t=e.split(" "),i=t[0],n=t[1]||"50%";return(i==="top"||i==="bottom"||n==="left"||n==="right")&&(e=i,i=n,n=e),t[0]=lg[i]||i,t[1]=lg[n]||n,t.join(" ")},oS=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var i=t.t,n=i.style,s=t.u,o=i._gsap,a,l,c;if(s==="all"||s===!0)n.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],Ar[a]&&(l=1,a=a==="transformOrigin"?dn:Kt),ns(i,a);l&&(ns(i,Kt),o&&(o.svg&&i.removeAttribute("transform"),n.scale=n.rotate=n.translate="none",Da(i,1),o.uncache=1,dg(n)))}},Ic={clearProps:function(e,t,i,n,s){if(s.data!=="isFromStart"){var o=e._pt=new Qi(e._pt,t,i,0,0,oS);return o.u=n,o.pr=-10,o.tween=s,e._props.push(i),1}}},La=[1,0,0,1,0,0],xg={},vg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},cg=function(e){var t=Sn(e,Kt);return vg(t)?La:t.substr(7).match(Bf).map(ii)},hd=function(e,t){var i=e._gsap||Qr(e),n=e.style,s=cg(e),o,a,l,c;return i.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?La:s):(s===La&&!e.offsetParent&&e!==go&&!i.svg&&(l=n.display,n.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,go.appendChild(e)),s=cg(e),l?n.display=l:ns(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):go.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},od=function(e,t,i,n,s,o){var a=e._gsap,l=s||hd(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],p=l[1],_=l[2],m=l[3],g=l[4],y=l[5],w=t.split(" "),v=parseFloat(w[0])||0,b=parseFloat(w[1])||0,E,x,M,C;i?l!==La&&(x=u*m-p*_)&&(M=v*(m/x)+b*(-_/x)+(_*y-m*g)/x,C=v*(-p/x)+b*(u/x)-(u*y-p*g)/x,v=M,b=C):(E=gg(e),v=E.x+(~w[0].indexOf("%")?v/100*E.width:v),b=E.y+(~(w[1]||w[0]).indexOf("%")?b/100*E.height:b)),n||n!==!1&&a.smooth?(g=v-c,y=b-h,a.xOffset=d+(g*u+y*_)-g,a.yOffset=f+(g*p+y*m)-y):a.xOffset=a.yOffset=0,a.xOrigin=v,a.yOrigin=b,a.smooth=!!n,a.origin=t,a.originIsAbsolute=!!i,e.style[dn]="0px 0px",o&&(is(o,a,"xOrigin",c,v),is(o,a,"yOrigin",h,b),is(o,a,"xOffset",d,a.xOffset),is(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",v+" "+b)},Da=function(e,t){var i=e._gsap||new Yf(e);if("x"in i&&!t&&!i.uncache)return i;var n=e.style,s=i.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Sn(e,dn)||"0",h,d,f,u,p,_,m,g,y,w,v,b,E,x,M,C,A,D,I,O,L,k,V,B,Q,q,R,$,ge,Ae,J,he;return h=d=f=_=m=g=y=w=v=0,u=p=1,i.svg=!!(e.getCTM&&_g(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(n[Kt]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[Kt]!=="none"?l[Kt]:"")),n.scale=n.rotate=n.translate="none"),x=hd(e,i.svg),i.svg&&(i.uncache?(Q=e.getBBox(),c=i.xOrigin-Q.x+"px "+(i.yOrigin-Q.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),od(e,B||c,!!B||i.originIsAbsolute,i.smooth!==!1,x)),b=i.xOrigin||0,E=i.yOrigin||0,x!==La&&(D=x[0],I=x[1],O=x[2],L=x[3],h=k=x[4],d=V=x[5],x.length===6?(u=Math.sqrt(D*D+I*I),p=Math.sqrt(L*L+O*O),_=D||I?mo(I,D)*Fs:0,y=O||L?mo(O,L)*Fs+_:0,y&&(p*=Math.abs(Math.cos(y*_o))),i.svg&&(h-=b-(b*D+E*O),d-=E-(b*I+E*L))):(he=x[6],Ae=x[7],R=x[8],$=x[9],ge=x[10],J=x[11],h=x[12],d=x[13],f=x[14],M=mo(he,ge),m=M*Fs,M&&(C=Math.cos(-M),A=Math.sin(-M),B=k*C+R*A,Q=V*C+$*A,q=he*C+ge*A,R=k*-A+R*C,$=V*-A+$*C,ge=he*-A+ge*C,J=Ae*-A+J*C,k=B,V=Q,he=q),M=mo(-O,ge),g=M*Fs,M&&(C=Math.cos(-M),A=Math.sin(-M),B=D*C-R*A,Q=I*C-$*A,q=O*C-ge*A,J=L*A+J*C,D=B,I=Q,O=q),M=mo(I,D),_=M*Fs,M&&(C=Math.cos(M),A=Math.sin(M),B=D*C+I*A,Q=k*C+V*A,I=I*C-D*A,V=V*C-k*A,D=B,k=Q),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),u=ii(Math.sqrt(D*D+I*I+O*O)),p=ii(Math.sqrt(V*V+he*he)),M=mo(k,V),y=Math.abs(M)>2e-4?M*Fs:0,v=J?1/(J<0?-J:J):0),i.svg&&(B=e.getAttribute("transform"),i.forceCSS=e.setAttribute("transform","")||!vg(Sn(e,Kt)),B&&e.setAttribute("transform",B))),Math.abs(y)>90&&Math.abs(y)<270&&(s?(u*=-1,y+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,y+=y<=0?180:-180)),t=t||i.uncache,i.x=h-((i.xPercent=h&&(!t&&i.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*i.xPercent/100:0)+o,i.y=d-((i.yPercent=d&&(!t&&i.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*i.yPercent/100:0)+o,i.z=f+o,i.scaleX=ii(u),i.scaleY=ii(p),i.rotation=ii(_)+a,i.rotationX=ii(m)+a,i.rotationY=ii(g)+a,i.skewX=y+a,i.skewY=w+a,i.transformPerspective=v+o,(i.zOrigin=parseFloat(c.split(" ")[2])||!t&&i.zOrigin||0)&&(n[dn]=Lc(c)),i.xOffset=i.yOffset=0,i.force3D=fn.force3D,i.renderTransform=i.svg?lS:mg?yg:aS,i.uncache=0,i},Lc=function(e){return(e=e.split(" "))[0]+" "+e[1]},id=function(e,t,i){var n=Ii(t);return ii(parseFloat(t)+parseFloat(rs(e,"x",i+"px",n)))+n},aS=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,yg(e,t)},Ds="0deg",Ia="0px",Ns=") ",yg=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.z,c=i.rotation,h=i.rotationY,d=i.rotationX,f=i.skewX,u=i.skewY,p=i.scaleX,_=i.scaleY,m=i.transformPerspective,g=i.force3D,y=i.target,w=i.zOrigin,v="",b=g==="auto"&&e&&e!==1||g===!0;if(w&&(d!==Ds||h!==Ds)){var E=parseFloat(h)*_o,x=Math.sin(E),M=Math.cos(E),C;E=parseFloat(d)*_o,C=Math.cos(E),o=id(y,o,x*C*-w),a=id(y,a,-Math.sin(E)*-w),l=id(y,l,M*C*-w+w)}m!==Ia&&(v+="perspective("+m+Ns),(n||s)&&(v+="translate("+n+"%, "+s+"%) "),(b||o!==Ia||a!==Ia||l!==Ia)&&(v+=l!==Ia||b?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+Ns),c!==Ds&&(v+="rotate("+c+Ns),h!==Ds&&(v+="rotateY("+h+Ns),d!==Ds&&(v+="rotateX("+d+Ns),(f!==Ds||u!==Ds)&&(v+="skew("+f+", "+u+Ns),(p!==1||_!==1)&&(v+="scale("+p+", "+_+Ns),y.style[Kt]=v||"translate(0, 0)"},lS=function(e,t){var i=t||this,n=i.xPercent,s=i.yPercent,o=i.x,a=i.y,l=i.rotation,c=i.skewX,h=i.skewY,d=i.scaleX,f=i.scaleY,u=i.target,p=i.xOrigin,_=i.yOrigin,m=i.xOffset,g=i.yOffset,y=i.forceCSS,w=parseFloat(o),v=parseFloat(a),b,E,x,M,C;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=_o,c*=_o,b=Math.cos(l)*d,E=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=_o,C=Math.tan(c-h),C=Math.sqrt(1+C*C),x*=C,M*=C,h&&(C=Math.tan(h),C=Math.sqrt(1+C*C),b*=C,E*=C)),b=ii(b),E=ii(E),x=ii(x),M=ii(M)):(b=d,M=f,E=x=0),(w&&!~(o+"").indexOf("px")||v&&!~(a+"").indexOf("px"))&&(w=rs(u,"x",o,"px"),v=rs(u,"y",a,"px")),(p||_||m||g)&&(w=ii(w+p-(p*b+_*x)+m),v=ii(v+_-(p*E+_*M)+g)),(n||s)&&(C=u.getBBox(),w=ii(w+n/100*C.width),v=ii(v+s/100*C.height)),C="matrix("+b+","+E+","+x+","+M+","+w+","+v+")",u.setAttribute("transform",C),y&&(u.style[Kt]=C)},cS=function(e,t,i,n,s){var o=360,a=mi(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?Fs:1),c=l-n,h=n+c+"deg",d,f;return a&&(d=s.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*ng)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*ng)%o-~~(c/o)*o)),e._pt=f=new Qi(e._pt,t,i,n,c,Xy),f.e=h,f.u="deg",e._props.push(i),f},hg=function(e,t){for(var i in t)e[i]=t[i];return e},hS=function(e,t,i){var n=hg({},i._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=i.style,a,l,c,h,d,f,u,p;n.svg?(c=i.getAttribute("transform"),i.setAttribute("transform",""),o[Kt]=t,a=Da(i,1),ns(i,Kt),i.setAttribute("transform",c)):(c=getComputedStyle(i)[Kt],o[Kt]=t,a=Da(i,1),o[Kt]=c);for(l in Ar)c=n[l],h=a[l],c!==h&&s.indexOf(l)<0&&(u=Ii(c),p=Ii(h),d=u!==p?rs(i,l,c,p):parseFloat(c),f=parseFloat(h),e._pt=new Qi(e._pt,a,l,d,f-d,nd),e._pt.u=p||0,e._props.push(l));hg(a,n)};Ki("padding,margin,Width,Radius",function(r,e){var t="Top",i="Right",n="Bottom",s="Left",o=(e<3?[t,i,n,s]:[t+s,t+i,n+i,n+s]).map(function(a){return e<2?r+a:"border"+a+r});Ic[e>1?"border"+r:r]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(p){return Er(a,p,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(p,_){return u[p]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,u,d)}});ud={name:"css",register:sd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,i,n,s){var o=this._props,a=e.style,l=i.vars.startAt,c,h,d,f,u,p,_,m,g,y,w,v,b,E,x,M,C;ad||sd(),this.styles=this.styles||pg(e),M=this.styles.props,this.tween=i;for(_ in t)if(_!=="autoRound"&&(h=t[_],!(cn[_]&&Jf(_,t,i,n,e,s)))){if(u=typeof h,p=Ic[_],u==="function"&&(h=h.call(i,n,e,s),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=po(h)),p)p(this,e,_,h,i)&&(x=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),h+="",wr.lastIndex=0,wr.test(c)||(m=Ii(c),g=Ii(h),g?m!==g&&(c=rs(e,_,c,g)+g):m&&(h+=m)),this.add(a,"setProperty",c,h,n,s,0,0,_),o.push(_),M.push(_,0,a[_]);else if(u!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(i,n,e,s):l[_],mi(c)&&~c.indexOf("random(")&&(c=po(c)),Ii(c+"")||c==="auto"||(c+=fn.units[_]||Ii(Er(e,_))||""),(c+"").charAt(1)==="="&&(c=Er(e,_))):c=Er(e,_),f=parseFloat(c),y=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),y&&(h=h.substr(2)),d=parseFloat(h),_ in sr&&(_==="autoAlpha"&&(f===1&&Er(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),is(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=sr[_],~_.indexOf(",")&&(_=_.split(",")[0]))),w=_ in Ar,w){if(this.styles.save(_),C=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=Sn(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var A=e.style.perspective;e.style.perspective=h,h=Sn(e,"perspective"),A?e.style.perspective=A:ns(e,"perspective")}d=parseFloat(h)}if(v||(b=e._gsap,b.renderTransform&&!t.parseTransform||Da(e,t.parseTransform),E=t.smoothOrigin!==!1&&b.smooth,v=this._pt=new Qi(this._pt,a,Kt,0,1,b.renderTransform,b,0,-1),v.dep=1),_==="scale")this._pt=new Qi(this._pt,b,"scaleY",b.scaleY,(y?Is(b.scaleY,y+d):d)-b.scaleY||0,nd),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){M.push(dn,0,a[dn]),h=sS(h),b.svg?od(e,h,0,E,0,this):(g=parseFloat(h.split(" ")[2])||0,g!==b.zOrigin&&is(this,b,"zOrigin",b.zOrigin,g),is(this,a,_,Lc(c),Lc(h)));continue}else if(_==="svgOrigin"){od(e,h,1,E,0,this);continue}else if(_ in xg){cS(this,b,_,f,y?Is(f,y+h):h);continue}else if(_==="smoothOrigin"){is(this,b,"smooth",b.smooth,h);continue}else if(_==="force3D"){b[_]=h;continue}else if(_==="transform"){hS(this,h,e);continue}}else _ in a||(_=xo(_)||_);if(w||(d||d===0)&&(f||f===0)&&!Wy.test(h)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),g=Ii(h)||(_ in fn.units?fn.units[_]:m),m!==g&&(f=rs(e,_,c,g)),this._pt=new Qi(this._pt,w?b:a,_,f,(y?Is(f,y+d):d)-f,!w&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?Zy:nd),this._pt.u=g||0,w&&C!==h?(this._pt.b=c,this._pt.e=C,this._pt.r=Yy):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=qy);else if(_ in a)rS.call(this,e,_,c,y?y+h:h);else if(_ in e)this.add(e,_,c||e[_],y?y+h:h,n,s);else if(_!=="parseTransform"){Ec(_,h);continue}w||(_ in a?M.push(_,0,a[_]):typeof e[_]=="function"?M.push(_,2,e[_]()):M.push(_,1,c||e[_])),o.push(_)}}x&&ed(this)},render:function(e,t){if(t.tween._time||!ld())for(var i=t._pt;i;)i.r(e,i.d),i=i._next;else t.styles.revert()},get:Er,aliases:sr,getSetter:function(e,t,i){var n=sr[t];return n&&n.indexOf(",")<0&&(t=n),t in Ar&&t!==dn&&(e._gsap.x||Er(e,"x"))?i&&ig===i?t==="scale"?Qy:Ky:(ig=i||{})&&(t==="scale"?jy:eS):e.style&&!Tc(e.style[t])?Jy:~t.indexOf("-")?$y:Pc(e,t)},core:{_removeProperty:ns,_getMatrix:hd}};ki.utils.checkPrefix=xo;ki.core.getStyleSaver=pg;(function(r,e,t,i){var n=Ki(r+","+e+","+t,function(s){Ar[s]=1});Ki(e,function(s){fn.units[s]="deg",xg[s]=1}),sr[n[13]]=r+","+e,Ki(i,function(s){var o=s.split(":");sr[o[1]]=n[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Ki("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){fn.units[r]="px"});ki.registerPlugin(ud)});var _t,sA,Mg=It(()=>{td();Sg();_t=ki.registerPlugin(ud)||ki,sA=_t.core.Tween});function bg(r,e){for(var t=0;t<e.length;t++){var i=e[t];i.enumerable=i.enumerable||!1,i.configurable=!0,"value"in i&&(i.writable=!0),Object.defineProperty(r,i.key,i)}}function uS(r,e,t){return e&&bg(r.prototype,e),t&&bg(r,t),r}var Li,Fc,fS,pn,ss,os,yo,Tg,Os,So,Eg,Cr,Yn,Ag,Cg,Rg,vo,nt,Zn,Fa,fd,dS,Pr,Ua,en,ji,Dc,Nc,dd,Uc,Hi,ui,tn,pS,Rr,Oc,Na,wg,Pg,Ig,ni,Lg=It(()=>{Cg=function(){return Li||typeof window<"u"&&(Li=window.gsap)&&Li.registerPlugin&&Li},Rg=1,vo=[],nt=[],Zn=[],Fa=Date.now,fd=function(e,t){return t},dS=function(){var e=So.core,t=e.bridge||{},i=e._scrollers,n=e._proxies;i.push.apply(i,nt),n.push.apply(n,Zn),nt=i,Zn=n,fd=function(o,a){return t[o](a)}},Pr=function(e,t){return~Zn.indexOf(e)&&Zn[Zn.indexOf(e)+1][t]},Ua=function(e){return!!~Eg.indexOf(e)},en=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:n!==!1,capture:!!s})},ji=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},Dc="scrollLeft",Nc="scrollTop",dd=function(){return Cr&&Cr.isPressed||nt.cache++},Uc=function(e,t){var i=function n(s){if(s||s===0){Rg&&pn.history.scrollRestoration!=="manual"&&(pn.history.scrollRestoration="manual");var o=Cr&&Cr.isPressed;s=n.v=Math.round(s)||(Cr&&Cr.iOS?1:0),e(s),n.cacheID=nt.cache,o&&fd("ss",s)}else(t||nt.cache!==n.cacheID||fd("ref"))&&(n.cacheID=nt.cache,n.v=e());return n.v+n.offset};return i.offset=0,e&&i},Hi={s:Dc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Uc(function(r){return arguments.length?pn.scrollTo(r,ui.sc()):pn.pageXOffset||ss[Dc]||os[Dc]||yo[Dc]||0})},ui={s:Nc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Hi,sc:Uc(function(r){return arguments.length?pn.scrollTo(Hi.sc(),r):pn.pageYOffset||ss[Nc]||os[Nc]||yo[Nc]||0})},tn=function(e,t){return(t&&t._ctx&&t._ctx.selector||Li.utils.toArray)(e)[0]||(typeof e=="string"&&Li.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},pS=function(e,t){for(var i=t.length;i--;)if(t[i]===e||t[i].contains(e))return!0;return!1},Rr=function(e,t){var i=t.s,n=t.sc;Ua(e)&&(e=ss.scrollingElement||os);var s=nt.indexOf(e),o=n===ui.sc?1:2;!~s&&(s=nt.push(e)-1),nt[s+o]||en(e,"scroll",dd);var a=nt[s+o],l=a||(nt[s+o]=Uc(Pr(e,i),!0)||(Ua(e)?n:Uc(function(c){return arguments.length?e[i]=c:e[i]})));return l.target=e,a||(l.smooth=Li.getProperty(e,"scrollBehavior")==="smooth"),l},Oc=function(e,t,i){var n=e,s=e,o=Fa(),a=o,l=t||50,c=Math.max(500,l*3),h=function(p,_){var m=Fa();_||m-o>l?(s=n,n=p,a=o,o=m):i?n+=p:n=s+(p-s)/(m-a)*(o-a)},d=function(){s=n=i?0:n,a=o=0},f=function(p){var _=a,m=s,g=Fa();return(p||p===0)&&p!==n&&h(p),o===a||g-a>c?0:(n+(i?m:-m))/((i?g:o)-_)*1e3};return{update:h,reset:d,getVelocity:f}},Na=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},wg=function(e){var t=Math.max.apply(Math,e),i=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(i)?t:i},Pg=function(){So=Li.core.globals().ScrollTrigger,So&&So.core&&dS()},Ig=function(e){return Li=e||Cg(),!Fc&&Li&&typeof document<"u"&&document.body&&(pn=window,ss=document,os=ss.documentElement,yo=ss.body,Eg=[pn,ss,os,yo],fS=Li.utils.clamp,Ag=Li.core.context||function(){},Os="onpointerenter"in yo?"pointer":"mouse",Tg=ni.isTouch=pn.matchMedia&&pn.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in pn||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Yn=ni.eventTypes=("ontouchstart"in os?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in os?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Rg=0},500),Fc=1),So||Pg(),Fc};Hi.op=ui;nt.cache=0;ni=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(i){Fc||Ig(Li)||console.warn("Please gsap.registerPlugin(Observer)"),So||Pg();var n=i.tolerance,s=i.dragMinimum,o=i.type,a=i.target,l=i.lineHeight,c=i.debounce,h=i.preventDefault,d=i.onStop,f=i.onStopDelay,u=i.ignore,p=i.wheelSpeed,_=i.event,m=i.onDragStart,g=i.onDragEnd,y=i.onDrag,w=i.onPress,v=i.onRelease,b=i.onRight,E=i.onLeft,x=i.onUp,M=i.onDown,C=i.onChangeX,A=i.onChangeY,D=i.onChange,I=i.onToggleX,O=i.onToggleY,L=i.onHover,k=i.onHoverEnd,V=i.onMove,B=i.ignoreCheck,Q=i.isNormalizer,q=i.onGestureStart,R=i.onGestureEnd,$=i.onWheel,ge=i.onEnable,Ae=i.onDisable,J=i.onClick,he=i.scrollSpeed,be=i.capture,Ee=i.allowClicks,le=i.lockAxis,Oe=i.onLockAxis;this.target=a=tn(a)||os,this.vars=i,u&&(u=Li.utils.toArray(u)),n=n||1e-9,s=s||0,p=p||1,he=he||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(pn.getComputedStyle(yo).lineHeight)||22);var Tt,Le,$e,Ne,Be,ut,st,K=this,Ve=0,Dt=0,mt=i.passive||!h&&i.passive!==!1,je=Rr(a,Hi),qt=Rr(a,ui),Yt=je(),H=qt(),St=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Yn[0]==="pointerdown",ct=Ua(a),qe=a.ownerDocument||ss,me=[0,0,0],et=[0,0,0],Ue=0,Ge=function(){return Ue=Fa()},P=function(Me,se){return(K.event=Me)&&u&&pS(Me.target,u)||se&&St&&Me.pointerType!=="touch"||B&&B(Me,se)},T=function(){K._vx.reset(),K._vy.reset(),Le.pause(),d&&d(K)},Y=function(){var Me=K.deltaX=wg(me),se=K.deltaY=wg(et),ne=Math.abs(Me)>=n,we=Math.abs(se)>=n;D&&(ne||we)&&D(K,Me,se,me,et),ne&&(b&&K.deltaX>0&&b(K),E&&K.deltaX<0&&E(K),C&&C(K),I&&K.deltaX<0!=Ve<0&&I(K),Ve=K.deltaX,me[0]=me[1]=me[2]=0),we&&(M&&K.deltaY>0&&M(K),x&&K.deltaY<0&&x(K),A&&A(K),O&&K.deltaY<0!=Dt<0&&O(K),Dt=K.deltaY,et[0]=et[1]=et[2]=0),(Ne||$e)&&(V&&V(K),$e&&(m&&$e===1&&m(K),y&&y(K),$e=0),Ne=!1),ut&&!(ut=!1)&&Oe&&Oe(K),Be&&($(K),Be=!1),Tt=0},ae=function(Me,se,ne){me[ne]+=Me,et[ne]+=se,K._vx.update(Me),K._vy.update(se),c?Tt||(Tt=requestAnimationFrame(Y)):Y()},re=function(Me,se){le&&!st&&(K.axis=st=Math.abs(Me)>Math.abs(se)?"x":"y",ut=!0),st!=="y"&&(me[2]+=Me,K._vx.update(Me,!0)),st!=="x"&&(et[2]+=se,K._vy.update(se,!0)),c?Tt||(Tt=requestAnimationFrame(Y)):Y()},_e=function(Me){if(!P(Me,1)){Me=Na(Me,h);var se=Me.clientX,ne=Me.clientY,we=se-K.x,ie=ne-K.y,Ce=K.isDragging;K.x=se,K.y=ne,(Ce||(we||ie)&&(Math.abs(K.startX-se)>=s||Math.abs(K.startY-ne)>=s))&&($e||($e=Ce?2:1),Ce||(K.isDragging=!0),re(we,ie))}},Se=K.onPress=function(ue){P(ue,1)||ue&&ue.button||(K.axis=st=null,Le.pause(),K.isPressed=!0,ue=Na(ue),Ve=Dt=0,K.startX=K.x=ue.clientX,K.startY=K.y=ue.clientY,K._vx.reset(),K._vy.reset(),en(Q?a:qe,Yn[1],_e,mt,!0),K.deltaX=K.deltaY=0,w&&w(K))},Z=K.onRelease=function(ue){if(!P(ue,1)){ji(Q?a:qe,Yn[1],_e,!0);var Me=!isNaN(K.y-K.startY),se=K.isDragging,ne=se&&(Math.abs(K.x-K.startX)>3||Math.abs(K.y-K.startY)>3),we=Na(ue);!ne&&Me&&(K._vx.reset(),K._vy.reset(),h&&Ee&&Li.delayedCall(.08,function(){if(Fa()-Ue>300&&!ue.defaultPrevented){if(ue.target.click)ue.target.click();else if(qe.createEvent){var ie=qe.createEvent("MouseEvents");ie.initMouseEvent("click",!0,!0,pn,1,we.screenX,we.screenY,we.clientX,we.clientY,!1,!1,!1,!1,0,null),ue.target.dispatchEvent(ie)}}})),K.isDragging=K.isGesturing=K.isPressed=!1,d&&se&&!Q&&Le.restart(!0),$e&&Y(),g&&se&&g(K),v&&v(K,ne)}},te=function(Me){return Me.touches&&Me.touches.length>1&&(K.isGesturing=!0)&&q(Me,K.isDragging)},pe=function(){return(K.isGesturing=!1)||R(K)},F=function(Me){if(!P(Me)){var se=je(),ne=qt();ae((se-Yt)*he,(ne-H)*he,1),Yt=se,H=ne,d&&Le.restart(!0)}},ee=function(Me){if(!P(Me)){Me=Na(Me,h),$&&(Be=!0);var se=(Me.deltaMode===1?l:Me.deltaMode===2?pn.innerHeight:1)*p;ae(Me.deltaX*se,Me.deltaY*se,0),d&&!Q&&Le.restart(!0)}},j=function(Me){if(!P(Me)){var se=Me.clientX,ne=Me.clientY,we=se-K.x,ie=ne-K.y;K.x=se,K.y=ne,Ne=!0,d&&Le.restart(!0),(we||ie)&&re(we,ie)}},xe=function(Me){K.event=Me,L(K)},fe=function(Me){K.event=Me,k(K)},ve=function(Me){return P(Me)||Na(Me,h)&&J(K)};Le=K._dc=Li.delayedCall(f||.25,T).pause(),K.deltaX=K.deltaY=0,K._vx=Oc(0,50,!0),K._vy=Oc(0,50,!0),K.scrollX=je,K.scrollY=qt,K.isDragging=K.isGesturing=K.isPressed=!1,Ag(this),K.enable=function(ue){return K.isEnabled||(en(ct?qe:a,"scroll",dd),o.indexOf("scroll")>=0&&en(ct?qe:a,"scroll",F,mt,be),o.indexOf("wheel")>=0&&en(a,"wheel",ee,mt,be),(o.indexOf("touch")>=0&&Tg||o.indexOf("pointer")>=0)&&(en(a,Yn[0],Se,mt,be),en(qe,Yn[2],Z),en(qe,Yn[3],Z),Ee&&en(a,"click",Ge,!0,!0),J&&en(a,"click",ve),q&&en(qe,"gesturestart",te),R&&en(qe,"gestureend",pe),L&&en(a,Os+"enter",xe),k&&en(a,Os+"leave",fe),V&&en(a,Os+"move",j)),K.isEnabled=!0,K.isDragging=K.isGesturing=K.isPressed=Ne=$e=!1,K._vx.reset(),K._vy.reset(),Yt=je(),H=qt(),ue&&ue.type&&Se(ue),ge&&ge(K)),K},K.disable=function(){K.isEnabled&&(vo.filter(function(ue){return ue!==K&&Ua(ue.target)}).length||ji(ct?qe:a,"scroll",dd),K.isPressed&&(K._vx.reset(),K._vy.reset(),ji(Q?a:qe,Yn[1],_e,!0)),ji(ct?qe:a,"scroll",F,be),ji(a,"wheel",ee,be),ji(a,Yn[0],Se,be),ji(qe,Yn[2],Z),ji(qe,Yn[3],Z),ji(a,"click",Ge,!0),ji(a,"click",ve),ji(qe,"gesturestart",te),ji(qe,"gestureend",pe),ji(a,Os+"enter",xe),ji(a,Os+"leave",fe),ji(a,Os+"move",j),K.isEnabled=K.isPressed=K.isDragging=!1,Ae&&Ae(K))},K.kill=K.revert=function(){K.disable();var ue=vo.indexOf(K);ue>=0&&vo.splice(ue,1),Cr===K&&(Cr=0)},vo.push(K),Q&&Ua(a)&&(Cr=K),K.enable(_)},uS(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();ni.version="3.15.1";ni.create=function(r){return new ni(r)};ni.register=Ig;ni.getAll=function(){return vo.slice()};ni.getById=function(r){return vo.filter(function(e){return e.vars.id===r})[0]};Cg()&&Li.registerPlugin(ni)});var ze,To,lt,Rt,wn,Ct,Ad,jc,Ja,Ga,Ba,Bc,Vi,ih,yd,rn,Dg,Ng,Eo,$g,pd,Kg,nn,Sd,Qg,jg,as,Md,Cd,Ao,Rd,ls,bd,md,zc,Gi,gd,Fn,za,Fg,Ug,mS,Og,Bg,or,ka,e0,t0,Gs,i0,n0,gS,_S,ar,kc,bn,Wi,Ha,Bs,Oa,Mo,bo,r0,s0,Pd,Id,ks,Hs,Wa,Xa,qa,Ya,fi,Dn,Ro,Ld,gi,Nn,xS,zg,Ir,eh,o0,vS,Dd,yS,Hc,bi,Mi,Vc,kg,Gc,th,Zc,Wc,Jc,at,wd,$a,Hg,wo,_d,Va,Ws,SS,a0,Xs,Mn,l0,c0,Nd,h0,sn,Vs,Vg,MS,u0,Gg,zs,Td,$c,Za,Lr,Ed,Kc,bS,xd,wS,Co,Xc,TS,Qc,Wg,ES,Xg,f0,qc,qg,Qe,Yg,vd,Yc,AS,d0,CS,Zg,Jg,RS,p0=It(()=>{Lg();zc=1,Gi=Date.now,gd=Gi(),Fn=0,za=0,Fg=function(e,t,i){var n=bn(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return i["_"+t+"Clamp"]=n,n?e.substr(6,e.length-7):e},Ug=function(e,t){return t&&(!bn(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},mS=function r(){return za&&requestAnimationFrame(r)},Og=function(){return ih=1},Bg=function(){return ih=0},or=function(e){return e},ka=function(e){return Math.round(e*1e5)/1e5||0},e0=function(){return typeof window<"u"},t0=function(){return ze||e0()&&(ze=window.gsap)&&ze.registerPlugin&&ze},Gs=function(e){return!!~Ad.indexOf(e)},i0=function(e){return(e==="Height"?Rd:lt["inner"+e])||wn["client"+e]||Ct["client"+e]},n0=function(e){return Pr(e,"getBoundingClientRect")||(Gs(e)?function(){return Qc.width=lt.innerWidth,Qc.height=Rd,Qc}:function(){return Ir(e)})},gS=function(e,t,i){var n=i.d,s=i.d2,o=i.a;return(o=Pr(e,"getBoundingClientRect"))?function(){return o()[n]}:function(){return(t?i0(s):e["client"+s])||0}},_S=function(e,t){return!t||~Zn.indexOf(e)?n0(e):function(){return Qc}},ar=function(e,t){var i=t.s,n=t.d2,s=t.d,o=t.a;return Math.max(0,(i="scroll"+n)&&(o=Pr(e,i))?o()-n0(e)()[s]:Gs(e)?(wn[i]||Ct[i])-i0(n):e[i]-e["offset"+n])},kc=function(e,t){for(var i=0;i<Eo.length;i+=3)(!t||~t.indexOf(Eo[i+1]))&&e(Eo[i],Eo[i+1],Eo[i+2])},bn=function(e){return typeof e=="string"},Wi=function(e){return typeof e=="function"},Ha=function(e){return typeof e=="number"},Bs=function(e){return typeof e=="object"},Oa=function(e,t,i){return e&&e.progress(t?0:1)&&i&&e.pause()},Mo=function(e,t,i){if(e.enabled){var n=e._ctx?e._ctx.add(function(){return t(e,i)}):t(e,i);n&&n.totalTime&&(e.callbackAnimation=n)}},bo=Math.abs,r0="left",s0="top",Pd="right",Id="bottom",ks="width",Hs="height",Wa="Right",Xa="Left",qa="Top",Ya="Bottom",fi="padding",Dn="margin",Ro="Width",Ld="Height",gi="px",Nn=function(e){return lt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},xS=function(e){var t=Nn(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},zg=function(e,t){for(var i in t)i in e||(e[i]=t[i]);return e},Ir=function(e,t){var i=t&&Nn(e)[yd]!=="matrix(1, 0, 0, 1, 0, 0)"&&ze.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),n=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return i&&i.progress(0).kill(),n},eh=function(e,t){var i=t.d2;return e["offset"+i]||e["client"+i]||0},o0=function(e){var t=[],i=e.labels,n=e.duration(),s;for(s in i)t.push(i[s]/n);return t},vS=function(e){return function(t){return ze.utils.snap(o0(e),t)}},Dd=function(e){var t=ze.utils.snap(e),i=Array.isArray(e)&&e.slice(0).sort(function(n,s){return n-s});return i?function(n,s,o){o===void 0&&(o=.001);var a;if(!s)return t(n);if(s>0){for(n-=o,a=0;a<i.length;a++)if(i[a]>=n)return i[a];return i[a-1]}else for(a=i.length,n+=o;a--;)if(i[a]<=n)return i[a];return i[0]}:function(n,s,o){o===void 0&&(o=.001);var a=t(n);return!s||Math.abs(a-n)<o||a-n<0==s<0?a:t(s<0?n-e:n+e)}},yS=function(e){return function(t,i){return Dd(o0(e))(t,i.direction)}},Hc=function(e,t,i,n){return i.split(",").forEach(function(s){return e(t,s,n)})},bi=function(e,t,i,n,s){return e.addEventListener(t,i,{passive:!n,capture:!!s})},Mi=function(e,t,i,n){return e.removeEventListener(t,i,!!n)},Vc=function(e,t,i){i=i&&i.wheelHandler,i&&(e(t,"wheel",i),e(t,"touchmove",i))},kg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},Gc={toggleActions:"play",anticipatePin:0},th={top:0,left:0,center:.5,bottom:1,right:1},Zc=function(e,t){if(bn(e)){var i=e.indexOf("="),n=~i?+(e.charAt(i-1)+1)*parseFloat(e.substr(i+1)):0;~i&&(e.indexOf("%")>i&&(n*=t/100),e=e.substr(0,i-1)),e=n+(e in th?th[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},Wc=function(e,t,i,n,s,o,a,l){var c=s.startColor,h=s.endColor,d=s.fontSize,f=s.indent,u=s.fontWeight,p=Rt.createElement("div"),_=Gs(i)||Pr(i,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?Ct:i.tagName==="IFRAME"?i.contentDocument.body:i,y=e.indexOf("start")!==-1,w=y?c:h,v="border-color:"+w+";font-size:"+d+";color:"+w+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return v+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(v+=(n===ui?Pd:Id)+":"+(o+parseFloat(f))+"px;"),a&&(v+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=y,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=v,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+n.op.d2],Jc(p,0,n,y),p},Jc=function(e,t,i,n){var s={display:"block"},o=i[n?"os2":"p2"],a=i[n?"p2":"os2"];e._isFlipped=n,s[i.a+"Percent"]=n?-100:0,s[i.a]=n?"1px":0,s["border"+o+Ro]=1,s["border"+a+Ro]=0,s[i.p]=t+"px",ze.set(e,s)},at=[],wd={},Hg=function(){return Gi()-Fn>34&&($a||($a=requestAnimationFrame(Lr)))},wo=function(){(!nn||!nn.isPressed||nn.startX>Ct.clientWidth)&&(nt.cache++,nn?$a||($a=requestAnimationFrame(Lr)):Lr(),Fn||Xs("scrollStart"),Fn=Gi())},_d=function(){jg=lt.innerWidth,Qg=lt.innerHeight},Va=function(e){nt.cache++,(e===!0||!Vi&&!Kg&&!Rt.fullscreenElement&&!Rt.webkitFullscreenElement&&(!Sd||jg!==lt.innerWidth||Math.abs(lt.innerHeight-Qg)>lt.innerHeight*.25))&&jc.restart(!0)},Ws={},SS=[],a0=function r(){return Mi(Qe,"scrollEnd",r)||zs(!0)},Xs=function(e){return Ws[e]&&Ws[e].map(function(t){return t()})||SS},Mn=[],l0=function(e){for(var t=0;t<Mn.length;t+=5)(!e||Mn[t+4]&&Mn[t+4].query===e)&&(Mn[t].style.cssText=Mn[t+1],Mn[t].getBBox&&Mn[t].setAttribute("transform",Mn[t+2]||""),Mn[t+3].uncache=1)},c0=function(){nt.cache++,nt.forEach(function(e){return Wi(e)&&(e.rec=e())})},Nd=function(e,t){var i;for(rn=0;rn<at.length;rn++)i=at[rn],i&&(!t||i._ctx===t)&&(e?i.kill(1):i.revert(!0,!0));ls=!0,t&&l0(t),t||Xs("revert")},h0=function(e,t){nt.cache++,(t||!sn)&&nt.forEach(function(i){return Wi(i)&&i.cacheID++&&(i.rec=0)}),bn(e)&&(Cd=e,lt.history.scrollRestoration!==e&&(lt.history.scrollRestoration=e))},Vs=0,MS=function(){if(Vg!==Vs){var e=Vg=Vs;requestAnimationFrame(function(){return e===Vs&&zs(!0)})}},u0=function(){Ct.appendChild(Ao),Rd=!nn&&Ao.offsetHeight||lt.innerHeight,Ct.removeChild(Ao)},Gg=function(e){return Ja(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},zs=function(e,t){if(wn=Rt.documentElement,Ct=Rt.body,Ad=[lt,Rt,wn,Ct],Fn&&!e&&!ls){bi(Qe,"scrollEnd",a0);return}u0(),sn=Qe.isRefreshing=!0,ls||c0();var i=Xs("refreshInit");$g&&Qe.sort(),t||Nd(),nt.forEach(function(n){Wi(n)&&(n.smooth&&(n.target.style.scrollBehavior="auto"),n(0))}),at.slice(0).forEach(function(n){return n.refresh()}),ls=!1,at.forEach(function(n){if(n._subPinOffset&&n.pin){var s=n.vars.horizontal?"offsetWidth":"offsetHeight",o=n.pin[s];n.revert(!0,1),n.adjustPinSpacing(n.pin[s]-o),n.refresh()}}),bd=1,Gg(!0),at.forEach(function(n){var s=ar(n.scroller,n._dir),o=n.vars.end==="max"||n._endClamp&&n.end>s,a=n._startClamp&&n.start>=s;(o||a)&&n.setPositions(a?s-1:n.start,o?Math.max(a?s:n.start+1,s):n.end,!0)}),Gg(!1),bd=0,i.forEach(function(n){return n&&n.render&&n.render(-1)}),nt.forEach(function(n){Wi(n)&&(n.smooth&&requestAnimationFrame(function(){return n.target.style.scrollBehavior="smooth"}),n.rec&&n(n.rec))}),h0(Cd,1),jc.pause(),Vs++,sn=2,Lr(2),at.forEach(function(n){return Wi(n.vars.onRefresh)&&n.vars.onRefresh(n)}),sn=Qe.isRefreshing=!1,Xs("refresh")},Td=0,$c=1,Lr=function(e){if(e===2||!sn&&!ls){Qe.isUpdating=!0,Za&&Za.update(0);var t=at.length,i=Gi(),n=i-gd>=50,s=t&&at[0].scroll();if($c=Td>s?-1:1,sn||(Td=s),n&&(Fn&&!ih&&i-Fn>200&&(Fn=0,Xs("scrollEnd")),Ba=gd,gd=i),$c<0){for(rn=t;rn-- >0;)at[rn]&&at[rn].update(0,n);$c=1}else for(rn=0;rn<t;rn++)at[rn]&&at[rn].update(0,n);Qe.isUpdating=!1}$a=0},Ed=[r0,s0,Id,Pd,Dn+Ya,Dn+Wa,Dn+qa,Dn+Xa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],Kc=Ed.concat([ks,Hs,"boxSizing","max"+Ro,"max"+Ld,"position",Dn,fi,fi+qa,fi+Wa,fi+Ya,fi+Xa]),bS=function(e,t,i){Co(i);var n=e._gsap;if(n.spacerIsNative)Co(n.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},xd=function(e,t,i,n){if(!e._gsap.swappedIn){for(var s=Ed.length,o=t.style,a=e.style,l;s--;)l=Ed[s],o[l]=i[l];o.position=i.position==="absolute"?"absolute":"relative",i.display==="inline"&&(o.display="inline-block"),a[Id]=a[Pd]="auto",o.flexBasis=i.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[ks]=eh(e,Hi)+gi,o[Hs]=eh(e,ui)+gi,o[fi]=a[Dn]=a[s0]=a[r0]="0",Co(n),a[ks]=a["max"+Ro]=i[ks],a[Hs]=a["max"+Ld]=i[Hs],a[fi]=i[fi],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},wS=/([A-Z])/g,Co=function(e){if(e){var t=e.t.style,i=e.length,n=0,s,o;for((e.t._gsap||ze.core.getCache(e.t)).uncache=1;n<i;n+=2)o=e[n+1],s=e[n],o?t[s]=o:t[s]&&t.removeProperty(s.replace(wS,"-$1").toLowerCase())}},Xc=function(e){for(var t=Kc.length,i=e.style,n=[],s=0;s<t;s++)n.push(Kc[s],i[Kc[s]]);return n.t=e,n},TS=function(e,t,i){for(var n=[],s=e.length,o=i?8:0,a;o<s;o+=2)a=e[o],n.push(a,a in t?t[a]:e[o+1]);return n.t=e.t,n},Qc={left:0,top:0},Wg=function(e,t,i,n,s,o,a,l,c,h,d,f,u,p){Wi(e)&&(e=e(l)),bn(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?Zc("0"+e.substr(3),i):0));var _=u?u.time():0,m,g,y;if(u&&u.seek(0),isNaN(e)||(e=+e),Ha(e))u&&(e=ze.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,e)),a&&Jc(a,i,n,!0);else{Wi(t)&&(t=t(l));var w=(e||"0").split(" "),v,b,E,x;y=tn(t,l)||Ct,v=Ir(y)||{},(!v||!v.left&&!v.top)&&Nn(y).display==="none"&&(x=y.style.display,y.style.display="block",v=Ir(y),x?y.style.display=x:y.style.removeProperty("display")),b=Zc(w[0],v[n.d]),E=Zc(w[1]||"0",i),e=v[n.p]-c[n.p]-h+b+s-E,a&&Jc(a,E,n,i-E<20||a._isStart&&E>20),i-=i-E}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+i,C=o._isStart;m="scroll"+n.d2,Jc(o,M,n,C&&M>20||!C&&(d?Math.max(Ct[m],wn[m]):o.parentNode[m])<=M+1),d&&(c=Ir(a),d&&(o.style[n.op.p]=c[n.op.p]-n.op.m-o._offset+gi))}return u&&y&&(m=Ir(y),u.seek(f),g=Ir(y),u._caScrollDist=m[n.p]-g[n.p],e=e/u._caScrollDist*f),u&&u.seek(_),u?e:Math.round(e)},ES=/(webkit|moz|length|cssText|inset)/i,Xg=function(e,t,i,n){if(e.parentNode!==t){var s=e.style,o,a;if(t===Ct){e._stOrig=s.cssText,a=Nn(e);for(o in a)!+o&&!ES.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=i,s.left=n}else s.cssText=e._stOrig;ze.core.getCache(e).uncache=1,t.appendChild(e)}},f0=function(e,t,i){var n=t,s=n;return function(o){var a=Math.round(e());return a!==n&&a!==s&&Math.abs(a-n)>3&&Math.abs(a-s)>3&&(o=a,i&&i()),s=n,n=Math.round(o),n}},qc=function(e,t,i){var n={};n[t.p]="+="+i,ze.set(e,n)},qg=function(e,t){var i=Rr(e,t),n="_scroll"+t.p2,s=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,p={};c=c||i();var _=f0(i,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[n]=a,l.inherit=!1,l.modifiers=p,p[n]=function(){return _(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){nt.cache++,o.tween&&Lr()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=ze.to(e,l),f};return e[n]=i,i.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},bi(e,"wheel",i.wheelHandler),Qe.isTouch&&bi(e,"touchmove",i.wheelHandler),s},Qe=(function(){function r(t,i){To||r.register(ze)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Md(this),this.init(t,i)}var e=r.prototype;return e.init=function(i,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!za){this.update=this.refresh=this.kill=or;return}i=zg(bn(i)||Ha(i)||i.nodeType?{trigger:i}:i,Gc);var s=i,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,h=s.onRefresh,d=s.scrub,f=s.trigger,u=s.pin,p=s.pinSpacing,_=s.invalidateOnRefresh,m=s.anticipatePin,g=s.onScrubComplete,y=s.onSnapComplete,w=s.once,v=s.snap,b=s.pinReparent,E=s.pinSpacer,x=s.containerAnimation,M=s.fastScrollEnd,C=s.preventOverlaps,A=i.horizontal||i.containerAnimation&&i.horizontal!==!1?Hi:ui,D=!d&&d!==0,I=tn(i.scroller||lt),O=ze.core.getCache(I),L=Gs(I),k=("pinType"in i?i.pinType:Pr(I,"pinType")||L&&"fixed")==="fixed",V=[i.onEnter,i.onLeave,i.onEnterBack,i.onLeaveBack],B=D&&i.toggleActions.split(" "),Q="markers"in i?i.markers:Gc.markers,q=L?0:parseFloat(Nn(I)["border"+A.p2+Ro])||0,R=this,$=i.onRefreshInit&&function(){return i.onRefreshInit(R)},ge=gS(I,L,A),Ae=_S(I,L),J=0,he=0,be=0,Ee=Rr(I,A),le,Oe,Tt,Le,$e,Ne,Be,ut,st,K,Ve,Dt,mt,je,qt,Yt,H,St,ct,qe,me,et,Ue,Ge,P,T,Y,ae,re,_e,Se,Z,te,pe,F,ee,j,xe,fe;if(R._startClamp=R._endClamp=!1,R._dir=A,m*=45,R.scroller=I,R.scroll=x?x.time.bind(x):Ee,Le=Ee(),ls&&Ee.rec==null&&(Ee.rec=Le),R.vars=i,n=n||i.animation,"refreshPriority"in i&&($g=1,i.refreshPriority===-9999&&(Za=R)),O.tweenScroll=O.tweenScroll||{top:qg(I,ui),left:qg(I,Hi)},R.tweenTo=le=O.tweenScroll[A.p],R.scrubDuration=function(ne){te=Ha(ne)&&ne,te?Z?Z.duration(ne):Z=ze.to(n,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:te,paused:!0,onComplete:function(){return g&&g(R)}}):(Z&&Z.progress(1).kill(),Z=0)},n&&(n.vars.lazy=!1,n._initted&&!R.isReverted||n.vars.immediateRender!==!1&&i.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),R.animation=n.pause(),n.scrollTrigger=R,R.scrubDuration(d),_e=0,l||(l=n.vars.id)),v&&((!Bs(v)||v.push)&&(v={snapTo:v}),"scrollBehavior"in Ct.style&&ze.set(L?[Ct,wn]:I,{scrollBehavior:"auto"}),nt.forEach(function(ne){return Wi(ne)&&ne.target===(L?Rt.scrollingElement||wn:I)&&(ne.smooth=!1)}),Tt=Wi(v.snapTo)?v.snapTo:v.snapTo==="labels"?vS(n):v.snapTo==="labelsDirectional"?yS(n):v.directional!==!1?function(ne,we){return Dd(v.snapTo)(ne,Gi()-he<500?0:we.direction)}:ze.utils.snap(v.snapTo),pe=v.duration||{min:.1,max:2},pe=Bs(pe)?Ga(pe.min,pe.max):Ga(pe,pe),F=ze.delayedCall(v.delay||te/2||.1,function(){var ne=Ee(),we=Gi()-he<500,ie=le.tween;if((we||Math.abs(R.getVelocity())<10)&&!ie&&!ih&&J!==ne){var Ce=(ne-Ne)/je,tt=n&&!D?n.totalProgress():Ce,Je=we?0:(tt-Se)/(Gi()-Ba)*1e3||0,Xe=ze.utils.clamp(-Ce,1-Ce,bo(Je/2)*Je/.185),Wt=Ce+(v.inertia===!1?0:Xe),it,xt,vt=v,oi=vt.onStart,yt=vt.onInterrupt,jt=vt.onComplete;if(it=Tt(Wt,R),Ha(it)||(it=Wt),xt=Math.max(0,Math.round(Ne+it*je)),ne<=Be&&ne>=Ne&&xt!==ne){if(ie&&!ie._initted&&ie.data<=bo(xt-ne))return;v.inertia===!1&&(Xe=it-Ce),le(xt,{duration:pe(bo(Math.max(bo(Wt-tt),bo(it-tt))*.185/Je/.05||0)),ease:v.ease||"power3",data:bo(xt-ne),onInterrupt:function(){return F.restart(!0)&&yt&&Mo(R,yt)},onComplete:function(){R.update(),J=Ee(),n&&!D&&(Z?Z.resetTo("totalProgress",it,n._tTime/n._tDur):n.progress(it)),_e=Se=n&&!D?n.totalProgress():R.progress,y&&y(R),jt&&Mo(R,jt)}},ne,Xe*je,xt-ne-Xe*je),oi&&Mo(R,oi,le.tween)}}else R.isActive&&J!==ne&&F.restart(!0)}).pause()),l&&(wd[l]=R),f=R.trigger=tn(f||u!==!0&&u),fe=f&&f._gsap&&f._gsap.stRevert,fe&&(fe=fe(R)),u=u===!0?f:tn(u),bn(a)&&(a={targets:f,className:a}),u&&(p===!1||p===Dn||(p=!p&&u.parentNode&&u.parentNode.style&&Nn(u.parentNode).display==="flex"?!1:fi),R.pin=u,Oe=ze.core.getCache(u),Oe.spacer?qt=Oe.pinState:(E&&(E=tn(E),E&&!E.nodeType&&(E=E.current||E.nativeElement),Oe.spacerIsNative=!!E,E&&(Oe.spacerState=Xc(E))),Oe.spacer=St=E||Rt.createElement("div"),St.classList.add("pin-spacer"),l&&St.classList.add("pin-spacer-"+l),Oe.pinState=qt=Xc(u)),i.force3D!==!1&&ze.set(u,{force3D:!0}),R.spacer=St=Oe.spacer,re=Nn(u),Ge=re[p+A.os2],qe=ze.getProperty(u),me=ze.quickSetter(u,A.a,gi),xd(u,St,re),H=Xc(u)),Q){Dt=Bs(Q)?zg(Q,kg):kg,K=Wc("scroller-start",l,I,A,Dt,0),Ve=Wc("scroller-end",l,I,A,Dt,0,K),ct=K["offset"+A.op.d2];var ve=tn(Pr(I,"content")||I);ut=this.markerStart=Wc("start",l,ve,A,Dt,ct,0,x),st=this.markerEnd=Wc("end",l,ve,A,Dt,ct,0,x),x&&(xe=ze.quickSetter([ut,st],A.a,gi)),!k&&!(Zn.length&&Pr(I,"fixedMarkers")===!0)&&(xS(L?Ct:I),ze.set([K,Ve],{force3D:!0}),T=ze.quickSetter(K,A.a,gi),ae=ze.quickSetter(Ve,A.a,gi))}if(x){var ue=x.vars.onUpdate,Me=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){R.update(0,0,1),ue&&ue.apply(x,Me||[])})}if(R.previous=function(){return at[at.indexOf(R)-1]},R.next=function(){return at[at.indexOf(R)+1]},R.revert=function(ne,we){if(!we)return R.kill(!0);var ie=ne!==!1||!R.enabled,Ce=Vi;ie!==R.isReverted&&(ie&&(ee=Math.max(Ee(),R.scroll.rec||0),be=R.progress,j=n&&n.progress()),ut&&[ut,st,K,Ve].forEach(function(tt){return tt.style.display=ie?"none":"block"}),ie&&(Vi=R,R.update(ie)),u&&(!b||!R.isActive)&&(ie?bS(u,St,qt):xd(u,St,Nn(u),P)),ie||R.update(ie),Vi=Ce,R.isReverted=ie)},R.refresh=function(ne,we,ie,Ce){if(!((Vi||!R.enabled)&&!we)){if(u&&ne&&Fn){bi(r,"scrollEnd",a0);return}!sn&&$&&$(R),Vi=R,le.tween&&!ie&&(le.tween.kill(),le.tween=0),Z&&Z.pause(),_&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(z){return z.vars.immediateRender&&z.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var tt=ge(),Je=Ae(),Xe=x?x.duration():ar(I,A),Wt=je<=.01||!je,it=0,xt=Ce||0,vt=Bs(ie)?ie.end:i.end,oi=i.endTrigger||f,yt=Bs(ie)?ie.start:i.start||(i.start===0||!f?0:u?"0 0":"0 100%"),jt=R.pinnedContainer=i.pinnedContainer&&tn(i.pinnedContainer,R),Fi=f&&Math.max(0,at.indexOf(R))||0,Ht=Fi,ei,At,ci,Xn,Vt,Pt,Mt,ws,X,de,S,N,W;for(Q&&Bs(ie)&&(N=ze.getProperty(K,A.p),W=ze.getProperty(Ve,A.p));Ht-- >0;)Pt=at[Ht],Pt.end||Pt.refresh(0,1)||(Vi=R),Mt=Pt.pin,Mt&&(Mt===f||Mt===u||Mt===jt)&&!Pt.isReverted&&(de||(de=[]),de.unshift(Pt),Pt.revert(!0,!0)),Pt!==at[Ht]&&(Fi--,Ht--);for(Wi(yt)&&(yt=yt(R)),yt=Fg(yt,"start",R),Ne=Wg(yt,f,tt,A,Ee(),ut,K,R,Je,q,k,Xe,x,R._startClamp&&"_startClamp")||(u?-.001:0),Wi(vt)&&(vt=vt(R)),bn(vt)&&!vt.indexOf("+=")&&(~vt.indexOf(" ")?vt=(bn(yt)?yt.split(" ")[0]:"")+vt:(it=Zc(vt.substr(2),tt),vt=bn(yt)?yt:(x?ze.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Ne):Ne)+it,oi=f)),vt=Fg(vt,"end",R),Be=Math.max(Ne,Wg(vt||(oi?"100% 0":Xe),oi,tt,A,Ee()+it,st,Ve,R,Je,q,k,Xe,x,R._endClamp&&"_endClamp"))||-.001,it=0,Ht=Fi;Ht--;)Pt=at[Ht]||{},Mt=Pt.pin,Mt&&Pt.start-Pt._pinPush<=Ne&&!x&&Pt.end>0&&(ei=Pt.end-(R._startClamp?Math.max(0,Pt.start):Pt.start),(Mt===f&&Pt.start-Pt._pinPush<Ne||Mt===jt)&&isNaN(yt)&&(it+=ei*(1-Pt.progress)),Mt===u&&(xt+=ei));if(Ne+=it,Be+=it,R._startClamp&&(R._startClamp+=it),R._endClamp&&!sn&&(R._endClamp=Be||-.001,Be=Math.min(Be,ar(I,A))),je=Be-Ne||(Ne-=.01)&&.001,Wt&&(be=ze.utils.clamp(0,1,ze.utils.normalize(Ne,Be,ee))),R._pinPush=xt,ut&&it&&(ei={},ei[A.a]="+="+it,jt&&(ei[A.p]="-="+Ee()),ze.set([ut,st],ei)),u&&!(bd&&R.end>=ar(I,A)))ei=Nn(u),Xn=A===ui,ci=Ee(),et=parseFloat(qe(A.a))+xt,!Xe&&Be>1&&(S=(L?Rt.scrollingElement||wn:I).style,S={style:S,value:S["overflow"+A.a.toUpperCase()]},L&&Nn(Ct)["overflow"+A.a.toUpperCase()]!=="scroll"&&(S.style["overflow"+A.a.toUpperCase()]="scroll")),xd(u,St,ei),H=Xc(u),At=Ir(u,!0),ws=k&&Rr(I,Xn?Hi:ui)(),p?(P=[p+A.os2,je+xt+gi],P.t=St,Ht=p===fi?eh(u,A)+je+xt:0,Ht&&(P.push(A.d,Ht+gi),St.style.flexBasis!=="auto"&&(St.style.flexBasis=Ht+gi)),Co(P),jt&&at.forEach(function(z){z.pin===jt&&z.vars.pinSpacing!==!1&&(z._subPinOffset=!0)}),k&&Ee(ee)):(Ht=eh(u,A),Ht&&St.style.flexBasis!=="auto"&&(St.style.flexBasis=Ht+gi)),k&&(Vt={top:At.top+(Xn?ci-Ne:ws)+gi,left:At.left+(Xn?ws:ci-Ne)+gi,boxSizing:"border-box",position:"fixed"},Vt[ks]=Vt["max"+Ro]=Math.ceil(At.width)+gi,Vt[Hs]=Vt["max"+Ld]=Math.ceil(At.height)+gi,Vt[Dn]=Vt[Dn+qa]=Vt[Dn+Wa]=Vt[Dn+Ya]=Vt[Dn+Xa]="0",Vt[fi]=ei[fi],Vt[fi+qa]=ei[fi+qa],Vt[fi+Wa]=ei[fi+Wa],Vt[fi+Ya]=ei[fi+Ya],Vt[fi+Xa]=ei[fi+Xa],Yt=TS(qt,Vt,b),sn&&Ee(0)),n?(X=n._initted,pd(1),n.render(n.duration(),!0,!0),Ue=qe(A.a)-et+je+xt,Y=Math.abs(je-Ue)>1,k&&Y&&Yt.splice(Yt.length-2,2),n.render(0,!0,!0),X||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),pd(0)):Ue=je,S&&(S.value?S.style["overflow"+A.a.toUpperCase()]=S.value:S.style.removeProperty("overflow-"+A.a));else if(f&&Ee()&&!x)for(At=f.parentNode;At&&At!==Ct;)At._pinOffset&&(Ne-=At._pinOffset,Be-=At._pinOffset),At=At.parentNode;de&&de.forEach(function(z){return z.revert(!1,!0)}),R.start=Ne,R.end=Be,Le=$e=sn?ee:Ee(),!x&&!sn&&!ls&&(Le<ee&&Ee(ee),R.scroll.rec=0),R.revert(!1,!0),he=Gi(),F&&(J=-1,F.restart(!0)),Vi=0,n&&D&&(n._initted||j)&&n.progress()!==j&&n.progress(j||0,!0).render(n.time(),!0,!0),(Wt||be!==R.progress||x||_||n&&!n._initted)&&(n&&!D&&(n._initted||be||n.vars.immediateRender!==!1)&&n.totalProgress(x&&Ne<-.001&&!be?ze.utils.normalize(Ne,Be,0):be,!0),R.progress=Wt||(Le-Ne)/je===be?0:be),u&&p&&(St._pinOffset=Math.round(R.progress*Ue)),Z&&Z.invalidate(),isNaN(N)||(N-=ze.getProperty(K,A.p),W-=ze.getProperty(Ve,A.p),qc(K,A,N),qc(ut,A,N-(Ce||0)),qc(Ve,A,W),qc(st,A,W-(Ce||0))),Wt&&!sn&&R.update(),h&&!sn&&!mt&&(mt=!0,h(R),mt=!1)}},R.getVelocity=function(){return(Ee()-$e)/(Gi()-Ba)*1e3||0},R.endAnimation=function(){Oa(R.callbackAnimation),n&&(Z?Z.progress(1):n.paused()?D||Oa(n,R.direction<0,1):Oa(n,n.reversed()))},R.labelToScroll=function(ne){return n&&n.labels&&(Ne||R.refresh()||Ne)+n.labels[ne]/n.duration()*je||0},R.getTrailing=function(ne){var we=at.indexOf(R),ie=R.direction>0?at.slice(0,we).reverse():at.slice(we+1);return(bn(ne)?ie.filter(function(Ce){return Ce.vars.preventOverlaps===ne}):ie).filter(function(Ce){return R.direction>0?Ce.end<=Ne:Ce.start>=Be})},R.update=function(ne,we,ie){if(!(x&&!ie&&!ne)){var Ce=sn===!0?ee:R.scroll(),tt=ne?0:(Ce-Ne)/je,Je=tt<0?0:tt>1?1:tt||0,Xe=R.progress,Wt,it,xt,vt,oi,yt,jt,Fi;if(we&&($e=Le,Le=x?Ee():Ce,v&&(Se=_e,_e=n&&!D?n.totalProgress():Je)),m&&u&&!Vi&&!zc&&Fn&&(!Je&&Ne<Ce+(Ce-$e)/(Gi()-Ba)*m?Je=1e-4:Je===1&&Be>Ce+(Ce-$e)/(Gi()-Ba)*m&&(Je=.9999)),Je!==Xe&&R.enabled){if(Wt=R.isActive=!!Je&&Je<1,it=!!Xe&&Xe<1,yt=Wt!==it,oi=yt||!!Je!=!!Xe,R.direction=Je>Xe?1:-1,R.progress=Je,oi&&!Vi&&(xt=Je&&!Xe?0:Je===1?1:Xe===1?2:3,D&&(vt=!yt&&B[xt+1]!=="none"&&B[xt+1]||B[xt],Fi=n&&(vt==="complete"||vt==="reset"||vt in n))),C&&(yt||Fi)&&(Fi||d||!n)&&(Wi(C)?C(R):R.getTrailing(C).forEach(function(ci){return ci.endAnimation()})),D||(Z&&!Vi&&!zc?(Z._dp._time-Z._start!==Z._time&&Z.render(Z._dp._time-Z._start),Z.resetTo?Z.resetTo("totalProgress",Je,n._tTime/n._tDur):(Z.vars.totalProgress=Je,Z.invalidate().restart())):n&&n.totalProgress(Je,!!(Vi&&(he||ne)))),u){if(ne&&p&&(St.style[p+A.os2]=Ge),!k)me(ka(et+Ue*Je));else if(oi){if(jt=!ne&&Je>Xe&&Be+1>Ce&&Ce+1>=ar(I,A),b)if(!ne&&(Wt||jt)){var Ht=Ir(u,!0),ei=Ce-Ne;Xg(u,Ct,Ht.top+(A===ui?ei:0)+gi,Ht.left+(A===ui?0:ei)+gi)}else Xg(u,St);Co(Wt||jt?Yt:H),Y&&Je<1&&Wt||me(et+(Je===1&&!jt?Ue:0))}}v&&!le.tween&&!Vi&&!zc&&F.restart(!0),a&&(yt||w&&Je&&(Je<1||!md))&&Ja(a.targets).forEach(function(ci){return ci.classList[Wt||w?"add":"remove"](a.className)}),o&&!D&&!ne&&o(R),oi&&!Vi?(D&&(Fi&&(vt==="complete"?n.pause().totalProgress(1):vt==="reset"?n.restart(!0).pause():vt==="restart"?n.restart(!0):n[vt]()),o&&o(R)),(yt||!md)&&(c&&yt&&Mo(R,c),V[xt]&&Mo(R,V[xt]),w&&(Je===1?R.kill(!1,1):V[xt]=0),yt||(xt=Je===1?1:3,V[xt]&&Mo(R,V[xt]))),M&&!Wt&&Math.abs(R.getVelocity())>(Ha(M)?M:2500)&&(Oa(R.callbackAnimation),Z?Z.progress(1):Oa(n,vt==="reverse"?1:!Je,1))):D&&o&&!Vi&&o(R)}if(ae){var At=x?Ce/x.duration()*(x._caScrollDist||0):Ce;T(At+(K._isFlipped?1:0)),ae(At)}xe&&xe(-Ce/x.duration()*(x._caScrollDist||0))}},R.enable=function(ne,we){R.enabled||(R.enabled=!0,bi(I,"resize",Va),L||bi(I,"scroll",wo),$&&bi(r,"refreshInit",$),ne!==!1&&(R.progress=be=0,Le=$e=J=Ee()),we!==!1&&R.refresh())},R.getTween=function(ne){return ne&&le?le.tween:Z},R.setPositions=function(ne,we,ie,Ce){if(x){var tt=x.scrollTrigger,Je=x.duration(),Xe=tt.end-tt.start;ne=tt.start+Xe*ne/Je,we=tt.start+Xe*we/Je}R.refresh(!1,!1,{start:Ug(ne,ie&&!!R._startClamp),end:Ug(we,ie&&!!R._endClamp)},Ce),R.update()},R.adjustPinSpacing=function(ne){if(P&&ne){var we=P.indexOf(A.d)+1;P[we]=parseFloat(P[we])+ne+gi,P[1]=parseFloat(P[1])+ne+gi,Co(P)}},R.disable=function(ne,we){if(ne!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,we||Z&&Z.pause(),ee=0,Oe&&(Oe.uncache=1),$&&Mi(r,"refreshInit",$),F&&(F.pause(),le.tween&&le.tween.kill()&&(le.tween=0)),!L)){for(var ie=at.length;ie--;)if(at[ie].scroller===I&&at[ie]!==R)return;Mi(I,"resize",Va),L||Mi(I,"scroll",wo)}},R.kill=function(ne,we){R.disable(ne,we),Z&&!we&&Z.kill(),l&&delete wd[l];var ie=at.indexOf(R);ie>=0&&at.splice(ie,1),ie===rn&&$c>0&&rn--,ie=0,at.forEach(function(Ce){return Ce.scroller===R.scroller&&(ie=1)}),ie||sn||ls||(R.scroll.rec=0),n&&(n.scrollTrigger=null,ne&&n.revert({kill:!1}),we||n.kill()),ut&&[ut,st,K,Ve].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Za===R&&(Za=0),u&&(Oe&&(Oe.uncache=1),ie=0,at.forEach(function(Ce){return Ce.pin===u&&ie++}),ie||(Oe.spacer=0)),i.onKill&&i.onKill(R)},at.push(R),R.enable(!1,!1),fe&&fe(R),n&&n.add&&!je){var se=R.update;R.update=function(){R.update=se,nt.cache++,Ne||Be||R.refresh()},ze.delayedCall(.01,R.update),je=.01,Ne=Be=0}else R.refresh();u&&MS()},r.register=function(i){return To||(ze=i||t0(),e0()&&window.document&&r.enable(),To=za),To},r.defaults=function(i){if(i)for(var n in i)Gc[n]=i[n];return Gc},r.disable=function(i,n){za=0,at.forEach(function(o){return o[n?"kill":"disable"](i)}),Mi(lt,"wheel",wo),Mi(Rt,"scroll",wo),clearInterval(Bc),Mi(Rt,"touchcancel",or),Mi(Ct,"touchstart",or),Hc(Mi,Rt,"pointerdown,touchstart,mousedown",Og),Hc(Mi,Rt,"pointerup,touchend,mouseup",Bg),jc.kill(),kc(Mi);for(var s=0;s<nt.length;s+=3)Vc(Mi,nt[s],nt[s+1]),Vc(Mi,nt[s],nt[s+2])},r.enable=function(){if(lt=window,Rt=document,wn=Rt.documentElement,Ct=Rt.body,ze){if(Ja=ze.utils.toArray,Ga=ze.utils.clamp,Md=ze.core.context||or,pd=ze.core.suppressOverwrites||or,Cd=lt.history.scrollRestoration||"auto",Td=lt.pageYOffset||0,ze.core.globals("ScrollTrigger",r),Ct){za=1,Ao=document.createElement("div"),Ao.style.height="100vh",Ao.style.position="absolute",u0(),mS(),ni.register(ze),r.isTouch=ni.isTouch,as=ni.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Sd=ni.isTouch===1,bi(lt,"wheel",wo),Ad=[lt,Rt,wn,Ct],ze.matchMedia?(r.matchMedia=function(h){var d=ze.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},ze.addEventListener("matchMediaInit",function(){c0(),Nd()}),ze.addEventListener("matchMediaRevert",function(){return l0()}),ze.addEventListener("matchMedia",function(){zs(0,1),Xs("matchMedia")}),ze.matchMedia().add("(orientation: portrait)",function(){return _d(),_d})):console.warn("Requires GSAP 3.11.0 or later"),_d(),bi(Rt,"scroll",wo);var i=Ct.hasAttribute("style"),n=Ct.style,s=n.borderTopStyle,o=ze.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle="solid",a=Ir(Ct),ui.m=Math.round(a.top+ui.sc())||0,Hi.m=Math.round(a.left+Hi.sc())||0,s?n.borderTopStyle=s:n.removeProperty("border-top-style"),i||(Ct.setAttribute("style",""),Ct.removeAttribute("style")),Bc=setInterval(Hg,250),ze.delayedCall(.5,function(){return zc=0}),bi(Rt,"touchcancel",or),bi(Ct,"touchstart",or),Hc(bi,Rt,"pointerdown,touchstart,mousedown",Og),Hc(bi,Rt,"pointerup,touchend,mouseup",Bg),yd=ze.utils.checkPrefix("transform"),Kc.push(yd),To=Gi(),jc=ze.delayedCall(.2,zs).pause(),Eo=[Rt,"visibilitychange",function(){var h=lt.innerWidth,d=lt.innerHeight;Rt.hidden?(Dg=h,Ng=d):(Dg!==h||Ng!==d)&&Va()},Rt,"DOMContentLoaded",zs,lt,"load",zs,lt,"resize",Va],kc(bi),at.forEach(function(h){return h.enable(0,1)}),l=0;l<nt.length;l+=3)Vc(Mi,nt[l],nt[l+1]),Vc(Mi,nt[l],nt[l+2])}else if(Rt){var c=function h(){r.enable(),Rt.removeEventListener("DOMContentLoaded",h)};Rt.addEventListener("DOMContentLoaded",c)}}},r.config=function(i){"limitCallbacks"in i&&(md=!!i.limitCallbacks);var n=i.syncInterval;n&&clearInterval(Bc)||(Bc=n)&&setInterval(Hg,n),"ignoreMobileResize"in i&&(Sd=r.isTouch===1&&i.ignoreMobileResize),"autoRefreshEvents"in i&&(kc(Mi)||kc(bi,i.autoRefreshEvents||"none"),Kg=(i.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(i,n){var s=tn(i),o=nt.indexOf(s),a=Gs(s);~o&&nt.splice(o,a?6:2),n&&(a?Zn.unshift(lt,n,Ct,n,wn,n):Zn.unshift(s,n))},r.clearMatchMedia=function(i){at.forEach(function(n){return n._ctx&&n._ctx.query===i&&n._ctx.kill(!0,!0)})},r.isInViewport=function(i,n,s){var o=(bn(i)?tn(i):i).getBoundingClientRect(),a=o[s?ks:Hs]*n||0;return s?o.right-a>0&&o.left+a<lt.innerWidth:o.bottom-a>0&&o.top+a<lt.innerHeight},r.positionInViewport=function(i,n,s){bn(i)&&(i=tn(i));var o=i.getBoundingClientRect(),a=o[s?ks:Hs],l=n==null?a/2:n in th?th[n]*a:~n.indexOf("%")?parseFloat(n)*a/100:parseFloat(n)||0;return s?(o.left+l)/lt.innerWidth:(o.top+l)/lt.innerHeight},r.killAll=function(i){if(at.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),i!==!0){var n=Ws.killAll||[];Ws={},n.forEach(function(s){return s()})}},r})();Qe.version="3.15.1";Qe.saveStyles=function(r){return r?Ja(r).forEach(function(e){if(e&&e.style){var t=Mn.indexOf(e);t>=0&&Mn.splice(t,5),Mn.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),ze.core.getCache(e),Md())}}):Mn};Qe.revert=function(r,e){return Nd(!r,e)};Qe.create=function(r,e){return new Qe(r,e)};Qe.refresh=function(r){return r?Va(!0):(To||Qe.register())&&zs(!0)};Qe.update=function(r){return++nt.cache&&Lr(r===!0?2:0)};Qe.clearScrollMemory=h0;Qe.maxScroll=function(r,e){return ar(r,e?Hi:ui)};Qe.getScrollFunc=function(r,e){return Rr(tn(r),e?Hi:ui)};Qe.getById=function(r){return wd[r]};Qe.getAll=function(){return at.filter(function(r){return r.vars.id!=="ScrollSmoother"})};Qe.isScrolling=function(){return!!Fn};Qe.snapDirectional=Dd;Qe.addEventListener=function(r,e){var t=Ws[r]||(Ws[r]=[]);~t.indexOf(e)||t.push(e)};Qe.removeEventListener=function(r,e){var t=Ws[r],i=t&&t.indexOf(e);i>=0&&t.splice(i,1)};Qe.batch=function(r,e){var t=[],i={},n=e.interval||.016,s=e.batchMax||1e9,o=function(c,h){var d=[],f=[],u=ze.delayedCall(n,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),s<=d.length&&u.progress(1)}},a;for(a in e)i[a]=a.substr(0,2)==="on"&&Wi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return Wi(s)&&(s=s(),bi(Qe,"refresh",function(){return s=e.batchMax()})),Ja(r).forEach(function(l){var c={};for(a in i)c[a]=i[a];c.trigger=l,t.push(Qe.create(c))}),t};Yg=function(e,t,i,n){return t>n?e(n):t<0&&e(0),i>n?(n-t)/(i-t):i<0?t/(t-i):1},vd=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(ni.isTouch?" pinch-zoom":""):"none",e===wn&&r(Ct,t)},Yc={auto:1,scroll:1},AS=function(e){var t=e.event,i=e.target,n=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||ze.core.getCache(s),a=Gi(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Ct&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Yc[(l=Nn(s)).overflowY]||Yc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==i&&!Gs(s)&&(Yc[(l=Nn(s)).overflowY]||Yc[l.overflowX]),o._isScrollT=a}(o._isScroll||n==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},d0=function(e,t,i,n){return ni.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:n=n&&AS,onPress:n,onDrag:n,onScroll:n,onEnable:function(){return i&&bi(Rt,ni.eventTypes[0],Jg,!1,!0)},onDisable:function(){return Mi(Rt,ni.eventTypes[0],Jg,!0)}})},CS=/(input|label|select|textarea)/i,Jg=function(e){var t=CS.test(e.target.tagName);(t||Zg)&&(e._gsapAllow=!0,Zg=t)},RS=function(e){Bs(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,i=t.normalizeScrollX,n=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=tn(e.target)||wn,h=ze.core.globals().ScrollSmoother,d=h&&h.get(),f=as&&(e.content&&tn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),u=Rr(c,ui),p=Rr(c,Hi),_=1,m=(ni.isTouch&&lt.visualViewport?lt.visualViewport.scale*lt.visualViewport.width:lt.outerWidth)/lt.innerWidth,g=0,y=Wi(n)?function(){return n(a)}:function(){return n||2.8},w,v,b=d0(c,e.type,!0,s),E=function(){return v=!1},x=or,M=or,C=function(){l=ar(c,ui),M=Ga(as?1:0,l),i&&(x=Ga(0,ar(c,Hi))),w=Vs},A=function(){f._gsap.y=ka(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},D=function(){if(v){requestAnimationFrame(E);var Q=ka(a.deltaY/2),q=M(u.v-Q);if(f&&q!==u.v+u.offset){u.offset=q-u.v;var R=ka((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",u.cacheID=nt.cache,Lr()}return!0}u.offset&&A(),v=!0},I,O,L,k,V=function(){C(),I.isActive()&&I.vars.scrollY>l&&(u()>l?I.progress(1)&&u(l):I.resetTo("scrollY",l))};return f&&ze.set(f,{y:"+=0"}),e.ignoreCheck=function(B){return as&&B.type==="touchmove"&&D(B)||_>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},e.onPress=function(){v=!1;var B=_;_=ka((lt.visualViewport&&lt.visualViewport.scale||1)/m),I.pause(),B!==_&&vd(c,_>1.01?!0:i?!1:"x"),O=p(),L=u(),C(),w=Vs},e.onRelease=e.onGestureStart=function(B,Q){if(u.offset&&A(),!Q)k.restart(!0);else{nt.cache++;var q=y(),R,$;i&&(R=p(),$=R+q*.05*-B.velocityX/.227,q*=Yg(p,R,$,ar(c,Hi)),I.vars.scrollX=x($)),R=u(),$=R+q*.05*-B.velocityY/.227,q*=Yg(u,R,$,ar(c,ui)),I.vars.scrollY=M($),I.invalidate().duration(q).play(.01),(as&&I.vars.scrollY>=l||R>=l-1)&&ze.to({},{onUpdate:V,duration:q})}o&&o(B)},e.onWheel=function(){I._ts&&I.pause(),Gi()-g>1e3&&(w=0,g=Gi())},e.onChange=function(B,Q,q,R,$){if(Vs!==w&&C(),Q&&i&&p(x(R[2]===Q?O+(B.startX-B.x):p()+Q-R[1])),q){u.offset&&A();var ge=$[2]===q,Ae=ge?L+B.startY-B.y:u()+q-$[1],J=M(Ae);ge&&Ae!==J&&(L+=J-Ae),u(J)}(q||Q)&&Lr()},e.onEnable=function(){vd(c,i?!1:"x"),Qe.addEventListener("refresh",V),bi(lt,"resize",V),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),b.enable()},e.onDisable=function(){vd(c,!0),Mi(lt,"resize",V),Qe.removeEventListener("refresh",V),b.kill()},e.lockAxis=e.lockAxis!==!1,a=new ni(e),a.iOS=as,as&&!u()&&u(1),as&&ze.ticker.add(or),k=a._dc,I=ze.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:i?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:f0(u,u(),function(){return I.pause()})},onUpdate:Lr,onComplete:k.vars.onComplete}),a};Qe.sort=function(r){if(Wi(r))return at.sort(r);var e=lt.pageYOffset||0;return Qe.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+lt.innerHeight}),at.sort(r||function(t,i){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((i.vars.containerAnimation?1e6:i._sortY)+(i.vars.refreshPriority||0)*-1e6)})};Qe.observe=function(r){return new ni(r)};Qe.normalizeScroll=function(r){if(typeof r>"u")return nn;if(r===!0&&nn)return nn.enable();if(r===!1){nn&&nn.kill(),nn=r;return}var e=r instanceof ni?r:RS(r);return nn&&nn.target===e.target&&nn.kill(),Gs(e.target)&&(nn=e),e};Qe.core={_getVelocityProp:Oc,_inputObserver:d0,_scrollers:nt,_proxies:Zn,bridge:{ss:function(){Fn||Xs("scrollStart"),Fn=Gi()},ref:function(){return Vi}}};t0()&&ze.registerPlugin(Qe)});var Ka,Qa,m0,Ud,PS,g0,ja,_0,nh,Fd,IS,LS,x0,rh,DS,v0,y0,S0,Po,Od,NS,M0,b0,Dr,T0=It(()=>{m0=typeof Symbol=="function"?Symbol():"_split",PS=()=>Ud||Dr.register(window.gsap),g0=typeof Intl<"u"&&"Segmenter"in Intl?new Intl.Segmenter:0,ja=r=>r?typeof r=="string"?ja(document.querySelectorAll(r)):"length"in r?Array.from(r).reduce((e,t)=>(typeof t=="string"?e.push(...ja(t)):e.push(t),e),[]):[r]:[],_0=r=>ja(r).filter(e=>e&&e.nodeType===1),nh=[],Fd=function(){},IS={add:r=>r()},LS=/\s+/g,x0=new RegExp("\\p{RI}\\p{RI}|\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?(\\u{200D}\\p{Emoji}(\\p{EMod}|\\u{FE0F}\\u{20E3}?|[\\u{E0020}-\\u{E007E}]+\\u{E007F})?)*|.","gu"),rh={left:0,top:0,width:0,height:0},DS=(r,e)=>{for(;++e<r.length&&r[e]===rh;);return r[e]||rh},v0=({element:r,html:e,ariaL:t,ariaH:i})=>{r.innerHTML=e,t?r.setAttribute("aria-label",t):r.removeAttribute("aria-label"),i?r.setAttribute("aria-hidden",i):r.removeAttribute("aria-hidden")},y0=(r,e)=>{if(e){let t=new Set(r.join("").match(e)||nh),i=r.length,n,s,o,a;if(t.size)for(;--i>-1;){s=r[i];for(o of t)if(o.startsWith(s)&&o.length>s.length){for(n=0,a=s;o.startsWith(a+=r[i+ ++n])&&a.length<o.length;);if(n&&a.length===o.length){r[i]=o,r.splice(i+1,n);break}}}}return r},S0=r=>window.getComputedStyle(r).display==="inline"&&(r.style.display="inline-block"),Po=(r,e,t)=>e.insertBefore(typeof r=="string"?document.createTextNode(r):r,t),Od=(r,e,t)=>{let i=e[r+"sClass"]||"",{tag:n="div",aria:s="auto",propIndex:o=!1}=e,a=r==="line"?"block":"inline-block",l=i.indexOf("++")>-1,c=h=>{let d=document.createElement(n),f=t.length+1;return i&&(d.className=i+(l?" "+i+f:"")),o&&d.style.setProperty("--"+r,f+""),s!=="none"&&d.setAttribute("aria-hidden","true"),n!=="span"&&(d.style.position="relative",d.style.display=a),d.textContent=h,t.push(d),d};return l&&(i=i.replace("++","")),c.collection=t,c},NS=(r,e,t,i)=>{let n=Od("line",t,i),s=window.getComputedStyle(r).textAlign||"left";return(o,a)=>{let l=n("");for(l.style.textAlign=s,r.insertBefore(l,e[o]);o<a;o++)l.appendChild(e[o]);l.normalize()}},M0=(r,e,t,i,n,s,o,a,l,c)=>{var h;let d=Array.from(r.childNodes),f=0,{wordDelimiter:u,reduceWhiteSpace:p=!0,prepareText:_}=e,m=r.getBoundingClientRect(),g=m,y=!p&&window.getComputedStyle(r).whiteSpace.substring(0,3)==="pre",w=s&&c&&window.getComputedStyle(r).direction==="rtl",v=0,b=t.collection,E,x,M,C,A,D,I,O,L,k,V,B,Q,q,R,$,ge,Ae;for(typeof u=="object"?(M=u.delimiter||u,x=u.replaceWith||""):x=u===""?"":u||" ",E=x!==" ";f<d.length;f++)if(C=d[f],C.nodeType===3){for(R=C.textContent||"",p?R=R.replace(LS," "):y&&(R=R.replace(/\n/g,x+`
`)),_&&(R=_(R,r)),C.textContent=R,A=x||M?R.split(M||x):R.match(a)||nh,ge=A[A.length-1],O=E?ge.slice(-1)===" ":!ge,ge||A.pop(),g=m,I=E?A[0].charAt(0)===" ":!A[0],I&&Po(" ",r,C),A[0]||A.shift(),y0(A,l),s&&c||(C.textContent=""),L=1;L<=A.length;L++)if($=A[L-1],!p&&y&&$.charAt(0)===`
`&&((h=C.previousSibling)==null||h.remove(),Po(document.createElement("br"),r,C),$=$.slice(1)),!p&&$==="")Po(x,r,C);else if($===" ")r.insertBefore(document.createTextNode(" "),C);else{if(E&&$.charAt(0)===" "&&Po(" ",r,C),v&&L===1&&!I&&b.indexOf(v.parentNode)>-1?(D=b[b.length-1],D.appendChild(document.createTextNode(i?"":$))):(D=t(i?"":$),Po(D,r,C),v&&L===1&&!I&&D.insertBefore(v,D.firstChild)),i){if(V=g0?y0([...g0.segment($)].map(J=>J.segment),l):$.match(a)||nh,l){let J=$.match(l);J&&J.some(he=>V.indexOf(he)<0)&&(V=$.match(a)||nh)}for(Ae=0;Ae<V.length;Ae++)D.appendChild(V[Ae]===" "?document.createTextNode(" "):i(V[Ae]))}if(s&&c){if(R=C.textContent=R.substring($.length+1,R.length),k=D.getBoundingClientRect(),k.top>g.top&&(w?k.left>=g.left:k.left<=g.left)){for(B=r.cloneNode(),Q=r.childNodes[0];Q&&Q!==D;)q=Q,Q=Q.nextSibling,B.appendChild(q);r.parentNode.insertBefore(B,r),n&&S0(B)}g=k}(L<A.length||O)&&Po(L>=A.length?" ":E&&$.slice(-1)===" "?" "+x:x,r,C)}r.removeChild(C),v=0}else C.nodeType===1&&(o&&o.indexOf(C)>-1?(b.indexOf(C.previousSibling)>-1&&b[b.length-1].appendChild(C),v=C):(M0(C,e,t,i,n,s,o,a,l,!0),v=0),n&&S0(C))},b0=class w0{constructor(e,t){this.isSplit=!1,PS(),this.elements=_0(e),this.chars=[],this.words=[],this.lines=[],this.masks=[],this.vars=t,this.elements.forEach(s=>{var o;t.overwrite!==!1&&((o=s[m0])==null||o._data.orig.filter(({element:a})=>a===s).forEach(v0)),s[m0]=this}),this._split=()=>this.isSplit&&this.split(this.vars);let i=[],n=()=>{let s=i.length,o;for(;s--;){o=i[s];let a=o.element.offsetWidth;if(a!==o.width){o.width=a,this._split();return}}};this._data={orig:i,obs:typeof ResizeObserver<"u"&&new ResizeObserver(()=>{clearTimeout(this._data.t),this._data.t=setTimeout(n,200)})},Fd(this),this.split(t)}split(e){return(this._ctx||IS).add(()=>{this.isSplit&&this.revert(),this.vars=e=e||this.vars||{};let{type:t="chars,words,lines",aria:i="auto",deepSlice:n=!0,smartWrap:s,onSplit:o,autoSplit:a=!1,specialChars:l,mask:c}=this.vars,h=t.indexOf("lines")>-1,d=t.indexOf("chars")>-1,f=t.indexOf("words")>-1,u=d&&!f&&!h,p=l&&("push"in l?new RegExp("(?:"+l.join("|")+")","gu"):l),_=p?new RegExp(p.source+"|"+x0.source,"gu"):x0,m=!!e.ignore&&_0(e.ignore),{orig:g,animTime:y,obs:w}=this._data,v;(d||f||h)&&(this.elements.forEach((b,E)=>{g[E]={element:b,html:b.innerHTML,ariaL:b.getAttribute("aria-label"),ariaH:b.getAttribute("aria-hidden")},i==="auto"?b.setAttribute("aria-label",(b.textContent||"").trim()):i==="hidden"&&b.setAttribute("aria-hidden","true");let x=[],M=[],C=[],A=d?Od("char",e,x):null,D=Od("word",e,M),I,O,L,k;if(M0(b,e,D,A,u,n&&(h||u),m,_,p,!1),h){let V=ja(b.childNodes),B=NS(b,V,e,C),Q,q=[],R=0,$=window.getComputedStyle(b).direction==="rtl",ge=V.map(he=>he.nodeType===1?he.getBoundingClientRect():rh),Ae=rh,J;for(I=0;I<V.length;I++)Q=V[I],Q.nodeType===1&&(Q.nodeName==="BR"?((!I||V[I-1].nodeName!=="BR")&&(q.push(Q),B(R,I+1)),R=I+1,Ae=DS(ge,I)):(J=ge[I],I&&J.top>Ae.top&&($?J.left+J.width>Ae.left+1:J.left<Ae.left+Ae.width-1)&&(B(R,I),R=I),Ae=J));R<I&&B(R,I),q.forEach(he=>{var be;return(be=he.parentNode)==null?void 0:be.removeChild(he)})}if(!f){for(I=0;I<M.length;I++)if(O=M[I],d||!O.nextSibling||O.nextSibling.nodeType!==3)if(s&&!h){for(L=document.createElement("span"),L.style.whiteSpace="nowrap";O.firstChild;)L.appendChild(O.firstChild);O.replaceWith(L)}else O.replaceWith(...O.childNodes);else k=O.nextSibling,k&&k.nodeType===3&&(k.textContent=(O.textContent||"")+(k.textContent||""),O.remove());M.length=0,b.normalize()}this.lines.push(...C),this.words.push(...M),this.chars.push(...x)}),c&&this[c]&&this.masks.push(...this[c].map(b=>{let E=b.cloneNode();return b.replaceWith(E),E.appendChild(b),b.className&&(E.className=b.className.trim().split(" ").map(x=>x+"-mask").join(" ")),E.style.overflow="clip",E.style.verticalAlign="top",E}))),this.isSplit=!0,Qa&&h&&a&&Qa.addEventListener("loadingdone",this._split),(v=o&&o(this))&&v.totalTime&&(this._data.anim=y?v.totalTime(y):v),h&&a&&this.elements.forEach((b,E)=>{g[E].width=b.offsetWidth,w&&w.observe(b)})}),this}kill(){let{obs:e,t}=this._data;e&&e.disconnect(),clearTimeout(t),Qa?.removeEventListener("loadingdone",this._split)}revert(){var e,t;if(this.isSplit){let{orig:i,anim:n}=this._data;this.kill(),i.forEach(v0),this.chars.length=this.words.length=this.lines.length=i.length=this.masks.length=0,this.isSplit=!1,n&&(this._data.animTime=n.totalTime(),n.revert()),(t=(e=this.vars).onRevert)==null||t.call(e,this)}return this}static create(e,t){return new w0(e,t)}static register(e){Ka=Ka||e||window.gsap,Ka&&(ja=Ka.utils.toArray,Fd=Ka.core.context||Fd),!Ud&&window.innerWidth>0&&(Qa=document.fonts,Ud=!0)}};b0.version="3.15.1";Dr=b0});function R0(r,e,t){return Math.max(r,Math.min(e,t))}function FS(r,e,t){return(1-t)*r+t*e}function US(r,e,t,i){return FS(r,e,1-Math.exp(-t*i))}function OS(r,e){return(r%e+e)%e}function kS(r,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,i)},e)}}function A0(r,e){return r===1?VS:r===2?e:1}var E0,BS,zS,HS,P0,VS,cs,GS,C0,el,I0,D0=It(()=>{E0="1.3.30";BS=.05,zS=class{constructor(){De(this,"isRunning",!1);De(this,"value",0);De(this,"from",0);De(this,"to",0);De(this,"currentTime",0);De(this,"lerp");De(this,"duration");De(this,"easing");De(this,"onUpdate")}advance(r){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;let t=R0(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=US(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<BS&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:i,easing:n,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=i,this.easing=n,this.currentTime=0,this.isRunning=!0,s?.(),this.onUpdate=o}};HS=class{constructor(r,e,{autoResize:t=!0,debounce:i=250}={}){De(this,"wrapper");De(this,"content");De(this,"width",0);De(this,"height",0);De(this,"scrollHeight",0);De(this,"scrollWidth",0);De(this,"debouncedResize");De(this,"wrapperResizeObserver");De(this,"contentResizeObserver");De(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});De(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});De(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=kS(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},P0=class{constructor(){De(this,"events",{})}emit(r,...e){let t=this.events[r]||[];for(let i=0,n=t.length;i<n;i++)t[i]?.(...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{this.events[r]=this.events[r]?.filter(t=>e!==t)}}off(r,e){this.events[r]=this.events[r]?.filter(t=>e!==t)}destroy(){this.events={}}},VS=100/6,cs={passive:!1};GS=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){De(this,"element");De(this,"options");De(this,"touchStart",{x:0,y:0});De(this,"lastDelta",{x:0,y:0});De(this,"window",{width:0,height:0});De(this,"emitter",new P0);De(this,"onTouchStart",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});De(this,"onTouchMove",r=>{let{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,i=-(e-this.touchStart.x)*this.options.touchMultiplier,n=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:n},this.emitter.emit("scroll",{deltaX:i,deltaY:n,event:r})});De(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});De(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:i}=r,n=A0(i,this.window.width),s=A0(i,this.window.height);e*=n,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});De(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,cs),this.element.addEventListener("touchstart",this.onTouchStart,cs),this.element.addEventListener("touchmove",this.onTouchMove,cs),this.element.addEventListener("touchend",this.onTouchEnd,cs)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,cs),this.element.removeEventListener("touchstart",this.onTouchStart,cs),this.element.removeEventListener("touchmove",this.onTouchMove,cs),this.element.removeEventListener("touchend",this.onTouchEnd,cs)}},C0=r=>Math.min(1,1.001-2**(-10*r)),el=new WeakMap,I0=class L0{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:n=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:y,overscroll:w=!0,autoRaf:v=!1,anchors:b=!1,autoToggle:E=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:C=M,stopInertiaOnNavigate:A=!1,respectReducedMotion:D=!0}={}){De(this,"_isScrolling",!1);De(this,"_isStopped",!1);De(this,"_isLocked",!1);De(this,"_isManuallyLocked",!1);De(this,"_preventNextNativeScrollEvent",!1);De(this,"_resetVelocityTimeout",null);De(this,"_rafId",null);De(this,"_isDraggingSelection",!1);De(this,"nestedInstances",new Set);De(this,"_nestedSweepFrame",0);De(this,"_adopter",null);De(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));De(this,"isTouching");De(this,"isIos");De(this,"time",0);De(this,"userData",{});De(this,"lastVelocity",0);De(this,"velocity",0);De(this,"direction",0);De(this,"options");De(this,"targetScroll");De(this,"animatedScroll");De(this,"animate",new zS);De(this,"emitter",new P0);De(this,"dimensions");De(this,"virtualScroll");De(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});De(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});De(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});De(this,"onClick",e=>{let t=e.composedPath().filter(n=>n instanceof HTMLAnchorElement&&n.href).map(n=>new URL(n.href)),i=new URL(window.location.href);if(this.options.anchors){let n=t.find(s=>i.host===s.host&&i.pathname===s.pathname&&s.hash);if(n){let s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(n.hash);this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(n=>i.host===n.host&&i.pathname!==n.pathname)){this.internalReset();return}});De(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});De(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:i,event:n}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:i,event:n}),n.ctrlKey||n.lenisStopPropagation)return;let s=n.type.includes("touch"),o=n.type.includes("wheel");if(s&&this.isIos&&(n.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(n)),this._isDraggingSelection)){n.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=n.type==="touchstart"||n.type==="touchmove";let a=t===0&&i===0;if(this.options.syncTouch&&s&&n.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&i===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=n.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=v=>typeof f=="function"&&f?.(v)||v.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&v.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&v.hasAttribute?.("data-lenis-prevent-horizontal")||s&&v.hasAttribute?.("data-lenis-prevent-touch")||o&&v.hasAttribute?.("data-lenis-prevent-wheel"),p=d.find(v=>v instanceof HTMLElement&&(u(v)||this.options.allowNestedScroll&&this.hasNestedScroll(v,{deltaX:t,deltaY:i})));if(p){c&&(o&&this.options.smoothWheel||s&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(v=>v instanceof HTMLElement&&u(v))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(l)return;let _=this.options.syncTouch&&s||this.options.smoothWheel&&o,m=!_&&n.type==="touchmove"&&!n.cancelable;if(this.isStopped||this.isLocked&&!m){n.cancelable&&n.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),n.lenisStopPropagation=!0;return}let g=i;this.options.gestureOrientation==="both"?g=Math.abs(i)>Math.abs(t)?i:t:this.options.gestureOrientation==="horizontal"&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:i)>0||this.animatedScroll===this.limit&&(this._adopter?g:i)<0))&&(n.lenisStopPropagation=!0),n.cancelable&&n.preventDefault();let y=s&&this.options.syncTouch,w=s&&n.type==="touchend";w&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...y?{lerp:w?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});De(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});De(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=E0,window.lenis||(window.lenis={}),window.lenis.version=E0,f==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=C0:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:n,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:y,overscroll:w,autoRaf:v,anchors:b,autoToggle:E,allowNestedScroll:x,naiveDimensions:C,stopInertiaOnNavigate:A,respectReducedMotion:D},this.dimensions=new HS(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new GS(i,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),el.set(this.rootElement,this)}static get(e){return el.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),el.get(this.rootElement)===this&&el.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let n=t.getRangeAt(0).getClientRects();if(n.length===0)return!1;let s=n[0],o=n[n.length-1],a=40,l=Math.hypot(i.clientX-s.left,i.clientY-s.top)<=a,c=Math.hypot(i.clientX-o.right,i.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:n=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(s?i=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=e,p=t;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let _=null;if(typeof u=="string"?(_=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),_||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(_=u),_){if(this.options.wrapper!==window){let b=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?b.left:b.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),y=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),w=getComputedStyle(this.rootElement),v=this.isHorizontal?Number.parseFloat(w.scrollPaddingLeft):Number.parseFloat(w.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(y)?0:y)-(Number.isNaN(v)?0:v)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;let _=u-this.animatedScroll;_>this.limit/2?u-=this.limit:_<-this.limit/2&&(u+=this.limit)}}else u=R0(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},i){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=C0:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{n&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),s&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(el.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),n=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,o=n&&!s?"horizontal":"vertical",a=window.lenis?.horizontal,l=new L0({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let n=Date.now();e._lenis||(e._lenis={});let s=e._lenis,o,a,l,c,h,d,f,u,p,_;if(n-(s.time??0)>2e3){s.time=Date.now();let x=window.getComputedStyle(e);if(s.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),d=["auto"].includes(x.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,u=e.scrollHeight,p=e.clientWidth,_=e.clientHeight,l=f>p,c=u>_,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=f,s.scrollHeight=u,s.clientWidth=p,s.clientHeight=_,s.hasOverscrollBehaviorX=h,s.hasOverscrollBehaviorY=d}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,f=s.scrollWidth,u=s.scrollHeight,p=s.clientWidth,_=s.clientHeight,h=s.hasOverscrollBehaviorX,d=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",g,y,w,v,b,E;if(m==="horizontal")g=Math.round(e.scrollLeft),y=f-p,w=t,v=o,b=l,E=h;else if(m==="vertical")g=Math.round(e.scrollTop),y=u-_,w=i,v=a,b=c,E=d;else return!1;return!E&&(g>=y||g<=0)?!0:(w>0?g<y:g>0)&&v&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?OS(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});function N0(){Qt||(Di=new I0({lerp:.085,smoothWheel:!0,wheelMultiplier:.95,touchMultiplier:1.4}),window.__cfDrive=Di,Di.on("scroll",Qe.update),_t.ticker.add(r=>Di.raf(r*1e3)),_t.ticker.lagSmoothing(0))}function F0(){document.querySelectorAll('a[href^="#"]').forEach(r=>r.addEventListener("click",e=>{let t=r.getAttribute("href");if(t.length<2)return;let i=document.querySelector(t);i&&(e.preventDefault(),XS(),Di?Di.scrollTo(i,{duration:1.8,easing:n=>1-Math.pow(1-n,4)}):i.scrollIntoView())}))}function XS(){lr&&(lr.classList.remove("is-open"),lr.setAttribute("aria-hidden","true"),Io&&Io.setAttribute("aria-expanded","false"),Di&&Di.start())}function U0(){let r=document.getElementById("nav");Io=document.querySelector(".nav__burger"),lr=document.getElementById("menu"),Io&&lr&&Io.addEventListener("click",()=>{let t=!lr.classList.contains("is-open");lr.classList.toggle("is-open",t),lr.setAttribute("aria-hidden",String(!t)),Io.setAttribute("aria-expanded",String(t)),t?Di&&Di.stop():Di&&Di.start()});let e=0;Qe.create({start:0,end:"max",onUpdate:t=>{let i=t.scroll();r.classList.toggle("is-scrolled",i>40),(!lr||!lr.classList.contains("is-open"))&&r.classList.toggle("is-hidden",i>300&&i>e),e=i}})}function O0(){if(!WS||Qt)return;let r=document.querySelector(".cursor");if(!r)return;let e=r.querySelector(".cursor__dot"),t=r.querySelector(".cursor__ring"),i=_t.quickTo(e,"x",{duration:.08}),n=_t.quickTo(e,"y",{duration:.08}),s=_t.quickTo(t,"x",{duration:.5,ease:"power3"}),o=_t.quickTo(t,"y",{duration:.5,ease:"power3"});window.addEventListener("pointermove",a=>{r.classList.add("is-on"),i(a.clientX),n(a.clientY),s(a.clientX),o(a.clientY)},{passive:!0}),document.querySelectorAll("[data-clip], .room__img").forEach(a=>{a.addEventListener("pointerenter",()=>r.classList.add("is-hover")),a.addEventListener("pointerleave",()=>r.classList.remove("is-hover"))}),document.querySelectorAll("a, button").forEach(a=>{a.addEventListener("pointerenter",()=>r.classList.add("is-link")),a.addEventListener("pointerleave",()=>r.classList.remove("is-link"))}),document.querySelectorAll("[data-magnetic]").forEach(a=>{let l=_t.quickTo(a,"x",{duration:.6,ease:"elastic.out(1,0.4)"}),c=_t.quickTo(a,"y",{duration:.6,ease:"elastic.out(1,0.4)"});a.addEventListener("pointermove",h=>{let d=a.getBoundingClientRect();l((h.clientX-d.left-d.width/2)*.3),c((h.clientY-d.top-d.height/2)*.4)}),a.addEventListener("pointerleave",()=>{l(0),c(0)})})}function B0(r=document){Qt||(r.querySelectorAll("[data-split]:not(.hero__brand)").forEach(e=>{Dr.create(e,{type:"lines",mask:"lines",linesClass:"split-line",autoSplit:!0,onSplit:t=>_t.from(t.lines,{yPercent:110,duration:1.3,ease:"expo.out",stagger:.09,scrollTrigger:{trigger:e,start:"top 85%",once:!0}})})}),r.querySelectorAll(".reveal").forEach(e=>{_t.to(e,{opacity:1,y:0,duration:1.2,ease:"expo.out",scrollTrigger:{trigger:e,start:"top 88%"}})}))}var Qt,WS,tl,Di,Io,lr,Bd=It(()=>{Mg();p0();T0();D0();_t.registerPlugin(Qe,Dr);Qt=window.matchMedia("(prefers-reduced-motion: reduce)").matches,WS=window.matchMedia("(pointer: fine)").matches,tl=window.matchMedia("(max-width: 760px)").matches;Qt&&document.documentElement.classList.add("rm");Di=null});function z0(r){if(!r?.isMeshStandardMaterial||r.transparent||r.flatShading||r.transmission>0||r.wireframe||r.userData.fineSurface||Object.hasOwn(r,"onBeforeCompile")||Object.hasOwn(r,"customProgramCacheKey"))return;r.userData.fineSurface=!0;let e=r.metalness>.57?"satin":"timber",t=!1;r.customProgramCacheKey=()=>e+"4.0",r.onBeforeCompile=i=>{i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSurfacePoint;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSurfacePoint=`+(t?"vec3(uv*1.35,.17)":"position")+";");let n=e==="satin"?`float polish=.43*field+.36*detail+.21*band*sin(2.6*(pMat.y+pMat.z)+field);
   roughnessFactor=clamp(roughnessFactor+.038*polish,.035,1.);
   diffuseColor.rgb*=1.+.037*polish;`:"diffuseColor.rgb*=1.+pulp*0.087;roughnessFactor=clamp(roughnessFactor+.048*pulp,.035,1.);";i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
`+YS).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
{`+ZS+n+`}
`)}}function JS(r){return r.traverse(e=>{!e.isMesh||e.isSkinnedMesh||(Array.isArray(e.material)?e.material.forEach(z0):z0(e.material))}),r}function k0(r){let e=r.onBeforeRender;return r.onBeforeRender=function(...t){r.onBeforeRender=e,JS(r),e.apply(this,t)},r}var YS,ZS,H0=It(()=>{YS=`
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
}`,ZS=`
vec3 pMat=vSurfacePoint * 4.0;
float footprint=length(fwidth(pMat));
float band=1.-smoothstep(.29,.91,footprint);
float soft=1.-smoothstep(.71,2.1,footprint);
float field=grain(pMat*.32)*soft;
float detail=grain(pMat)*band;
float ring=pMat.y+pMat.z*.47+grain(pMat*vec3(.039,.24,.21))*soft*.92;float pulp=.44*band*sin(2.1*ring+.15*field)+.36*field+.2*detail;
`});function $S(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function KS(r){return ArrayBuffer.isView(r)&&!(r instanceof DataView)}function xl(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function j_(){let r=xl("canvas");return r.style.display="block",r}function vl(...r){let e="THREE."+r.shift();jo?jo("log",e,...r):console.log(e,...r)}function ex(r){let e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function We(...r){r=ex(r);let e="THREE."+r.shift();if(jo)jo("warn",e,...r);else{let t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Ze(...r){r=ex(r);let e="THREE."+r.shift();if(jo)jo("error",e,...r);else{let t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function fl(...r){let e=r.join(" ");e in V0||(V0[e]=!0,We(...r))}function tx(r,e,t){return new Promise(function(i,n){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function oo(){let r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Xi[r&255]+Xi[r>>8&255]+Xi[r>>16&255]+Xi[r>>24&255]+"-"+Xi[e&255]+Xi[e>>8&255]+"-"+Xi[e>>16&15|64]+Xi[e>>24&255]+"-"+Xi[t&63|128]+Xi[t>>8&255]+"-"+Xi[t>>16&255]+Xi[t>>24&255]+Xi[i&255]+Xi[i>>8&255]+Xi[i>>16&255]+Xi[i>>24&255]).toLowerCase()}function ft(r,e,t){return Math.max(e,Math.min(t,r))}function QS(r,e){return(r%e+e)%e}function kd(r,e,t){return(1-t)*r+t*e}function nx(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function of(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rx(r,e){if(e.constructor===Float32Array)return r;let t=of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function sx(r,e){if(e.constructor===Float32Array)return r;let t=of(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}function jS(){let r={enabled:!0,workingColorSpace:gl,spaces:{},convert:function(n,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(n.r=kr(n.r),n.g=kr(n.g),n.b=kr(n.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(n.applyMatrix3(this.spaces[s].toXYZ),n.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(n.r=$o(n.r),n.g=$o(n.g),n.b=$o(n.b))),n},workingToColorSpace:function(n,s){return this.convert(n,this.workingColorSpace,s)},colorSpaceToWorking:function(n,s){return this.convert(n,s,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Zr?_l:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,s=this.workingColorSpace){return n.fromArray(this.spaces[s].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,s,o){return n.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[gl]:{primaries:e,whitePoint:i,transfer:_l,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yi},outputColorSpaceConfig:{drawingBufferColorSpace:Yi}},[Yi]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:W0,fromXYZ:X0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yi}}}),r}function kr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function $o(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}function Gd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?Gh.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(We("Texture: Unable to serialize Texture."),{})}function qd(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}function ep(r,e,t,i,n){for(let s=0,o=r.length-3;s<=o;s+=3){Ys.fromArray(r,s);let a=n.x*Math.abs(Ys.x)+n.y*Math.abs(Ys.y)+n.z*Math.abs(Ys.z),l=e.dot(Ys),c=t.dot(Ys),h=i.dot(Ys);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function e_(r){return r.buffer._uuid===void 0&&(r.buffer._uuid=oo()),r.byteOffset===0&&r.byteLength===r.buffer.byteLength?r.buffer._uuid:r.buffer._uuid+":"+r.byteOffset+":"+r.byteLength}function ph(r,e,t,i,n,s){Xo.subVectors(r,t).addScalar(.5).multiply(i),n!==void 0?(al.x=s*Xo.x-n*Xo.y,al.y=n*Xo.x+s*Xo.y):al.copy(Xo),r.copy(e),r.x+=al.x,r.y+=al.y,r.applyMatrix4(ax)}function mM(r,e,t,i,n,s,o,a){let l;if(e.side===Ni?l=i.intersectTriangle(o,s,n,!0,a):l=i.intersectTriangle(n,s,o,e.side===gr,a),l===null)return null;Mh.copy(a),Mh.applyMatrix4(r.matrixWorld);let c=t.ray.origin.distanceTo(Mh);return c<t.near||c>t.far?null:{distance:c,point:Mh.clone(),object:r}}function bh(r,e,t,i,n,s,o,a,l,c){r.getVertexPosition(a,xh),r.getVertexPosition(l,vh),r.getVertexPosition(c,yh);let h=mM(r,e,t,i,xh,vh,yh,s_);if(h){let d=new U;zr.getBarycoord(s_,xh,vh,yh,d),n&&(h.uv=zr.getInterpolatedAttribute(n,a,l,c,d,new Pe)),s&&(h.uv1=zr.getInterpolatedAttribute(s,a,l,c,d,new Pe)),o&&(h.normal=zr.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};zr.getNormal(xh,vh,yh,f.normal),h.face=f,h.barycoord=d}return h}function Ah(r,e,t,i,n,s,o){let a=r.geometry.attributes.position;if(Zh.fromBufferAttribute(a,n),Jh.fromBufferAttribute(a,s),t.distanceSqToSegment(Zh,Jh,ap,h_)>i)return;ap.applyMatrix4(r.matrixWorld);let c=e.ray.origin.distanceTo(ap);if(!(c<e.near||c>e.far))return{distance:c,point:h_.clone().applyMatrix4(r.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:r}}function Bp(){let r=0,e=0,t=0,i=0;function n(s,o,a,l){r=s,e=a,t=-3*s+3*o-2*a-l,i=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){n(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,d){let f=(o-s)/c-(a-s)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,n(o,a,f,u)},calc:function(s){let o=s*s,a=o*s;return r+e*s+t*o+i*a}}}function d_(r,e,t,i,n){let s=(i-e)*.5,o=(n-t)*.5,a=r*r,l=r*a;return(2*t-2*i+s+o)*l+(-3*t+3*i-2*s-o)*a+s*r+t}function xM(r,e){let t=1-r;return t*t*e}function vM(r,e){return 2*(1-r)*r*e}function yM(r,e){return r*r*e}function dl(r,e,t,i){return xM(r,e)+vM(r,t)+yM(r,i)}function SM(r,e){let t=1-r;return t*t*t*e}function MM(r,e){let t=1-r;return 3*t*t*r*e}function bM(r,e){return 3*(1-r)*r*r*e}function wM(r,e){return r*r*r*e}function pl(r,e,t,i,n){return SM(r,e)+MM(r,t)+bM(r,i)+wM(r,n)}function ao(r){let e={};for(let t in r){e[t]={};for(let i in r[t]){let n=r[t][i];if(p_(n))n.isRenderTargetTexture?(We("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(p_(n[0])){let s=[];for(let o=0,a=n.length;o<a;o++)s[o]=n[o].clone();e[t][i]=s}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Zi(r){let e={};for(let t=0;t<r.length;t++){let i=ao(r[t]);for(let n in i)e[n]=i[n]}return e}function p_(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function EM(r){let e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function zp(r){let e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}function Yo(r,e){return!r||r.constructor===e?r:typeof e.BYTES_PER_ELEMENT=="number"?new e(r):Array.prototype.slice.call(r)}function Ch(r){return r!==void 0&&r.inTangents!==void 0&&r.outTangents!==void 0}function lx(r,e,t,i,n){let s=1-r;return s*s*s*e+3*s*s*r*t+3*s*r*r*i+r*r*r*n}function RM(r,e,t,i,n){let s=1-r;return 3*s*s*(t-e)+6*s*r*(i-t)+3*r*r*(n-i)}function PM(r,e,t,i,n){let s=(r-e)/(n-e);for(let o=0;o<8;o++){let a=lx(s,e,t,i,n)-r;if(Math.abs(a)<1e-10)break;let l=RM(s,e,t,i,n);if(Math.abs(l)<1e-10)break;s=Math.max(0,Math.min(1,s-a/l))}return s}function m_(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]+=e}function g_(r,e){for(let t=0,i=r.length;t!==i;t+=2)r[t]*=e}function IM(){this._document.hidden===!1&&this.reset()}function Vp(r,e,t,i){let n=kM(i);switch(t){case Ip:return r*e;case wu:return r*e/n.components*n.byteLength;case Tu:return r*e/n.components*n.byteLength;case ys:return r*e*2/n.components*n.byteLength;case Eu:return r*e*2/n.components*n.byteLength;case Lp:return r*e*3/n.components*n.byteLength;case tr:return r*e*4/n.components*n.byteLength;case Au:return r*e*4/n.components*n.byteLength;case jl:case ec:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case tc:case ic:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Ru:case Iu:return Math.max(r,16)*Math.max(e,8)/4;case Cu:case Pu:return Math.max(r,8)*Math.max(e,8)/2;case Lu:case Du:case Fu:case Uu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Nu:case nc:case Ou:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Bu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case ku:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Hu:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Gu:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Wu:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Xu:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case qu:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case $u:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Qu:case ju:case ef:return Math.ceil(r/4)*Math.ceil(e/4)*16;case tf:case nf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case rc:case rf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function kM(r){switch(r){case gn:case Ap:return{byteLength:1,components:1};case ua:case Cp:case xi:return{byteLength:2,components:1};case Mu:case bu:return{byteLength:2,components:4};case er:case Su:case Hn:return{byteLength:4,components:1};case Rp:case Pp:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}var S_,yp,M_,eo,b_,la,gr,Ni,kn,Xr,ca,to,Sp,Mp,w_,io,T_,E_,A_,C_,R_,P_,I_,L_,bp,wp,D_,N_,F_,U_,O_,B_,z_,k_,H_,Dh,Nh,Fh,Ko,Uh,Oh,Bh,zh,Tp,V_,G_,_r,ql,Yl,Zl,no,Jl,$l,Kl,Ep,ro,ha,xu,vu,$s,hr,kh,Ei,W_,Ql,an,yu,qr,gn,Ap,Cp,ua,Su,er,Hn,xi,Mu,bu,so,Rp,Pp,Ip,Lp,tr,Hr,Yr,wu,Tu,ys,Eu,Au,jl,ec,tc,ic,Cu,Ru,Pu,Iu,Lu,Du,Nu,Fu,Uu,nc,Ou,Bu,zu,ku,Hu,Vu,Gu,Wu,Xu,qu,Yu,Zu,Ju,$u,Ku,Qu,ju,ef,tf,nf,rc,rf,ml,Hh,Ih,fp,dp,pp,mp,X_,sf,q_,Zr,Yi,gl,_l,wt,Lh,Y_,Z_,J_,$_,Dp,K_,Q_,Np,Fp,Up,Op,On,Qo,V0,jo,ix,ur,Xi,zd,Vh,Gp,Pe,Bn,Wp,U,Hd,G0,Xp,Ke,Vd,W0,X0,ht,Lo,Gh,eM,ea,tM,Wd,ln,qp,Ot,Wh,li,yl,Xh,_u,pt,Do,Jn,iM,nM,hs,sh,Tn,q0,Y0,Vr,Sl,rM,Z0,No,Nr,oh,il,sM,oM,J0,$0,K0,Q0,aM,Fo,Xd,Ai,Qn,lM,ta,ox,us,ah,Ie,qi,Ml,bl,$n,Fr,Yd,Ur,Uo,Oo,j0,Zd,Jd,$d,Kd,Qd,jd,zr,fr,Or,Kn,lh,Bo,zo,ko,fs,ds,qs,nl,ch,hh,Ys,di,uh,cM,mn,wl,Tl,Ut,hM,rl,tp,Gr,uM,Un,ip,Ho,En,sl,wi,Ci,qh,on,El,np,fM,dM,An,pM,dr,ia,Vo,ol,Go,Wo,Xo,al,ax,fh,ll,dh,t_,rp,i_,Al,Br,sp,mh,gh,Cl,ms,n_,Zs,_h,r_,xh,vh,yh,op,Sh,s_,Mh,kt,Rl,Pl,qo,o_,wh,a_,gM,cl,hl,Ks,Js,_M,Th,gs,l_,Yh,na,Zh,Jh,c_,ul,Eh,ap,h_,Il,Ll,Dl,Wr,Nl,Fl,pr,$h,Ul,zn,Ol,Kh,u_,f_,lp,cp,hp,mr,Qh,jh,eu,tu,iu,Bl,nu,TM,jn,zl,ra,Vn,AM,CM,ri,sa,_i,ru,su,_s,ou,au,lu,cu,Cn,xs,hu,uu,fu,kl,vs,du,pu,cx,mu,oa,Hl,up,__,x_,Vl,Rh,Ph,cr,Gl,ps,v_,y_,Ti,gp,Qs,js,_p,Wl,Zo,Jo,aa,gu,Xl,kp,LM,Hp,DM,NM,FM,UM,OM,BM,zM,xp,Gt,MA,Yp,vp,Zp=It(()=>{S_=0,yp=1,M_=2,eo=1,b_=2,la=3,gr=0,Ni=1,kn=2,Xr=0,ca=1,to=2,Sp=3,Mp=4,w_=5,io=100,T_=101,E_=102,A_=103,C_=104,R_=200,P_=201,I_=202,L_=203,bp=204,wp=205,D_=206,N_=207,F_=208,U_=209,O_=210,B_=211,z_=212,k_=213,H_=214,Dh=0,Nh=1,Fh=2,Ko=3,Uh=4,Oh=5,Bh=6,zh=7,Tp=0,V_=1,G_=2,_r=0,ql=1,Yl=2,Zl=3,no=4,Jl=5,$l=6,Kl=7,Ep=300,ro=301,ha=302,xu=303,vu=304,$s=1e3,hr=1001,kh=1002,Ei=1003,W_=1004,Ql=1005,an=1006,yu=1007,qr=1008,gn=1009,Ap=1010,Cp=1011,ua=1012,Su=1013,er=1014,Hn=1015,xi=1016,Mu=1017,bu=1018,so=1020,Rp=35902,Pp=35899,Ip=1021,Lp=1022,tr=1023,Hr=1026,Yr=1027,wu=1028,Tu=1029,ys=1030,Eu=1031,Au=1033,jl=33776,ec=33777,tc=33778,ic=33779,Cu=35840,Ru=35841,Pu=35842,Iu=35843,Lu=36196,Du=37492,Nu=37496,Fu=37488,Uu=37489,nc=37490,Ou=37491,Bu=37808,zu=37809,ku=37810,Hu=37811,Vu=37812,Gu=37813,Wu=37814,Xu=37815,qu=37816,Yu=37817,Zu=37818,Ju=37819,$u=37820,Ku=37821,Qu=36492,ju=36494,ef=36495,tf=36283,nf=36284,rc=36285,rf=36286,ml=2300,Hh=2301,Ih=2302,fp=2303,dp=2400,pp=2401,mp=2402,X_=3200,sf=0,q_=1,Zr="",Yi="srgb",gl="srgb-linear",_l="linear",wt="srgb",Lh=7680,Y_=519,Z_=512,J_=513,$_=514,Dp=515,K_=516,Q_=517,Np=518,Fp=519,Up=35044,Op="300 es",On=2e3,Qo=2001;V0={},jo=null;ix={[Dh]:Dh,[Fh]:Bh,[Uh]:Uh,[Ko]:Oh,[Nh]:Nh,[Bh]:Fh,[zh]:zh,[Oh]:Ko},ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let n=i[e];if(n!==void 0){let s=n.indexOf(t);s!==-1&&n.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let n=i.slice(0);for(let s=0,o=n.length;s<o;s++)n[s].call(this,e);e.target=null}}},Xi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zd=Math.PI/180,Vh=180/Math.PI;Gp=class Gp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),n=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*n+e.x,this.y=s*n+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gp.prototype.isVector2=!0;Pe=Gp,Bn=class{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,s,o,a){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=s[o+0],u=s[o+1],p=s[o+2],_=s[o+3];if(d!==_||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*_;m<0&&(f=-f,u=-u,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),w=Math.sin(y);g=Math.sin(g*y)/w,a=Math.sin(a*y)/w,l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+u*a,h=h*g+p*a,d=d*g+_*a;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,n,s,o){let a=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=s[o],f=s[o+1],u=s[o+2],p=s[o+3];return e[t]=a*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-a*u,e[t+2]=c*p+h*u+a*f-l*d,e[t+3]=h*p-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,n=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(n/2),d=a(s/2),f=l(i/2),u=l(n/2),p=l(s/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:We("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],n=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=i+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(s-c)*u,this._z=(o-n)*u}else if(i>a&&i>d){let u=2*Math.sqrt(1+i-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(n+o)/u,this._z=(s+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-i-d);this._w=(s-c)/u,this._x=(n+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-i-a);this._w=(o-n)/u,this._x=(s+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+o*a+n*c-s*l,this._y=n*h+o*l+s*a-i*c,this._z=s*h+o*c+i*l-n*a,this._w=o*h-i*a-n*l-s*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,s=e._z,o=e._w,a=this.dot(e);a<0&&(i=-i,n=-n,s=-s,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+s*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Wp=class Wp{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(G0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(G0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*n,this.y=s[1]*t+s[4]*i+s[7]*n,this.z=s[2]*t+s[5]*i+s[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*n+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*n+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*n+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*n+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,n=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*n-a*i),h=2*(a*t-s*n),d=2*(s*i-o*t);return this.x=t+l*c+o*d-a*h,this.y=i+l*h+a*c-s*d,this.z=n+l*d+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,n=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n,this.y=s[1]*t+s[5]*i+s[9]*n,this.z=s[2]*t+s[6]*i+s[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,n=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=n*l-s*a,this.y=s*o-i*l,this.z=i*a-n*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hd.copy(this).projectOnVector(e),this.sub(Hd)}reflect(e){return this.sub(Hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Wp.prototype.isVector3=!0;U=Wp,Hd=new U,G0=new Bn,Xp=class Xp{constructor(e,t,i,n,s,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c)}set(e,t,i,n,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=n,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],u=i[5],p=i[8],_=n[0],m=n[3],g=n[6],y=n[1],w=n[4],v=n[7],b=n[2],E=n[5],x=n[8];return s[0]=o*_+a*y+l*b,s[3]=o*m+a*w+l*E,s[6]=o*g+a*v+l*x,s[1]=c*_+h*y+d*b,s[4]=c*m+h*w+d*E,s[7]=c*g+h*v+d*x,s[2]=f*_+u*y+p*b,s[5]=f*m+u*w+p*E,s[8]=f*g+u*v+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-i*s*h+i*a*l+n*s*c-n*o*l}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*s,u=c*s-o*l,p=t*d+i*f+n*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(n*c-h*i)*_,e[2]=(a*i-n*o)*_,e[3]=f*_,e[4]=(h*t-n*l)*_,e[5]=(n*s-a*t)*_,e[6]=u*_,e[7]=(i*l-c*t)*_,e[8]=(o*t-i*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-n*c,n*l,-n*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return fl("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vd.makeScale(e,t)),this}rotate(e){return fl("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vd.makeRotation(-e)),this}translate(e,t){return fl("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Xp.prototype.isMatrix3=!0;Ke=Xp,Vd=new Ke,W0=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),X0=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ht=jS();Gh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Lo===void 0&&(Lo=xl("canvas")),Lo.width=e.width,Lo.height=e.height;let n=Lo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=Lo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=xl("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let n=i.getImageData(0,0,e.width,e.height),s=n.data;for(let o=0;o<s.length;o++)s[o]=kr(s[o]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(kr(t[i]/255)*255):t[i]=kr(t[i]);return{data:t,width:e.width,height:e.height}}else return We("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},eM=0,ea=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=oo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let s;if(Array.isArray(n)){s=[];for(let o=0,a=n.length;o<a;o++)n[o].isDataTexture?s.push(Gd(n[o].image)):s.push(Gd(n[o]))}else s=Gd(n);i.url=s}return t||(e.images[this.uuid]=i),i}};tM=0,Wd=new U,ln=class r extends ur{constructor(e=r.DEFAULT_IMAGE,t=r.DEFAULT_MAPPING,i=hr,n=hr,s=an,o=qr,a=tr,l=gn,c=r.DEFAULT_ANISOTROPY,h=Zr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=oo(),this.name="",this.source=new ea(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wd).x}get height(){return this.source.getSize(Wd).y}get depth(){return this.source.getSize(Wd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){We(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){We(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ep)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $s:e.x=e.x-Math.floor(e.x);break;case hr:e.x=e.x<0?0:1;break;case kh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $s:e.y=e.y-Math.floor(e.y);break;case hr:e.y=e.y<0?0:1;break;case kh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ln.DEFAULT_IMAGE=null;ln.DEFAULT_MAPPING=Ep;ln.DEFAULT_ANISOTROPY=1;qp=class qp{constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,n=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*n+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*n+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*n+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*n+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,s,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,v=(u+1)/2,b=(g+1)/2,E=(h+f)/4,x=(d+_)/4,M=(p+m)/4;return w>v&&w>b?w<.01?(i=0,n=.707106781,s=.707106781):(i=Math.sqrt(w),n=E/i,s=x/i):v>b?v<.01?(i=.707106781,n=0,s=.707106781):(n=Math.sqrt(v),i=E/n,s=M/n):b<.01?(i=.707106781,n=.707106781,s=0):(s=Math.sqrt(b),i=x/s,n=M/s),this.set(i,n,s,t),this}let y=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-p)/y,this.y=(d-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+u+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};qp.prototype.isVector4=!0;Ot=qp,Wh=class extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ot(0,0,e,t),this.scissorTest=!1,this.viewport=new Ot(0,0,e,t),this.textures=[];let n=i.count;for(let s=0;s<n;s++)this.textures[s]=new ln({width:e,height:t,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:an,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,s=this.textures.length;n<s;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ea(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Wh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},yl=class extends ln{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Xh=class extends ln{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=Ei,this.minFilter=Ei,this.wrapR=hr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},_u=class _u{constructor(e,t,i,n,s,o,a,l,c,h,d,f,u,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,s,o,a,l,c,h,d,f,u,p,_,m)}set(e,t,i,n,s,o,a,l,c,h,d,f,u,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=d,g[14]=f,g[3]=u,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _u().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,n=1/Do.setFromMatrixColumn(e,0).length(),s=1/Do.setFromMatrixColumn(e,1).length(),o=1/Do.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,n=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){let f=o*h,u=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,p=c*h,_=c*d;t[0]=f+_*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,p=c*h,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,p=a*h,_=a*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=_-f*d,t[8]=p*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,u=o*c,p=a*l,_=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+_,t[5]=o*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iM,e,nM)}lookAt(e,t,i){let n=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),hs.crossVectors(i,Tn),hs.lengthSq()===0&&(Math.abs(i.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),hs.crossVectors(i,Tn)),hs.normalize(),sh.crossVectors(Tn,hs),n[0]=hs.x,n[4]=sh.x,n[8]=Tn.x,n[1]=hs.y,n[5]=sh.y,n[9]=Tn.y,n[2]=hs.z,n[6]=sh.z,n[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,n=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],u=i[13],p=i[2],_=i[6],m=i[10],g=i[14],y=i[3],w=i[7],v=i[11],b=i[15],E=n[0],x=n[4],M=n[8],C=n[12],A=n[1],D=n[5],I=n[9],O=n[13],L=n[2],k=n[6],V=n[10],B=n[14],Q=n[3],q=n[7],R=n[11],$=n[15];return s[0]=o*E+a*A+l*L+c*Q,s[4]=o*x+a*D+l*k+c*q,s[8]=o*M+a*I+l*V+c*R,s[12]=o*C+a*O+l*B+c*$,s[1]=h*E+d*A+f*L+u*Q,s[5]=h*x+d*D+f*k+u*q,s[9]=h*M+d*I+f*V+u*R,s[13]=h*C+d*O+f*B+u*$,s[2]=p*E+_*A+m*L+g*Q,s[6]=p*x+_*D+m*k+g*q,s[10]=p*M+_*I+m*V+g*R,s[14]=p*C+_*O+m*B+g*$,s[3]=y*E+w*A+v*L+b*Q,s[7]=y*x+w*D+v*k+b*q,s[11]=y*M+w*I+v*V+b*R,s[15]=y*C+w*O+v*B+b*$,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],_=e[7],m=e[11],g=e[15],y=l*u-c*f,w=a*u-c*d,v=a*f-l*d,b=o*u-c*h,E=o*f-l*h,x=o*d-a*h;return t*(_*y-m*w+g*v)-i*(p*y-m*b+g*E)+n*(p*w-_*b+g*x)-s*(p*v-_*E+m*x)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],n=e[8],s=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-i*(s*h-a*l)+n*(s*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],n=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],_=e[13],m=e[14],g=e[15],y=t*a-i*o,w=t*l-n*o,v=t*c-s*o,b=i*l-n*a,E=i*c-s*a,x=n*c-s*l,M=h*_-d*p,C=h*m-f*p,A=h*g-u*p,D=d*m-f*_,I=d*g-u*_,O=f*g-u*m,L=y*O-w*I+v*D+b*A-E*C+x*M;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/L;return e[0]=(a*O-l*I+c*D)*k,e[1]=(n*I-i*O-s*D)*k,e[2]=(_*x-m*E+g*b)*k,e[3]=(f*E-d*x-u*b)*k,e[4]=(l*A-o*O-c*C)*k,e[5]=(t*O-n*A+s*C)*k,e[6]=(m*v-p*x-g*w)*k,e[7]=(h*x-f*v+u*w)*k,e[8]=(o*I-a*A+c*M)*k,e[9]=(i*A-t*I-s*M)*k,e[10]=(p*E-_*v+g*y)*k,e[11]=(d*v-h*E-u*y)*k,e[12]=(a*C-o*D-l*M)*k,e[13]=(t*D-i*C+n*M)*k,e[14]=(_*w-p*b-m*y)*k,e[15]=(h*b-d*w+f*y)*k,this}scale(e){let t=this.elements,i=e.x,n=e.y,s=e.z;return t[0]*=i,t[4]*=n,t[8]*=s,t[1]*=i,t[5]*=n,t[9]*=s,t[2]*=i,t[6]*=n,t[10]*=s,t[3]*=i,t[7]*=n,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),n=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+i,c*a-n*l,c*l+n*a,0,c*a+n*l,h*a+i,h*l-n*o,0,c*l-n*a,h*l+n*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,s,o){return this.set(1,i,s,0,e,1,o,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){let n=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,d=a+a,f=s*c,u=s*h,p=s*d,_=o*h,m=o*d,g=a*d,y=l*c,w=l*h,v=l*d,b=i.x,E=i.y,x=i.z;return n[0]=(1-(_+g))*b,n[1]=(u+v)*b,n[2]=(p-w)*b,n[3]=0,n[4]=(u-v)*E,n[5]=(1-(f+g))*E,n[6]=(m+y)*E,n[7]=0,n[8]=(p+w)*x,n[9]=(m-y)*x,n[10]=(1-(f+_))*x,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){let n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let o=Do.set(n[0],n[1],n[2]).length(),a=Do.set(n[4],n[5],n[6]).length(),l=Do.set(n[8],n[9],n[10]).length();s<0&&(o=-o),Jn.copy(this);let c=1/o,h=1/a,d=1/l;return Jn.elements[0]*=c,Jn.elements[1]*=c,Jn.elements[2]*=c,Jn.elements[4]*=h,Jn.elements[5]*=h,Jn.elements[6]*=h,Jn.elements[8]*=d,Jn.elements[9]*=d,Jn.elements[10]*=d,t.setFromRotationMatrix(Jn),i.x=o,i.y=a,i.z=l,this}makePerspective(e,t,i,n,s,o,a=On,l=!1){let c=this.elements,h=2*s/(t-e),d=2*s/(i-n),f=(t+e)/(t-e),u=(i+n)/(i-n),p,_;if(l)p=s/(o-s),_=o*s/(o-s);else if(a===On)p=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===Qo)p=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,s,o,a=On,l=!1){let c=this.elements,h=2/(t-e),d=2/(i-n),f=-(t+e)/(t-e),u=-(i+n)/(i-n),p,_;if(l)p=1/(o-s),_=o/(o-s);else if(a===On)p=-2/(o-s),_=-(o+s)/(o-s);else if(a===Qo)p=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};_u.prototype.isMatrix4=!0;pt=_u,Do=new U,Jn=new pt,iM=new U(0,0,0),nM=new U(1,1,1),hs=new U,sh=new U,Tn=new U,q0=new pt,Y0=new Bn,Vr=class r{constructor(e=0,t=0,i=0,n=r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let n=e.elements,s=n[0],o=n[4],a=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],u=n[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:We("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(q0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Y0.setFromEuler(this),this.setFromQuaternion(Y0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vr.DEFAULT_ORDER="XYZ";Sl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rM=0,Z0=new U,No=new Bn,Nr=new pt,oh=new U,il=new U,sM=new U,oM=new Bn,J0=new U(1,0,0),$0=new U(0,1,0),K0=new U(0,0,1),Q0={type:"added"},aM={type:"removed"},Fo={type:"childadded",child:null},Xd={type:"childremoved",child:null},Ai=class r extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rM++}),this.uuid=oo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=r.DEFAULT_UP.clone();let e=new U,t=new Vr,i=new Bn,n=new U(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new pt},normalMatrix:{value:new Ke}}),this.matrix=new pt,this.matrixWorld=new pt,this.matrixAutoUpdate=r.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=r.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.multiply(No),this}rotateOnWorldAxis(e,t){return No.setFromAxisAngle(e,t),this.quaternion.premultiply(No),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis($0,e)}rotateZ(e){return this.rotateOnAxis(K0,e)}translateOnAxis(e,t){return Z0.copy(e).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis($0,e)}translateZ(e){return this.translateOnAxis(K0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?oh.copy(e):oh.set(e,t,i);let n=this.parent;this.updateWorldMatrix(!0,!1),il.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nr.lookAt(il,oh,this.up):Nr.lookAt(oh,il,this.up),this.quaternion.setFromRotationMatrix(Nr),n&&(Nr.extractRotation(n.matrixWorld),No.setFromRotationMatrix(Nr),this.quaternion.premultiply(No.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Q0),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null):Ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(aM),Xd.child=e,this.dispatchEvent(Xd),Xd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Q0),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,e,sM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(il,oM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,n=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*n,s[13]+=i-s[1]*t-s[5]*i-s[9]*n,s[14]+=n-s[2]*t-s[6]*i-s[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,i)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(a=>({...a})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));n.material=a}else n.material=s(e.materials,this.material);if(this.children.length>0){n.children=[];for(let a=0;a<this.children.length;a++)n.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];n.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=n,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ai.DEFAULT_UP=new U(0,1,0);Ai.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ai.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Qn=class extends Ai{constructor(){super(),this.isGroup=!0,this.type="Group"}},lM={type:"move"},ta=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,i),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&s!==null&&(n=s),n!==null&&(a.matrix.fromArray(n.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,n.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(n.linearVelocity)):a.hasLinearVelocity=!1,n.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(n.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(lM)))}return a!==null&&(a.visible=n!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Qn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},ox={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},us={h:0,s:0,l:0},ah={h:0,s:0,l:0};Ie=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=ht.workingColorSpace){return this.r=e,this.g=t,this.b=i,ht.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=ht.workingColorSpace){if(e=QS(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=qd(o,s,e+1/3),this.g=qd(o,s,e),this.b=qd(o,s,e-1/3)}return ht.colorSpaceToWorking(this,n),this}setStyle(e,t=Yi){function i(s){s!==void 0&&parseFloat(s)<1&&We("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=n[1],a=n[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,t);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:We("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=n[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);We("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yi){let i=ox[e.toLowerCase()];return i!==void 0?this.setHex(i,t):We("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}copyLinearToSRGB(e){return this.r=$o(e.r),this.g=$o(e.g),this.b=$o(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yi){return ht.workingToColorSpace(qi.copy(this),e),Math.round(ft(qi.r*255,0,255))*65536+Math.round(ft(qi.g*255,0,255))*256+Math.round(ft(qi.b*255,0,255))}getHexString(e=Yi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(qi.copy(this),t);let i=qi.r,n=qi.g,s=qi.b,o=Math.max(i,n,s),a=Math.min(i,n,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case i:l=(n-s)/d+(n<s?6:0);break;case n:l=(s-i)/d+2;break;case s:l=(i-n)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(qi.copy(this),t),e.r=qi.r,e.g=qi.g,e.b=qi.b,e}getStyle(e=Yi){ht.workingToColorSpace(qi.copy(this),e);let t=qi.r,i=qi.g,n=qi.b;return e!==Yi?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(us),this.setHSL(us.h+e,us.s+t,us.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(us),e.getHSL(ah);let i=kd(us.h,ah.h,t),n=kd(us.s,ah.s,t),s=kd(us.l,ah.l,t);return this.setHSL(i,n,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,n=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*n,this.g=s[1]*t+s[4]*i+s[7]*n,this.b=s[2]*t+s[5]*i+s[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qi=new Ie;Ie.NAMES=ox;Ml=class r{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ie(e),this.near=t,this.far=i}clone(){return new r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},bl=class extends Ai{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vr,this.environmentIntensity=1,this.environmentRotation=new Vr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},$n=new U,Fr=new U,Yd=new U,Ur=new U,Uo=new U,Oo=new U,j0=new U,Zd=new U,Jd=new U,$d=new U,Kd=new Ot,Qd=new Ot,jd=new Ot,zr=class r{constructor(e=new U,t=new U,i=new U){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),$n.subVectors(e,t),n.cross($n);let s=n.lengthSq();return s>0?n.multiplyScalar(1/Math.sqrt(s)):n.set(0,0,0)}static getBarycoord(e,t,i,n,s){$n.subVectors(n,t),Fr.subVectors(i,t),Yd.subVectors(e,t);let o=$n.dot($n),a=$n.dot(Fr),l=$n.dot(Yd),c=Fr.dot(Fr),h=Fr.dot(Yd),d=o*c-a*a;if(d===0)return s.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return s.set(1-u-p,p,u)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ur)===null?!1:Ur.x>=0&&Ur.y>=0&&Ur.x+Ur.y<=1}static getInterpolation(e,t,i,n,s,o,a,l){return this.getBarycoord(e,t,i,n,Ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ur.x),l.addScaledVector(o,Ur.y),l.addScaledVector(a,Ur.z),l)}static getInterpolatedAttribute(e,t,i,n,s,o){return Kd.setScalar(0),Qd.setScalar(0),jd.setScalar(0),Kd.fromBufferAttribute(e,t),Qd.fromBufferAttribute(e,i),jd.fromBufferAttribute(e,n),o.setScalar(0),o.addScaledVector(Kd,s.x),o.addScaledVector(Qd,s.y),o.addScaledVector(jd,s.z),o}static isFrontFacing(e,t,i,n){return $n.subVectors(i,t),Fr.subVectors(e,t),$n.cross(Fr).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),Fr.subVectors(this.a,this.b),$n.cross(Fr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return r.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return r.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,s){return r.getInterpolation(e,this.a,this.b,this.c,t,i,n,s)}containsPoint(e){return r.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return r.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,n=this.b,s=this.c,o,a;Uo.subVectors(n,i),Oo.subVectors(s,i),Zd.subVectors(e,i);let l=Uo.dot(Zd),c=Oo.dot(Zd);if(l<=0&&c<=0)return t.copy(i);Jd.subVectors(e,n);let h=Uo.dot(Jd),d=Oo.dot(Jd);if(h>=0&&d<=h)return t.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(i).addScaledVector(Uo,o);$d.subVectors(e,s);let u=Uo.dot($d),p=Oo.dot($d);if(p>=0&&u<=p)return t.copy(s);let _=u*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(i).addScaledVector(Oo,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return j0.subVectors(s,n),a=(d-h)/(d-h+(u-p)),t.copy(n).addScaledVector(j0,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(i).addScaledVector(Uo,o).addScaledVector(Oo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fr=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(s,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lh.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lh.copy(i.boundingBox)),lh.applyMatrix4(e.matrixWorld),this.union(lh)}let n=e.children;for(let s=0,o=n.length;s<o;s++)this.expandByObject(n[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nl),ch.subVectors(this.max,nl),Bo.subVectors(e.a,nl),zo.subVectors(e.b,nl),ko.subVectors(e.c,nl),fs.subVectors(zo,Bo),ds.subVectors(ko,zo),qs.subVectors(Bo,ko);let t=[0,-fs.z,fs.y,0,-ds.z,ds.y,0,-qs.z,qs.y,fs.z,0,-fs.x,ds.z,0,-ds.x,qs.z,0,-qs.x,-fs.y,fs.x,0,-ds.y,ds.x,0,-qs.y,qs.x,0];return!ep(t,Bo,zo,ko,ch)||(t=[1,0,0,0,1,0,0,0,1],!ep(t,Bo,zo,ko,ch))?!1:(hh.crossVectors(fs,ds),t=[hh.x,hh.y,hh.z],ep(t,Bo,zo,ko,ch))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Or=[new U,new U,new U,new U,new U,new U,new U,new U],Kn=new U,lh=new fr,Bo=new U,zo=new U,ko=new U,fs=new U,ds=new U,qs=new U,nl=new U,ch=new U,hh=new U,Ys=new U;di=new U,uh=new Pe,cM=0,mn=class extends ur{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Up,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?of(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,s=this.itemSize;n<s;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)uh.fromBufferAttribute(this,t),uh.applyMatrix3(e),this.setXY(t,uh.x,uh.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix3(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyMatrix4(e),this.setXYZ(t,di.x,di.y,di.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.applyNormalMatrix(e),this.setXYZ(t,di.x,di.y,di.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)di.fromBufferAttribute(this,t),di.transformDirection(e),this.setXYZ(t,di.x,di.y,di.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rx(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sx(e,this.array)}},wl=class extends mn{constructor(e,t,i){super(new Uint16Array(e),t,i)}},Tl=class extends mn{constructor(e,t,i){super(new Uint32Array(e),t,i)}},Ut=class extends mn{constructor(e,t,i){super(new Float32Array(e),t,i)}},hM=new fr,rl=new U,tp=new U,Gr=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):hM.setFromPoints(e).getCenter(i);let n=0;for(let s=0,o=e.length;s<o;s++)n=Math.max(n,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rl.subVectors(e,this.center);let t=rl.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(rl,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(tp.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rl.copy(e.center).add(tp)),this.expandByPoint(rl.copy(e.center).sub(tp))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uM=0,Un=new pt,ip=new Ai,Ho=new U,En=new fr,sl=new fr,wi=new U,Ci=class r extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uM++}),this.uuid=oo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($S(e)?Tl:wl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Ke().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Un.makeRotationFromQuaternion(e),this.applyMatrix4(Un),this}rotateX(e){return Un.makeRotationX(e),this.applyMatrix4(Un),this}rotateY(e){return Un.makeRotationY(e),this.applyMatrix4(Un),this}rotateZ(e){return Un.makeRotationZ(e),this.applyMatrix4(Un),this}translate(e,t,i){return Un.makeTranslation(e,t,i),this.applyMatrix4(Un),this}scale(e,t,i){return Un.makeScale(e,t,i),this.applyMatrix4(Un),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ho).negate(),this.translate(Ho.x,Ho.y,Ho.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let n=0,s=e.length;n<s;n++){let o=e[n];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ut(i,3))}else{let i=Math.min(e.length,t.count);for(let n=0;n<i;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&We("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){let s=t[i];En.setFromBufferAttribute(s),this.morphTargetsRelative?(wi.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(wi),wi.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(wi)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let i=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];sl.setFromBufferAttribute(a),this.morphTargetsRelative?(wi.addVectors(En.min,sl.min),En.expandByPoint(wi),wi.addVectors(En.max,sl.max),En.expandByPoint(wi)):(En.expandByPoint(sl.min),En.expandByPoint(sl.max))}En.getCenter(i);let n=0;for(let s=0,o=e.count;s<o;s++)wi.fromBufferAttribute(e,s),n=Math.max(n,i.distanceToSquared(wi));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wi.fromBufferAttribute(a,c),l&&(Ho.fromBufferAttribute(e,c),wi.add(Ho)),n=Math.max(n,i.distanceToSquared(wi))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,n=t.normal,s=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new mn(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let C=0;C<i.count;C++)a[C]=new U,l[C]=new U;let h=new U,d=new U,f=new U,u=new Pe,p=new Pe,_=new Pe,m=new U,g=new U;function y(C,A,D){c[C]=c[A]=c[D]=1,h.fromBufferAttribute(i,C),d.fromBufferAttribute(i,A),f.fromBufferAttribute(i,D),u.fromBufferAttribute(s,C),p.fromBufferAttribute(s,A),_.fromBufferAttribute(s,D),d.sub(h),f.sub(h),p.sub(u),_.sub(u);let I=1/(p.x*_.y-_.x*p.y);isFinite(I)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(I),a[C].add(m),a[A].add(m),a[D].add(m),l[C].add(g),l[A].add(g),l[D].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let C=0,A=w.length;C<A;++C){let D=w[C],I=D.start,O=D.count;for(let L=I,k=I+O;L<k;L+=3)y(e.getX(L+0),e.getX(L+1),e.getX(L+2))}let v=new U,b=new U,E=new U,x=new U;function M(C){E.fromBufferAttribute(n,C),x.copy(E);let A=a[C];v.copy(A),v.sub(E.multiplyScalar(E.dot(A))).normalize(),b.crossVectors(x,A);let I=b.dot(l[C])<0?-1:1;o.setXYZW(C,v.x,v.y,v.z,I)}for(let C=0,A=i.count;C<A;++C)c[C]&&M(C);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,u=i.count;f<u;f++)i.setXYZ(f,0,0,0);let n=new U,s=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);n.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),a.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),a.add(h),l.add(h),c.add(h),i.setXYZ(p,a.x,a.y,a.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)n.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),d.subVectors(n,s),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)wi.fromBufferAttribute(e,t),wi.normalize(),e.setXYZ(t,wi.x,wi.y,wi.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*h;for(let g=0;g<h;g++)f[p++]=c[u++]}return new mn(f,h,d)}if(this.index===null)return We("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new r,i=this.index.array,n=this.attributes;for(let a in n){let l=n[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,i);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let n={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(n[l]=h,s=!0)}s&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let n=e.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],d=s[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qh=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Up,this.updateRanges=[],this.version=0,this.uuid=oo()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let n=0,s=this.stride;n<s;n++)this.array[e+n]=t.array[i+n];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let i=new this.array.constructor(e.arrayBuffers[t]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=e_(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};on=new U,El=class r{constructor(e,t,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=n,this._normalizationScale=e!==void 0?of(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this}setXYZW(e,t,i,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),i=this._normalize(i),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=n,this.data.array[e+3]=s,this}clone(e){if(e===void 0){vl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return new mn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new r(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){vl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[n+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):rx(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):sx(e,this.data.array)}},np=new U,fM=new U,dM=new Ke,An=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let n=np.subVectors(i,t).cross(fM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let n=e.delta(np),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(n,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||dM.getNormalMatrix(e),n=this.coplanarPoint(np).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pM=0,dr=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=oo(),this.name="",this.type="Material",this.blending=ca,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bp,this.blendDst=wp,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ko,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Y_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Lh,this.stencilZFail=Lh,this.stencilZPass=Lh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){We(`Material: parameter '${t}' has value of undefined.`);continue}let n=this[t];if(n===void 0){We(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=n(e.textures),o=n(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new An().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Pe().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Pe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let n=t.length;i=new Array(n);for(let s=0;s!==n;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ia=class extends dr{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ol=new U,Go=new U,Wo=new U,Xo=new Pe,al=new Pe,ax=new pt,fh=new U,ll=new U,dh=new U,t_=new Pe,rp=new Pe,i_=new Pe,Al=class extends Ai{constructor(e=new ia){if(super(),this.isSprite=!0,this.type="Sprite",Vo===void 0){Vo=new Ci;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new qh(t,5);Vo.setIndex([0,1,2,0,2,3]),Vo.setAttribute("position",new El(i,3,0,!1)),Vo.setAttribute("uv",new El(i,2,3,!1))}this.geometry=Vo,this.material=e,this.center=new Pe(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Go.setFromMatrixScale(this.matrixWorld),ax.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Go.multiplyScalar(-Wo.z);let i=this.material.rotation,n,s;i!==0&&(s=Math.cos(i),n=Math.sin(i));let o=this.center;ph(fh.set(-.5,-.5,0),Wo,o,Go,n,s),ph(ll.set(.5,-.5,0),Wo,o,Go,n,s),ph(dh.set(.5,.5,0),Wo,o,Go,n,s),t_.set(0,0),rp.set(1,0),i_.set(1,1);let a=e.ray.intersectTriangle(fh,ll,dh,!1,ol);if(a===null&&(ph(ll.set(-.5,.5,0),Wo,o,Go,n,s),rp.set(0,1),a=e.ray.intersectTriangle(fh,dh,ll,!1,ol),a===null))return;let l=e.ray.origin.distanceTo(ol);l<e.near||l>e.far||t.push({distance:l,point:ol.clone(),uv:zr.getInterpolation(ol,fh,ll,dh,t_,rp,i_,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};Br=new U,sp=new U,mh=new U,gh=new U,Cl=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Br.copy(this.origin).addScaledVector(this.direction,t),Br.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){sp.copy(e).add(t).multiplyScalar(.5),mh.copy(t).sub(e).normalize(),gh.copy(this.origin).sub(sp);let s=e.distanceTo(t)*.5,o=-this.direction.dot(mh),a=gh.dot(this.direction),l=-gh.dot(mh),c=gh.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=s*h,d>=0)if(f>=-p)if(f<=p){let _=1/h;d*=_,f*=_,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*s+a)),f=d>0?-s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-s,-l),s),u=f*(f+2*l)+c):(d=Math.max(0,-(o*s+a)),f=d>0?s:Math.min(Math.max(-s,-l),s),u=-d*d+f*(f+2*l)+c);else f=o>0?-s:s,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(sp).addScaledVector(mh,f),u}intersectSphere(e,t){if(e.radius<0)return null;Br.subVectors(e.center,this.origin);let i=Br.dot(this.direction),n=Br.dot(Br)-i*i,s=e.radius*e.radius;if(n>s)return null;let o=Math.sqrt(s-n),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,n=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,n=(e.min.x-f.x)*c),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),i>o||s>n||((s>i||isNaN(i))&&(i=s),(o<n||isNaN(n))&&(n=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),i>l||a>n)||((a>i||i!==i)&&(i=a),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Br)!==null}intersectTriangle(e,t,i,n,s){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=i.x-o.x,y=i.y-o.y,w=i.z-o.z,v=Math.abs(l),b=Math.abs(c),E=Math.abs(h),x,M,C,A,D,I,O,L,k,V,B,Q;if(v>=b&&v>=E?(C=l,I=d,k=p,Q=g,l>=0?(x=c,M=h,A=f,D=u,O=_,L=m,V=y,B=w):(x=h,M=c,A=u,D=f,O=m,L=_,V=w,B=y)):b>=E?(C=c,I=f,k=_,Q=y,c>=0?(x=h,M=l,A=u,D=d,O=m,L=p,V=w,B=g):(x=l,M=h,A=d,D=u,O=p,L=m,V=g,B=w)):(C=h,I=u,k=m,Q=w,h>=0?(x=l,M=c,A=d,D=f,O=p,L=_,V=g,B=y):(x=c,M=l,A=f,D=d,O=_,L=p,V=y,B=g)),C===0)return null;let q=x/C,R=M/C,$=1/C,ge=A-q*I,Ae=D-R*I,J=O-q*k,he=L-R*k,be=V-q*Q,Ee=B-R*Q,le=be*he-Ee*J,Oe=ge*Ee-Ae*be,Tt=J*Ae-he*ge;if(n){if(le<0||Oe<0||Tt<0)return null}else if((le<0||Oe<0||Tt<0)&&(le>0||Oe>0||Tt>0))return null;let Le=le+Oe+Tt;if(Le===0)return null;let $e=$*(le*I+Oe*k+Tt*Q);return(Le>0?$e<0:$e>0)?null:this.at($e/Le,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ms=class extends dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.combine=Tp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},n_=new pt,Zs=new Cl,_h=new Gr,r_=new U,xh=new U,vh=new U,yh=new U,op=new U,Sh=new U,s_=new U,Mh=new U,kt=class extends Ai{constructor(e=new Ci,t=new ms){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,n=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(n,e);let a=this.morphTargetInfluences;if(s&&a){Sh.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],d=s[l];h!==0&&(op.fromBufferAttribute(d,e),o?Sh.addScaledVector(op,h):Sh.addScaledVector(op.sub(t),h))}t.add(Sh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.material,s=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),_h.copy(i.boundingSphere),_h.applyMatrix4(s),Zs.copy(e.ray).recast(e.near),!(_h.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(_h,r_)===null||Zs.origin.distanceToSquared(r_)>(e.far-e.near)**2))&&(n_.copy(s).invert(),Zs.copy(e.ray).applyMatrix4(n_),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zs)))}_computeIntersections(e,t,i){let n,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,f=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,b=w;v<b;v+=3){let E=a.getX(v),x=a.getX(v+1),M=a.getX(v+2);n=bh(this,g,e,i,c,h,d,E,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=a.getX(m),w=a.getX(m+1),v=a.getX(m+2);n=bh(this,o,e,i,c,h,d,y,w,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],y=Math.max(m.start,u.start),w=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let v=y,b=w;v<b;v+=3){let E=v,x=v+1,M=v+2;n=bh(this,g,e,i,c,h,d,E,x,M),n&&(n.faceIndex=Math.floor(v/3),n.face.materialIndex=m.materialIndex,t.push(n))}}else{let p=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=p,g=_;m<g;m+=3){let y=m,w=m+1,v=m+2;n=bh(this,o,e,i,c,h,d,y,w,v),n&&(n.faceIndex=Math.floor(m/3),t.push(n))}}}};Rl=class extends ln{constructor(e=null,t=1,i=1,n,s,o,a,l,c=Ei,h=Ei,d,f){super(null,o,a,l,c,h,n,s,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Pl=class extends mn{constructor(e,t,i,n=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qo=new pt,o_=new pt,wh=[],a_=new fr,gM=new pt,cl=new kt,hl=new Gr,Ks=class extends kt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,gM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new fr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),a_.copy(e.boundingBox).applyMatrix4(qo),this.boundingBox.union(a_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qo),hl.copy(e.boundingSphere).applyMatrix4(qo),this.boundingSphere.union(hl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,n=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=n[o+a]}raycast(e,t){let i=this.matrixWorld,n=this.count;if(cl.geometry=this.geometry,cl.material=this.material,cl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hl.copy(this.boundingSphere),hl.applyMatrix4(i),e.ray.intersectsSphere(hl)!==!1))for(let s=0;s<n;s++){this.getMatrixAt(s,qo),o_.multiplyMatrices(i,qo),cl.matrixWorld=o_,cl.raycast(e,wh);for(let o=0,a=wh.length;o<a;o++){let l=wh[o];l.instanceId=s,l.object=this,t.push(l)}wh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Pl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let i=t.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Rl(new Float32Array(n*this.count),n,this.count,wu,Hn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=n*e;return s[l]=a,s.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Js=new Gr,_M=new Pe(.5,.5),Th=new U,gs=class{constructor(e=new An,t=new An,i=new An,n=new An,s=new An,o=new An){this.planes=[e,t,i,n,s,o]}set(e,t,i,n,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(n),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let n=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],h=s[4],d=s[5],f=s[6],u=s[7],p=s[8],_=s[9],m=s[10],g=s[11],y=s[12],w=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-o,u-h,g-p,b-y).normalize(),n[1].setComponents(c+o,u+h,g+p,b+y).normalize(),n[2].setComponents(c+a,u+d,g+_,b+w).normalize(),n[3].setComponents(c-a,u-d,g-_,b-w).normalize(),i)n[4].setComponents(l,f,m,v).normalize(),n[5].setComponents(c-l,u-f,g-m,b-v).normalize();else if(n[4].setComponents(c-l,u-f,g-m,b-v).normalize(),t===On)n[5].setComponents(c+l,u+f,g+m,b+v).normalize();else if(t===Qo)n[5].setComponents(l,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(e){Js.center.set(0,0,0);let t=_M.distanceTo(e.center);return Js.radius=.7071067811865476+t,Js.applyMatrix4(e.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(e){let t=this.planes,i=e.center,n=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let n=t[i];if(Th.x=n.normal.x>0?e.max.x:e.min.x,Th.y=n.normal.y>0?e.max.y:e.min.y,Th.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Th)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},l_=new pt,Yh=class r{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let n=0;n<t.length;n++){let s=t[n];l_.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[n]===void 0&&(i[n]=new gs),i[n].setFromProjectionMatrix(l_,s.coordinateSystem,s.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let n=0;n<e._count;n++)t[n]===void 0&&(t[n]=new gs),t[n].copy(i[n]);return this._count=e._count,this}clone(){return new r().copy(this)}},na=class extends dr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Zh=new U,Jh=new U,c_=new pt,ul=new Cl,Eh=new Gr,ap=new U,h_=new U,Il=class extends Ai{constructor(e=new Ci,t=new na){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let n=1,s=t.count;n<s;n++)Zh.fromBufferAttribute(t,n-1),Jh.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Zh.distanceTo(Jh);e.setAttribute("lineDistance",new Ut(i,1))}else We("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,n=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Eh.copy(i.boundingSphere),Eh.applyMatrix4(n),Eh.radius+=s,e.ray.intersectsSphere(Eh)===!1)return;c_.copy(n).invert(),ul.copy(e.ray).applyMatrix4(c_);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let u=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),w=Ah(this,e,ul,l,g,y,_);w&&t.push(w)}if(this.isLineLoop){let _=h.getX(p-1),m=h.getX(u),g=Ah(this,e,ul,l,_,m,p-1);g&&t.push(g)}}else{let u=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let _=u,m=p-1;_<m;_+=c){let g=Ah(this,e,ul,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){let _=Ah(this,e,ul,l,p-1,u,p-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let n=t[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=n.length;s<o;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Ll=class extends ln{constructor(e=[],t=ro,i,n,s,o,a,l,c,h){super(e,t,i,n,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Dl=class extends ln{constructor(e,t,i,n,s,o,a,l,c){super(e,t,i,n,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Wr=class extends ln{constructor(e,t,i=er,n,s,o,a=Ei,l=Ei,c,h=Hr,d=1){if(h!==Hr&&h!==Yr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,n,s,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ea(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Nl=class extends Wr{constructor(e,t=er,i=ro,n,s,o=Ei,a=Ei,l,c=Hr){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,n,s,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fl=class extends ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},pr=class r extends Ci{constructor(e=1,t=1,i=1,n=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:s,depthSegments:o};let a=this;n=Math.floor(n),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,i,t,e,o,s,0),p("z","y","x",1,-1,i,t,-e,o,s,1),p("x","z","y",1,1,e,i,t,n,o,2),p("x","z","y",1,-1,e,i,-t,n,o,3),p("x","y","z",1,-1,e,t,i,n,s,4),p("x","y","z",-1,-1,e,t,-i,n,s,5),this.setIndex(l),this.setAttribute("position",new Ut(c,3)),this.setAttribute("normal",new Ut(h,3)),this.setAttribute("uv",new Ut(d,2));function p(_,m,g,y,w,v,b,E,x,M,C){let A=v/x,D=b/M,I=v/2,O=b/2,L=E/2,k=x+1,V=M+1,B=0,Q=0,q=new U;for(let R=0;R<V;R++){let $=R*D-O;for(let ge=0;ge<k;ge++){let Ae=ge*A-I;q[_]=Ae*y,q[m]=$*w,q[g]=L,c.push(q.x,q.y,q.z),q[_]=0,q[m]=0,q[g]=E>0?1:-1,h.push(q.x,q.y,q.z),d.push(ge/x),d.push(1-R/M),B+=1}}for(let R=0;R<M;R++)for(let $=0;$<x;$++){let ge=f+$+k*R,Ae=f+$+k*(R+1),J=f+($+1)+k*(R+1),he=f+($+1)+k*R;l.push(ge,Ae,he),l.push(Ae,J,he),Q+=6}a.addGroup(u,Q,C),u+=Q,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},$h=class r extends Ci{constructor(e=1,t=1,i=1,n=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;n=Math.floor(n),s=Math.floor(s);let h=[],d=[],f=[],u=[],p=0,_=[],m=i/2,g=0;y(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(u,2));function y(){let v=new U,b=new U,E=0,x=(t-e)/i;for(let M=0;M<=s;M++){let C=[],A=M/s,D=A*(t-e)+e;for(let I=0;I<=n;I++){let O=I/n,L=O*l+a,k=Math.sin(L),V=Math.cos(L);b.x=D*k,b.y=-A*i+m,b.z=D*V,d.push(b.x,b.y,b.z),v.set(k,x,V).normalize(),f.push(v.x,v.y,v.z),u.push(O,1-A),C.push(p++)}_.push(C)}for(let M=0;M<n;M++)for(let C=0;C<s;C++){let A=_[C][M],D=_[C+1][M],I=_[C+1][M+1],O=_[C][M+1];(e>0||C!==0)&&(h.push(A,D,O),E+=3),(t>0||C!==s-1)&&(h.push(D,I,O),E+=3)}c.addGroup(g,E,0),g+=E}function w(v){let b=p,E=new Pe,x=new U,M=0,C=v===!0?e:t,A=v===!0?1:-1;for(let I=1;I<=n;I++)d.push(0,m*A,0),f.push(0,A,0),u.push(.5,.5),p++;let D=p;for(let I=0;I<=n;I++){let L=I/n*l+a,k=Math.cos(L),V=Math.sin(L);x.x=C*V,x.y=m*A,x.z=C*k,d.push(x.x,x.y,x.z),f.push(0,A,0),E.x=k*.5+.5,E.y=V*.5*A+.5,u.push(E.x,E.y),p++}for(let I=0;I<n;I++){let O=b+I,L=D+I;v===!0?h.push(L,L+1,O):h.push(L+1,L,O),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ul=class r extends $h{constructor(e=1,t=1,i=32,n=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,n,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:n,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new r(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){We("Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,n=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(n),t.push(s),n=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),n=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,l=s-1,c;for(;a<=l;)if(n=Math.floor(a+(l-a)/2),c=i[n]-o,c<0)a=n+1;else if(c>0)l=n-1;else{l=n;break}if(n=l,i[n]===o)return n/(s-1);let h=i[n],f=i[n+1]-h,u=(o-h)/f;return(n+u)/(s-1)}getTangent(e,t){let n=e-1e-4,s=e+1e-4;n<0&&(n=0),s>1&&(s=1);let o=this.getPoint(n),a=this.getPoint(s),l=t||(o.isVector2?new Pe:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new U,n=[],s=[],o=[],a=new U,l=new pt;for(let u=0;u<=e;u++){let p=u/e;n[u]=this.getTangentAt(p,new U)}s[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(n[0].x),d=Math.abs(n[0].y),f=Math.abs(n[0].z);h<=c&&(c=h,i.set(1,0,0)),d<=c&&(c=d,i.set(0,1,0)),f<=c&&i.set(0,0,1),a.crossVectors(n[0],i).normalize(),s[0].crossVectors(n[0],a),o[0].crossVectors(n[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(n[u-1],n[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(ft(n[u-1].dot(n[u]),-1,1));s[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(n[u],s[u])}if(t===!0){let u=Math.acos(ft(s[0].dot(s[e]),-1,1));u/=e,n[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let p=1;p<=e;p++)s[p].applyMatrix4(l.makeRotationAxis(n[p],u*p)),o[p].crossVectors(n[p],s[p])}return{tangents:n,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ol=class extends zn{constructor(e=0,t=0,i=1,n=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=n,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Pe){let i=t,n=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=n;for(;s>n;)s-=n;s<Number.EPSILON&&(o?s=0:s=n),this.aClockwise===!0&&!o&&(s===n?s=-n:s=s-n);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Kh=class extends Ol{constructor(e,t,i,n,s,o){super(e,t,i,i,n,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};u_=new U,f_=new U,lp=new Bp,cp=new Bp,hp=new Bp,mr=class extends zn{constructor(e=[],t=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=n}getPoint(e,t=new U){let i=t,n=this.points,s=n.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=n[(a-1)%s]:(f_.subVectors(n[0],n[1]).add(n[0]),c=f_);let d=n[a%s],f=n[(a+1)%s];if(this.closed||a+2<s?h=n[(a+2)%s]:(u_.subVectors(n[s-1],n[s-2]).add(n[s-1]),h=u_),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),_=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);_<1e-4&&(_=1),p<1e-4&&(p=_),m<1e-4&&(m=_),lp.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,_,m),cp.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,_,m),hp.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,_,m)}else this.curveType==="catmullrom"&&(lp.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),cp.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),hp.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return i.set(lp.calc(l),cp.calc(l),hp.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Qh=class extends zn{constructor(e=new Pe,t=new Pe,i=new Pe,n=new Pe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new Pe){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(pl(e,n.x,s.x,o.x,a.x),pl(e,n.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},jh=class extends zn{constructor(e=new U,t=new U,i=new U,n=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=n}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(pl(e,n.x,s.x,o.x,a.x),pl(e,n.y,s.y,o.y,a.y),pl(e,n.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},eu=class extends zn{constructor(e=new Pe,t=new Pe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Pe){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Pe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tu=class extends zn{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},iu=class extends zn{constructor(e=new Pe,t=new Pe,i=new Pe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Pe){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(dl(e,n.x,s.x,o.x),dl(e,n.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bl=class extends zn{constructor(e=new U,t=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new U){let i=t,n=this.v0,s=this.v1,o=this.v2;return i.set(dl(e,n.x,s.x,o.x),dl(e,n.y,s.y,o.y),dl(e,n.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nu=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let i=t,n=this.points,s=(n.length-1)*e,o=Math.floor(s),a=s-o,l=n[o===0?o:o-1],c=n[o],h=n[o>n.length-2?n.length-1:o+1],d=n[o>n.length-3?n.length-1:o+2];return i.set(d_(a,l.x,c.x,h.x,d.x),d_(a,l.y,c.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let n=e.points[t];this.points.push(new Pe().fromArray(n))}return this}},TM=Object.freeze({__proto__:null,ArcCurve:Kh,CatmullRomCurve3:mr,CubicBezierCurve:Qh,CubicBezierCurve3:jh,EllipseCurve:Ol,LineCurve:eu,LineCurve3:tu,QuadraticBezierCurve:iu,QuadraticBezierCurve3:Bl,SplineCurve:nu}),jn=class r extends Ci{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(n),c=a+1,h=l+1,d=e/a,f=t/l,u=[],p=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let w=0;w<c;w++){let v=w*d-s;p.push(v,-y,0),_.push(0,0,1),m.push(w/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let w=y+c*g,v=y+c*(g+1),b=y+1+c*(g+1),E=y+1+c*g;u.push(w,v,E),u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.width,e.height,e.widthSegments,e.heightSegments)}},zl=class r extends Ci{constructor(e=1,t=32,i=16,n=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:n,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,f=new U,u=[],p=[],_=[],m=[];for(let g=0;g<=i;g++){let y=[],w=g/i,v=o+w*a,b=e*Math.cos(v),E=Math.sqrt(e*e-b*b),x=0;g===0&&o===0?x=.5/t:g===i&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let C=M/t,A=n+C*s;d.x=-E*Math.cos(A),d.y=b,d.z=E*Math.sin(A),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(C+x,1-w),y.push(c++)}h.push(y)}for(let g=0;g<i;g++)for(let y=0;y<t;y++){let w=h[g][y+1],v=h[g][y],b=h[g+1][y],E=h[g+1][y+1];(g!==0||o>0)&&u.push(w,v,E),(g!==i-1||l<Math.PI)&&u.push(v,b,E)}this.setIndex(u),this.setAttribute("position",new Ut(p,3)),this.setAttribute("normal",new Ut(_,3)),this.setAttribute("uv",new Ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ra=class r extends Ci{constructor(e=new Bl(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,i=1,n=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:n,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new Pe,h=new U,d=[],f=[],u=[],p=[];_(),this.setIndex(p),this.setAttribute("position",new Ut(d,3)),this.setAttribute("normal",new Ut(f,3)),this.setAttribute("uv",new Ut(u,2));function _(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),y(),g()}function m(w){h=e.getPointAt(w/t,h);let v=o.normals[w],b=o.binormals[w];for(let E=0;E<=n;E++){let x=E/n*Math.PI*2,M=Math.sin(x),C=-Math.cos(x);l.x=C*v.x+M*b.x,l.y=C*v.y+M*b.y,l.z=C*v.z+M*b.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,d.push(a.x,a.y,a.z)}}function g(){for(let w=1;w<=t;w++)for(let v=1;v<=n;v++){let b=(n+1)*(w-1)+(v-1),E=(n+1)*w+(v-1),x=(n+1)*w+v,M=(n+1)*(w-1)+v;p.push(b,E,M),p.push(E,x,M)}}function y(){for(let w=0;w<=t;w++)for(let v=0;v<=n;v++)c.x=w/t,c.y=v/n,u.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new r(new TM[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};Vn={clone:ao,merge:Zi},AM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ri=class extends dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=AM,this.fragmentShader=CM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ao(e.uniforms),this.uniformsGroups=EM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let o=this.uniforms[n].value;o&&o.isTexture?t.uniforms[n]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[n]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[n]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[n]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[n]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[n]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[n]={type:"m4",value:o.toArray()}:t.uniforms[n]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new Ie().setHex(n.value);break;case"v2":this.uniforms[i].value=new Pe().fromArray(n.value);break;case"v3":this.uniforms[i].value=new U().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new pt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},sa=class extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_i=class extends dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sf,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ru=class extends dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=X_,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},su=class extends dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};_s=class{constructor(e,t,i,n){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,n=t[i],s=t[i-1];i:{e:{let o;t:{n:if(!(e<n)){for(let a=i+2;;){if(n===void 0){if(e<s)break n;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=n,n=t[++i],e<n)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break i}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(n=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,n)}return this.interpolate_(i,s,e,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,n=this.valueSize,s=e*n;for(let o=0;o!==n;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ou=class extends _s{constructor(e,t,i,n){super(e,t,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dp,endingEnd:dp}}intervalChanged_(e,t,i){let n=this.parameterPositions,s=e-2,o=e+1,a=n[s],l=n[o];if(a===void 0)switch(this.getSettings_().endingStart){case pp:s=e,a=2*t-i;break;case mp:s=n.length-2,a=t+n[s]-n[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case pp:o=e,l=2*i-t;break;case mp:o=1,l=i+n[1]-n[0];break;default:o=e-1,l=t}let c=(i-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(i-t)/(n-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,w=(-1-u)*m+(1.5+u)*_+.5*p,v=u*m-u*_;for(let b=0;b!==a;++b)s[b]=g*o[h+b]+y*o[c+b]+w*o[l+b]+v*o[d+b];return s}},au=class extends _s{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(i-t)/(n-t),d=1-h;for(let f=0;f!==a;++f)s[f]=o[c+f]*d+o[l+f]*h;return s}},lu=class extends _s{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e){return this.copySampleValue_(e-1)}},cu=class extends _s{interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(i-t)/(n-t),_=1-p;for(let m=0;m!==a;++m)s[m]=o[c+m]*_+o[l+m]*p;return s}let f=a*2,u=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=u*f+p*2,y=d[g],w=d[g+1],v=e*f+p*2,b=h[v],E=h[v+1],x=PM(i,t,y,b,n);s[p]=lx(x,_,w,E,m)}return s}};Cn=class{constructor(e,t,i,n){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Yo(t,this.TimeBufferType),this.values=Yo(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Yo(e.times,Array),values:Yo(e.values,Array)};let n=e.getInterpolation();n!==e.DefaultInterpolation&&(i.interpolation=n),Ch(e.settings)&&(i.settings={inTangents:Yo(e.settings.inTangents,Array),outTangents:Yo(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ou(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ml:t=this.InterpolantFactoryMethodDiscrete;break;case Hh:t=this.InterpolantFactoryMethodLinear;break;case Ih:t=this.InterpolantFactoryMethodSmooth;break;case fp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return We("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ml;case this.InterpolantFactoryMethodLinear:return Hh;case this.InterpolantFactoryMethodSmooth:return Ih;case this.InterpolantFactoryMethodBezier:return fp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]+=e;Ch(this.settings)&&(m_(this.settings.inTangents,e),m_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,n=t.length;i!==n;++i)t[i]*=e;Ch(this.settings)&&(g_(this.settings.inTangents,e),g_(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,n=i.length,s=0,o=n-1;for(;s!==n&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==n){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,n=this.values,s=i.length;s===0&&(Ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){Ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(n!==void 0&&KS(n))for(let a=0,l=n.length;a!==l;++a){let c=n[a];if(isNaN(c)){Ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Ih,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(n)l=!0;else{let d=a*i,f=d-i,u=d+i;for(let p=0;p!==i;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*i,f=o*i;for(let u=0;u!==i;++u)t[f+u]=t[d+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,n=new i(this.name,e,t);return n.createInterpolant=this.createInterpolant,Ch(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Hh;xs=class extends Cn{constructor(e,t,i){super(e,t,i)}};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=ml;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;hu=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}};hu.prototype.ValueTypeName="color";uu=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}};uu.prototype.ValueTypeName="number";fu=class extends _s{constructor(e,t,i,n){super(e,t,i,n)}interpolate_(e,t,i,n){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(n-t),c=e*a;for(let h=c+a;c!==h;c+=4)Bn.slerpFlat(s,0,o,c-a,o,c,l);return s}},kl=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}InterpolantFactoryMethodLinear(e){return new fu(this.times,this.values,this.getValueSize(),e)}};kl.prototype.ValueTypeName="quaternion";kl.prototype.InterpolantFactoryMethodSmooth=void 0;vs=class extends Cn{constructor(e,t,i){super(e,t,i)}};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=ml;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;du=class extends Cn{constructor(e,t,i,n){super(e,t,i,n)}};du.prototype.ValueTypeName="vector";pu=class{constructor(e,t,i){let n=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,s===!1&&n.onStart!==void 0&&n.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,n.onProgress!==void 0&&n.onProgress(h,o,a),o===a&&(s=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cx=new pu,mu=class{constructor(e){this.manager=e!==void 0?e:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(n,s){i.load(e,n,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};mu.DEFAULT_MATERIAL_NAME="__DEFAULT";oa=class extends Ai{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Hl=class extends oa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},up=new pt,__=new U,x_=new U,Vl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new pt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gs,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new Ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;__.setFromMatrixPosition(e.matrixWorld),t.position.copy(__),x_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(x_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,n){up.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(up,e.coordinateSystem,e.reversedDepth);let s=this._frameExtents,o=n?n.z/s.x:1,a=n?n.w/s.y:1,l=n?n.x/s.x:0,c=n?n.y/s.y:0;e.coordinateSystem===Qo||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(up)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Rh=new U,Ph=new Bn,cr=new U,Gl=class extends Ai{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new pt,this.projectionMatrix=new pt,this.projectionMatrixInverse=new pt,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Rh,Ph,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rh,Ph,cr.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Rh,Ph,cr),cr.x===1&&cr.y===1&&cr.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rh,Ph,cr.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ps=new U,v_=new Pe,y_=new Pe,Ti=class extends Gl{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Vh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vh*2*Math.atan(Math.tan(zd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ps.x,ps.y).multiplyScalar(-e/ps.z),ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ps.x,ps.y).multiplyScalar(-e/ps.z)}getViewSize(e,t){return this.getViewBounds(e,v_,y_),t.subVectors(y_,v_)}setViewOffset(e,t,i,n,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zd*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,s=-.5*n,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*n/l,t-=o.offsetY*i/c,n*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},gp=class extends Vl{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}},Qs=class extends oa{constructor(e,t,i=0,n=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new gp}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},js=class extends Gl{constructor(e=-1,t=1,i=1,n=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,s=i-e,o=i+e,a=n+t,l=n-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},_p=class extends Vl{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wl=class extends oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ai.DEFAULT_UP),this.updateMatrix(),this.target=new Ai,this.shadow=new _p}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Zo=-90,Jo=1,aa=class extends Ai{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Ti(Zo,Jo,e,t);n.layers=this.layers,this.add(n);let s=new Ti(Zo,Jo,e,t);s.layers=this.layers,this.add(s);let o=new Ti(Zo,Jo,e,t);o.layers=this.layers,this.add(o);let a=new Ti(Zo,Jo,e,t);a.layers=this.layers,this.add(a);let l=new Ti(Zo,Jo,e,t);l.layers=this.layers,this.add(l);let c=new Ti(Zo,Jo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,n,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Qo)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,2,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,3,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,n),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},gu=class extends Ti{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Xl=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=IM.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};kp="\\[\\]\\.:\\/",LM=new RegExp("["+kp+"]","g"),Hp="[^"+kp+"]",DM="[^"+kp.replace("\\.","")+"]",NM=/((?:WC+[\/:])*)/.source.replace("WC",Hp),FM=/(WCOD+)?/.source.replace("WCOD",DM),UM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hp),OM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hp),BM=new RegExp("^"+NM+FM+UM+OM+"$"),zM=["material","materials","bones","map"],xp=class{constructor(e,t,i){let n=i||Gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,n)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,s=i.length;n!==s;++n)i[n].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Gt=class r{constructor(e,t,i){this.path=t,this.parsedPath=i||r.parseTrackName(t),this.node=r.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new r.Composite(e,t,i):new r(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(LM,"")}static parseTrackName(e){let t=BM.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let s=i.nodeName.substring(n+1);zM.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},n=i(e.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)e[t++]=i[n]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let n=0,s=i.length;n!==s;++n)i[n]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,n=t.propertyName,s=t.propertyIndex;if(e||(e=r.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){We("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){Ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){Ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[n];if(o===void 0){let c=t.nodeName;Ze("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(n==="morphTargetInfluences"){if(!e.geometry){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Gt.Composite=xp;Gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Gt.prototype.GetterByBindingType=[Gt.prototype._getValue_direct,Gt.prototype._getValue_array,Gt.prototype._getValue_arrayElement,Gt.prototype._getValue_toArray];Gt.prototype.SetterByBindingTypeAndVersioning=[[Gt.prototype._setValue_direct,Gt.prototype._setValue_direct_setNeedsUpdate,Gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_array,Gt.prototype._setValue_array_setNeedsUpdate,Gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_arrayElement,Gt.prototype._setValue_arrayElement_setNeedsUpdate,Gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Gt.prototype._setValue_fromArray,Gt.prototype._setValue_fromArray_setNeedsUpdate,Gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];MA=new Float32Array(1),Yp=class Yp{constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){let s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=n,this}};Yp.prototype.isMatrix2=!0;vp=Yp;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?We("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Ix(){let r=null,e=!1,t=null,i=null;function n(s,o){i=r.requestAnimationFrame(n),t(s,o)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function VM(r){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=r.createBuffer();r.bindBuffer(l,f),r.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=r.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=r.HALF_FLOAT:u=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=r.SHORT;else if(c instanceof Uint32Array)u=r.UNSIGNED_INT;else if(c instanceof Int32Array)u=r.INT;else if(c instanceof Int8Array)u=r.BYTE;else if(c instanceof Uint8Array)u=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,l,c){let h=l.array,d=l.updateRanges;if(r.bindBuffer(c,a),d.length===0)r.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],_=d[u];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let _=d[u];r.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:n,remove:s,update:o}}function bw(r,e,t,i,n,s){let o=new Ie(0),a=n===!0?0:1,l,c,h=null,d=0,f=null;function u(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){let v=y.backgroundBlurriness>0;w=e.get(w,v)}return w}function p(y){let w=!1,v=u(y);v===null?m(o,a):v&&v.isColor&&(m(v,1),w=!0);let b=r.xr.getEnvironmentBlendMode();b==="additive"?t.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function _(y,w){let v=u(w);v&&v.isCubeTexture?(c===void 0&&(c=new kt(new pr(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ao(vr.backgroundCube.uniforms),vertexShader:vr.backgroundCube.vertexShader,fragmentShader:vr.backgroundCube.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(b,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Mw.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Lx),c.material.toneMapped=ht.getTransfer(v.colorSpace)!==wt,(h!==v||d!==v.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new jn(2,2),new ri({name:"BackgroundMaterial",uniforms:ao(vr.background.uniforms),vertexShader:vr.background.vertexShader,fragmentShader:vr.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ht.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==r.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(af,zp(r)),t.buffers.color.setClear(af.r,af.g,af.b,w,s)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,w=1){o.set(y),a=w,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(y){a=y,m(o,a)},render:p,addToRenderList:_,dispose:g}}function ww(r,e){let t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=f(null),s=n,o=!1;function a(D,I,O,L,k){let V=!1,B=d(D,L,O,I);s!==B&&(s=B,c(s.object)),V=u(D,L,O,k),V&&p(D,L,O,k),k!==null&&e.update(k,r.ELEMENT_ARRAY_BUFFER),(V||o)&&(o=!1,v(D,I,O,L),k!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(k).buffer))}function l(){return r.createVertexArray()}function c(D){return r.bindVertexArray(D)}function h(D){return r.deleteVertexArray(D)}function d(D,I,O,L){let k=L.wireframe===!0,V=i[I.id];V===void 0&&(V={},i[I.id]=V);let B=D.isInstancedMesh===!0?D.id:0,Q=V[B];Q===void 0&&(Q={},V[B]=Q);let q=Q[O.id];q===void 0&&(q={},Q[O.id]=q);let R=q[k];return R===void 0&&(R=f(l()),q[k]=R),R}function f(D){let I=[],O=[],L=[];for(let k=0;k<t;k++)I[k]=0,O[k]=0,L[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:O,attributeDivisors:L,object:D,attributes:{},index:null}}function u(D,I,O,L){let k=s.attributes,V=I.attributes,B=0,Q=O.getAttributes();for(let q in Q)if(Q[q].location>=0){let $=k[q],ge=V[q];if(ge===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(ge=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(ge=D.instanceColor)),$===void 0||$.attribute!==ge||ge&&$.data!==ge.data)return!0;B++}return s.attributesNum!==B||s.index!==L}function p(D,I,O,L){let k={},V=I.attributes,B=0,Q=O.getAttributes();for(let q in Q)if(Q[q].location>=0){let $=V[q];$===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&($=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&($=D.instanceColor));let ge={};ge.attribute=$,$&&$.data&&(ge.data=$.data),k[q]=ge,B++}s.attributes=k,s.attributesNum=B,s.index=L}function _(){let D=s.newAttributes;for(let I=0,O=D.length;I<O;I++)D[I]=0}function m(D){g(D,0)}function g(D,I){let O=s.newAttributes,L=s.enabledAttributes,k=s.attributeDivisors;O[D]=1,L[D]===0&&(r.enableVertexAttribArray(D),L[D]=1),k[D]!==I&&(r.vertexAttribDivisor(D,I),k[D]=I)}function y(){let D=s.newAttributes,I=s.enabledAttributes;for(let O=0,L=I.length;O<L;O++)I[O]!==D[O]&&(r.disableVertexAttribArray(O),I[O]=0)}function w(D,I,O,L,k,V,B){B===!0?r.vertexAttribIPointer(D,I,O,k,V):r.vertexAttribPointer(D,I,O,L,k,V)}function v(D,I,O,L){_();let k=L.attributes,V=O.getAttributes(),B=I.defaultAttributeValues;for(let Q in V){let q=V[Q];if(q.location>=0){let R=k[Q];if(R===void 0&&(Q==="instanceMatrix"&&D.instanceMatrix&&(R=D.instanceMatrix),Q==="instanceColor"&&D.instanceColor&&(R=D.instanceColor)),R!==void 0){let $=R.normalized,ge=R.itemSize,Ae=e.get(R);if(Ae===void 0)continue;let J=Ae.buffer,he=Ae.type,be=Ae.bytesPerElement,Ee=he===r.INT||he===r.UNSIGNED_INT||R.gpuType===Su;if(R.isInterleavedBufferAttribute){let le=R.data,Oe=le.isInterleavedBuffer===!0?le.stride:le.itemSize,Tt=R.offset;if(le.isInstancedInterleavedBuffer||le.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)g(q.location+Le,le.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let Le=0;Le<q.locationSize;Le++)m(q.location+Le);r.bindBuffer(r.ARRAY_BUFFER,J);for(let Le=0;Le<q.locationSize;Le++)w(q.location+Le,ge/q.locationSize,he,$,Oe*be,(Tt+ge/q.locationSize*Le)*be,Ee)}else{if(R.isInstancedBufferAttribute){for(let le=0;le<q.locationSize;le++)g(q.location+le,R.meshPerAttribute);D.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let le=0;le<q.locationSize;le++)m(q.location+le);r.bindBuffer(r.ARRAY_BUFFER,J);for(let le=0;le<q.locationSize;le++)w(q.location+le,ge/q.locationSize,he,$,ge*be,ge/q.locationSize*le*be,Ee)}}else if(B!==void 0){let $=B[Q];if($!==void 0)switch($.length){case 2:r.vertexAttrib2fv(q.location,$);break;case 3:r.vertexAttrib3fv(q.location,$);break;case 4:r.vertexAttrib4fv(q.location,$);break;default:r.vertexAttrib1fv(q.location,$)}}}}y()}function b(){C();for(let D in i){let I=i[D];for(let O in I){let L=I[O];for(let k in L){let V=L[k];for(let B in V)h(V[B].object),delete V[B];delete L[k]}}delete i[D]}}function E(D){if(i[D.id]===void 0)return;let I=i[D.id];for(let O in I){let L=I[O];for(let k in L){let V=L[k];for(let B in V)h(V[B].object),delete V[B];delete L[k]}}delete i[D.id]}function x(D){for(let I in i){let O=i[I];for(let L in O){let k=O[L];if(k[D.id]===void 0)continue;let V=k[D.id];for(let B in V)h(V[B].object),delete V[B];delete k[D.id]}}}function M(D){for(let I in i){let O=i[I],L=D.isInstancedMesh===!0?D.id:0,k=O[L];if(k!==void 0){for(let V in k){let B=k[V];for(let Q in B)h(B[Q].object),delete B[Q];delete k[V]}delete O[L],Object.keys(O).length===0&&delete i[I]}}}function C(){A(),o=!0,s!==n&&(s=n,c(s.object))}function A(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:a,reset:C,resetDefaultState:A,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Tw(r,e,t){let i;function n(l){i=l}function s(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function o(l,c,h){h!==0&&(r.drawArraysInstanced(i,l,c,h),t.update(c,i,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,i,1)}this.setMode=n,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function Ew(r,e,t,i){let n;function s(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function o(x){return!(x!==tr&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==gn&&x!==Hn&&!M&&i.convert(x)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(We("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&We("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&We("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),p=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=r.getParameter(r.MAX_TEXTURE_SIZE),m=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),v=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),b=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:b,samples:E}}function Aw(r){let e=this,t=null,i=0,n=!1,s=!1,o=new An,a=new Ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||i!==0||n;return n=f,i=d.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=r.get(d);if(!n||p===null||p.length===0||s&&!m)s?h(null):c();else{let y=s?0:i,w=y*4,v=g.clippingState||null;l.value=v,v=h(p,f,w,u);for(let b=0;b!==w;++b)v[b]=t[b];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,f,u,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=u+_*4,y=f.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,v=u;w!==_;++w,v+=4)o.copy(d[w]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function ux(r,e,t){return new ac(r,{minFilter:qr,generateMipmaps:e,type:xi,colorSpace:gl,depthBuffer:t})}function lc(r,e,t){return new ri({name:r,uniforms:e,vertexShader:rt.cube_vert,fragmentShader:t,side:Ni,blending:Xr,depthTest:!1,depthWrite:!1})}function Dw(){return lc("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dx}u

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
	`)}function Nw(){return lc("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Nx}},`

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
	`)}function Fw(){return lc("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rw}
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
	`)}function fx(){return lc("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dx(){return lc("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Uw(r){let e=new WeakMap,t=new WeakMap,i=null;function n(f,u=!1){return f==null?null:u?o(f):s(f)}function s(f){if(f&&f.isTexture){let u=f.mapping;if(u===xu||u===vu)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new ac(p.height);return _.fromEquirectangularTexture(r,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===xu||u===vu,_=u===ro||u===ha;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return i===null&&(i=new cf(r)),m=p?i.fromEquirectangular(f,m):i.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return p&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new cf(r)),m=p?i.fromEquirectangular(f):i.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===xu?f.mapping=ro:u===vu&&(f.mapping=ha),f}function l(f){let u=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function Ow(r){let e={};function t(i){if(e[i]!==void 0)return e[i];let n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let n=t(i);return n===null&&fl("WebGLRenderer: "+i+" extension not supported."),n}}}function Bw(r,e,t,i){let n={},s=new WeakMap,o=new FinalizationRegistry(p=>delete n[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete n[p.id],o.unregister(p);let _=s.get(p);_&&(e.remove(_),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return n[_.id]!==void 0||(_.addEventListener("dispose",a),n[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function h(p){let _=p.attributes;for(let m in _)e.update(_[m],r.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Tl:wl,v=new w(Math.ceil(y/3)*6,1),b=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,C=0;M<y;M+=3){let A=x[M+0],D=x[M+1],I=x[M+2];b[C++]=A,b[C++]=D,b[C++]=D,b[C++]=I,b[C++]=I,b[C++]=A}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let C=x+0,A=x+1,D=x+2;b[M++]=C,b[M++]=A,b[M++]=A,b[M++]=D,b[M++]=D,b[M++]=C}}v.version=g;let E=s.get(p);E&&e.remove(E),s.set(p,v)}function f(p){let _=s.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return s.get(p)}function u(){for(let p in n){let _=n[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function zw(r,e,t){let i;function n(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(i,f,s,d*o),t.update(f,i,1)}function c(d,f,u){u!==0&&(r.drawElementsInstanced(i,f,s,d*o,u),t.update(f,i,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,u);let _=0;for(let m=0;m<u;m++)_+=f[m];t.update(_,i,1)}this.setMode=n,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function kw(r){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:Ze("WebGLInfo: Unknown draw mode:",o);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Hw(r,e,t){let i=new WeakMap,n=new Ot;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(a);if(f===void 0||f.count!==d){let C=function(){x.dispose(),i.delete(a),a.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let v=a.attributes.position.count*w,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*d),x=new yl(E,v,b,d);x.type=Hn,x.needsUpdate=!0;let M=w*4;for(let A=0;A<d;A++){let D=m[A],I=g[A],O=y[A],L=v*b*4*A;for(let k=0;k<D.count;k++){let V=k*M;u===!0&&(n.fromBufferAttribute(D,k),E[L+V+0]=n.x,E[L+V+1]=n.y,E[L+V+2]=n.z,E[L+V+3]=0),p===!0&&(n.fromBufferAttribute(I,k),E[L+V+4]=n.x,E[L+V+5]=n.y,E[L+V+6]=n.z,E[L+V+7]=0),_===!0&&(n.fromBufferAttribute(O,k),E[L+V+8]=n.x,E[L+V+9]=n.y,E[L+V+10]=n.z,E[L+V+11]=O.itemSize===4?n.w:1)}}f={count:d,texture:x,size:new Pe(v,b)},i.set(a,f),a.addEventListener("dispose",C)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let u=0;for(let _=0;_<c.length;_++)u+=c[_];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(r,"morphTargetBaseInfluence",p),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",f.size)}return{update:s}}function Vw(r,e,t,i,n){let s=new WeakMap;function o(c){let h=n.render.frame,d=c.geometry,f=e.get(c,d);if(s.get(f)!==h&&(e.update(f),s.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return f}function a(){s=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function Ww(r,e,t,i,n,s){let o=new li(e,t,{type:r,depthBuffer:n,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new Ci;h.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ut([0,2,0,0,2,0],2));let d=new sa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new kt(h,d),u=new js(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,y=null,w=[],v=!1;this.setSize=function(b,E){o.setSize(b,E),a!==null&&a.setSize(b,E),l!==null&&l.setSize(b,E);for(let x=0;x<w.length;x++){let M=w[x];M.setSize&&M.setSize(b,E)}},this.setEffects=function(b){w=b,v=w.length>0&&w[0].isRenderPass===!0;let E=o.width,x=o.height;w.length>0&&a===null&&(a=new li(E,x,{type:xi,depthBuffer:!1,stencilBuffer:!1}),l=new li(E,x,{type:xi,depthBuffer:!1,stencilBuffer:!1}));let M=n===!0&&w.some(C=>C.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new Wr(E,x),s===!0&&(c.format=Yr,c.type=so)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let C=0;C<w.length;C++){let A=w[C];A.setSize&&A.setSize(E,x),M&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(b,E){if(m||b.toneMapping===_r&&w.length===0)return!1;if(y=E,E!==null){let x=E.width,M=E.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return v===!1&&b.setRenderTarget(o),g=b.toneMapping,b.toneMapping=_r,!0},this.hasRenderPass=function(){return v},this.end=function(b,E){b.toneMapping=g,m=!0;let x=o,M=a;for(let C=0;C<w.length;C++){let A=w[C];A.enabled!==!1&&(A.render(b,M,x,E),A.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==b.outputColorSpace||_!==b.toneMapping){p=b.outputColorSpace,_=b.toneMapping,d.defines={},ht.getTransfer(p)===wt&&(d.defines.SRGB_TRANSFER="");let C=Gw[_];C&&(d.defines[C]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,b.setRenderTarget(y),b.render(f,u),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function da(r,e,t){let i=r[0];if(i<=0||i>0)return r;let n=e*t,s=px[n];if(s===void 0&&(s=new Float32Array(n),px[n]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function vi(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function yi(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function uf(r,e){let t=mx[e];t===void 0&&(t=new Int32Array(e),mx[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Xw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function qw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2fv(this.addr,e),yi(t,e)}}function Yw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vi(t,e))return;r.uniform3fv(this.addr,e),yi(t,e)}}function Zw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4fv(this.addr,e),yi(t,e)}}function Jw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;xx.set(i),r.uniformMatrix2fv(this.addr,!1,xx),yi(t,i)}}function $w(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;_x.set(i),r.uniformMatrix3fv(this.addr,!1,_x),yi(t,i)}}function Kw(r,e){let t=this.cache,i=e.elements;if(i===void 0){if(vi(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),yi(t,e)}else{if(vi(t,i))return;gx.set(i),r.uniformMatrix4fv(this.addr,!1,gx),yi(t,i)}}function Qw(r,e){let t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function jw(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2iv(this.addr,e),yi(t,e)}}function eT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;r.uniform3iv(this.addr,e),yi(t,e)}}function tT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4iv(this.addr,e),yi(t,e)}}function iT(r,e){let t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function nT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vi(t,e))return;r.uniform2uiv(this.addr,e),yi(t,e)}}function rT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vi(t,e))return;r.uniform3uiv(this.addr,e),yi(t,e)}}function sT(r,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vi(t,e))return;r.uniform4uiv(this.addr,e),yi(t,e)}}function ff(r){return r.version===0&&(r.compareFunction=Fp,r.needsUpdate=!0),r}function oT(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_2D_SHADOW?s=ff(Ux):s=Fx,t.setTexture2D(e||s,n)}function aT(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||zx,n)}function lT(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let s;this.type===r.SAMPLER_CUBE_SHADOW?s=ff(Ox):s=kx,t.setTextureCube(e||s,n)}function cT(r,e,t){let i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Bx,n)}function hT(r){switch(r){case 5126:return Xw;case 35664:return qw;case 35665:return Yw;case 35666:return Zw;case 35674:return Jw;case 35675:return $w;case 35676:return Kw;case 5124:case 35670:return Qw;case 35667:case 35671:return jw;case 35668:case 35672:return eT;case 35669:case 35673:return tT;case 5125:return iT;case 36294:return nT;case 36295:return rT;case 36296:return sT;case 35678:case 36198:case 36298:case 36306:case 35682:return oT;case 35679:case 36299:case 36307:return aT;case 35680:case 36300:case 36308:case 36293:return lT;case 36289:case 36303:case 36311:case 36292:return cT}}function uT(r,e){r.uniform1fv(this.addr,e)}function fT(r,e){let t=da(e,this.size,2);r.uniform2fv(this.addr,t)}function dT(r,e){let t=da(e,this.size,3);r.uniform3fv(this.addr,t)}function pT(r,e){let t=da(e,this.size,4);r.uniform4fv(this.addr,t)}function mT(r,e){let t=da(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function gT(r,e){let t=da(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function _T(r,e){let t=da(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function xT(r,e){r.uniform1iv(this.addr,e)}function vT(r,e){r.uniform2iv(this.addr,e)}function yT(r,e){r.uniform3iv(this.addr,e)}function ST(r,e){r.uniform4iv(this.addr,e)}function MT(r,e){r.uniform1uiv(this.addr,e)}function bT(r,e){r.uniform2uiv(this.addr,e)}function wT(r,e){r.uniform3uiv(this.addr,e)}function TT(r,e){r.uniform4uiv(this.addr,e)}function ET(r,e,t){let i=this.cache,n=e.length,s=uf(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));let o;this.type===r.SAMPLER_2D_SHADOW?o=ff(Ux):o=Fx;for(let a=0;a!==n;++a)t.setTexture2D(e[a]||o,s[a])}function AT(r,e,t){let i=this.cache,n=e.length,s=uf(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));for(let o=0;o!==n;++o)t.setTexture3D(e[o]||zx,s[o])}function CT(r,e,t){let i=this.cache,n=e.length,s=uf(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));let o;this.type===r.SAMPLER_CUBE_SHADOW?o=ff(Ox):o=kx;for(let a=0;a!==n;++a)t.setTextureCube(e[a]||o,s[a])}function RT(r,e,t){let i=this.cache,n=e.length,s=uf(t,n);vi(i,s)||(r.uniform1iv(this.addr,s),yi(i,s));for(let o=0;o!==n;++o)t.setTexture2DArray(e[o]||Bx,s[o])}function PT(r){switch(r){case 5126:return uT;case 35664:return fT;case 35665:return dT;case 35666:return pT;case 35674:return mT;case 35675:return gT;case 35676:return _T;case 5124:case 35670:return xT;case 35667:case 35671:return vT;case 35668:case 35672:return yT;case 35669:case 35673:return ST;case 5125:return MT;case 36294:return bT;case 36295:return wT;case 36296:return TT;case 35678:case 36198:case 36298:case 36306:case 35682:return ET;case 35679:case 36299:case 36307:return AT;case 35680:case 36300:case 36308:case 36293:return CT;case 36289:case 36303:case 36311:case 36292:return RT}}function vx(r,e){r.seq.push(e),r.map[e.id]=e}function IT(r,e,t){let i=r.name,n=i.length;for(Jp.lastIndex=0;;){let s=Jp.exec(i),o=Jp.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===n){vx(t,c===void 0?new Kp(a,r,e):new Qp(a,r,e));break}else{let d=t.map[a];d===void 0&&(d=new jp(a),vx(t,d)),t=d}}}function yx(r,e,t){let i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}function NT(r,e){let t=r.split(`
`),i=[],n=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=n;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}function FT(r){ht._getMatrix(Sx,ht.workingColorSpace,r);let e=`mat3( ${Sx.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(r)){case _l:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return We("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Mx(r,e,t){let i=r.getShaderParameter(e,r.COMPILE_STATUS),s=(r.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+NT(r.getShaderSource(e),a)}else return s}function UT(r,e){let t=FT(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function BT(r,e){let t=OT[e];return t===void 0?(We("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function zT(){ht.getLuminanceCoefficients(lf);let r=lf.x.toFixed(4),e=lf.y.toFixed(4),t=lf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kT(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oc).join(`
`)}function HT(r){let e=[];for(let t in r){let i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function VT(r,e){let t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let s=r.getActiveAttrib(e,n),o=s.name,a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function oc(r){return r!==""}function bx(r,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function wx(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function em(r){return r.replace(GT,WT)}function WT(r,e){let t=rt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return em(t)}function Tx(r){return r.replace(XT,qT)}function qT(r,e,t,i){let n="";for(let s=parseInt(e);s<parseInt(t);s++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return n}function Ex(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function ZT(r){return YT[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function $T(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":JT[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}function QT(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":KT[r.combine]||"ENVMAP_BLENDING_NONE"}function jT(r,e,t,i){let n=r.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=ZT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$T(t),d=QT(t),f=kT(t),u=HT(s),p=n.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(oc).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(oc).join(`
`),m.length>0&&(m+=`
`)):(_=[Ex(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oc).join(`
`),m=[Ex(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_r?"#define TONE_MAPPING":"",t.toneMapping!==_r?rt.tonemapping_pars_fragment:"",t.toneMapping!==_r?BT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,UT("linearToOutputTexel",t.outputColorSpace),zT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oc).join(`
`)),o=em(o),o=bx(o,t),o=wx(o,t),a=em(a),a=bx(a,t),a=wx(a,t),o=Tx(o),a=Tx(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Op?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Op?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,w=g+m+a,v=yx(n,n.VERTEX_SHADER,y),b=yx(n,n.FRAGMENT_SHADER,w);n.attachShader(p,v),n.attachShader(p,b),t.index0AttributeName!==void 0?n.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function E(A){if(r.debug.checkShaderErrors){let D=n.getProgramInfoLog(p)||"",I=n.getShaderInfoLog(v)||"",O=n.getShaderInfoLog(b)||"",L=D.trim(),k=I.trim(),V=O.trim(),B=!0,Q=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if(B=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,p,v,b);else{let q=Mx(n,v,"vertex"),R=Mx(n,b,"fragment");Ze("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+q+`
`+R)}else L!==""?We("WebGLProgram: Program Info Log:",L):(k===""||V==="")&&(Q=!1);Q&&(A.diagnostics={runnable:B,programLog:L,vertexShader:{log:k,prefix:_},fragmentShader:{log:V,prefix:m}})}n.deleteShader(v),n.deleteShader(b),x=new fa(n,p),M=VT(n,p)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(p,LT)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=DT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}function tE(r){return r===ys||r===nc||r===rc}function iE(r,e,t,i,n,s){let o=new Sl,a=new tm,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,C,A,D,I){let O=A.fog,L=D.geometry,k=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?A.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,B=e.get(x.envMap||k,V),Q=f[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&We("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let R=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,$=R!==void 0?R.length:0,ge=0;L.morphAttributes.position!==void 0&&(ge=1),L.morphAttributes.normal!==void 0&&(ge=2),L.morphAttributes.color!==void 0&&(ge=3);let Ae,J,he,be;if(Q){let ie=vr[Q];Ae=ie.vertexShader,J=ie.fragmentShader}else{Ae=x.vertexShader,J=x.fragmentShader;let ie=a.getVertexShaderStage(x),Ce=a.getFragmentShaderStage(x);a.update(x,ie,Ce),he=ie.id,be=Ce.id}let Ee=r.getRenderTarget(),le=r.state.buffers.depth.getReversed(),Oe=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,Le=!!x.map,$e=!!x.matcap,Ne=!!B,Be=Ne&&B.isPMREMTexture===!0,ut=!!x.aoMap,st=!!x.lightMap,K=!!x.bumpMap&&x.wireframe===!1,Ve=!!x.normalMap,Dt=!!x.displacementMap,mt=!!x.emissiveMap,je=!!x.metalnessMap,qt=!!x.roughnessMap,Yt=x.anisotropy>0,H=x.clearcoat>0,St=x.diffuseRoughness>0,ct=x.dispersion>0,qe=x.retroreflectivity>0,me=x.iridescence>0,et=x.sheen>0,Ue=x.transmission>0,Ge=Yt&&!!x.anisotropyMap,P=H&&!!x.clearcoatMap,T=H&&!!x.clearcoatNormalMap,Y=H&&!!x.clearcoatRoughnessMap,ae=St&&!!x.diffuseRoughnessMap,re=me&&!!x.iridescenceMap,_e=me&&!!x.iridescenceThicknessMap,Se=et&&!!x.sheenColorMap,Z=et&&!!x.sheenRoughnessMap,te=!!x.specularMap,pe=!!x.specularColorMap,F=!!x.specularIntensityMap,ee=Ue&&!!x.transmissionMap,j=Ue&&!!x.thicknessMap,xe=!!x.gradientMap,fe=!!x.alphaMap,ve=x.alphaTest>0,ue=!!x.alphaHash,Me=!!x.extensions,se=_r;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(se=r.toneMapping);let ne=Be?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,we={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Ae,fragmentShader:J,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:be,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:Oe,instancingColor:Oe&&D.instanceColor!==null,instancingMorph:Oe&&D.morphTexture!==null,outputColorSpace:Ee===null?r.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:ht.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Le,matcap:$e,envMap:Ne,envMapMode:Ne&&B.mapping,envMapPMREM:Be,envMapMaxLod:Be?ne.length-1:null,envMapSize:Be?ne[0].width:null,aoMap:ut,lightMap:st,bumpMap:K,normalMap:Ve,displacementMap:Dt,emissiveMap:mt,normalMapObjectSpace:Ve&&x.normalMapType===q_,normalMapTangentSpace:Ve&&x.normalMapType===sf,packedNormalMap:Ve&&x.normalMapType===sf&&tE(x.normalMap.format),metalnessMap:je,roughnessMap:qt,anisotropy:Yt,anisotropyMap:Ge,clearcoat:H,clearcoatMap:P,clearcoatNormalMap:T,clearcoatRoughnessMap:Y,diffuseRoughness:St,diffuseRoughnessMap:ae,dispersion:ct,retroreflection:qe,iridescence:me,iridescenceMap:re,iridescenceThicknessMap:_e,sheen:et,sheenColorMap:Se,sheenRoughnessMap:Z,specularMap:te,specularColorMap:pe,specularIntensityMap:F,transmission:Ue,transmissionMap:ee,thicknessMap:j,gradientMap:xe,opaque:x.transparent===!1&&x.blending===ca&&x.alphaToCoverage===!1,alphaMap:fe,alphaTest:ve,alphaHash:ue,combine:x.combine,mapUv:Le&&u(x.map.channel),aoMapUv:ut&&u(x.aoMap.channel),lightMapUv:st&&u(x.lightMap.channel),bumpMapUv:K&&u(x.bumpMap.channel),normalMapUv:Ve&&u(x.normalMap.channel),displacementMapUv:Dt&&u(x.displacementMap.channel),emissiveMapUv:mt&&u(x.emissiveMap.channel),metalnessMapUv:je&&u(x.metalnessMap.channel),roughnessMapUv:qt&&u(x.roughnessMap.channel),anisotropyMapUv:Ge&&u(x.anisotropyMap.channel),clearcoatMapUv:P&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:re&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Z&&u(x.sheenRoughnessMap.channel),specularMapUv:te&&u(x.specularMap.channel),specularColorMapUv:pe&&u(x.specularColorMap.channel),specularIntensityMapUv:F&&u(x.specularIntensityMap.channel),transmissionMapUv:ee&&u(x.transmissionMap.channel),thicknessMapUv:j&&u(x.thicknessMap.channel),alphaMapUv:fe&&u(x.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Ve||Yt),vertexNormals:!!L.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!L.attributes.uv&&(Le||fe),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||L.attributes.normal===void 0&&Ve===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:le,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ge,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:I.filter(ie=>ie.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:se,decodeVideoTexture:Le&&x.map.isVideoTexture===!0&&ht.getTransfer(x.map.colorSpace)===wt,decodeVideoTextureEmissive:mt&&x.emissiveMap.isVideoTexture===!0&&ht.getTransfer(x.emissiveMap.colorSpace)===wt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===kn,flipSided:x.side===Ni,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&x.extensions.multiDraw===!0||Tt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)M.push(C),M.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x),M.push(r.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],C;if(M){let A=vr[M];C=Vn.clone(A.uniforms)}else C=x.uniforms;return C}function w(x,M){let C=h.get(M);return C!==void 0?++C.usedTimes:(C=new jT(r,M,x,n),c.push(C),h.set(M,C)),C}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){a.remove(x)}function E(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:E}}function nE(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function i(o){r.delete(o)}function n(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:s}}function rE(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Ax(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Cx(){let r=[],e=0,t=[],i=[],n=[];function s(){e=0,t.length=0,i.length=0,n.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,_,m,g){let y=r[e];return y===void 0?(y={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},r[e]=y):(y.id=f.id,y.object=f,y.geometry=u,y.material=p,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),e++,y}function l(f,u,p,_,m,g,y){y.reversedDepth===!0&&(m=-m);let w=a(f,u,p,_,m,g);p.transmission>0?i.push(w):p.transparent===!0?n.push(w):t.push(w)}function c(f,u,p,_,m,g){let y=a(f,u,p,_,m,g);p.transmission>0?i.unshift(y):p.transparent===!0?n.unshift(y):t.unshift(y)}function h(f,u){t.length>1&&t.sort(f||rE),i.length>1&&i.sort(u||Ax),n.length>1&&n.sort(u||Ax)}function d(){for(let f=e,u=r.length;f<u;f++){let p=r[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:n,init:s,push:l,unshift:c,finish:d,sort:h}}function sE(){let r=new WeakMap;function e(i,n){let s=r.get(i),o;return s===void 0?(o=new Cx,r.set(i,[o])):n>=s.length?(o=new Cx,s.push(o)):o=s[n],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function oE(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ie};break;case"SpotLight":t={position:new U,direction:new U,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new U,halfWidth:new U,halfHeight:new U};break}return r[e.id]=t,t}}}function aE(){let r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}function cE(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function hE(r){let e=new oE,t=aE(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,s=new pt,o=new pt;function a(c){let h=0,d=0,f=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let u=0,p=0,_=0,m=0,g=0,y=0,w=0,v=0,b=0,E=0,x=0,M=0,C=0,A=0;c.sort(cE);for(let I=0,O=c.length;I<O;I++){let L=c[I],k=L.color,V=L.intensity,B=L.distance,Q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ys?Q=L.shadow.map.texture:Q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=k.r*V,d+=k.g*V,f+=k.b*V;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],V);A++}else if(L.isSunLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let R=L.shadow,$=t.get(L);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),i.sunShadow[p]=$,i.sunShadowMap[p]=Q;let ge=R.getViewportCount();for(let Ae=0;Ae<ge;Ae++)i.sunShadowMatrix[_+Ae]=R.getMatrix(Ae),i.sunShadowCascade[_+Ae]=R._cascadeData[Ae];_+=ge,p++}i.sun[u]=q,u++}else if(L.isDirectionalLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let R=L.shadow,$=t.get(L);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,i.directionalShadow[m]=$,i.directionalShadowMap[m]=Q,i.directionalShadowMatrix[m]=L.shadow.matrix,b++}i.directional[m]=q,m++}else if(L.isSpotLight){let q=e.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(k).multiplyScalar(V),q.distance=B,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[y]=q;let R=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,R.updateMatrices(L),L.castShadow&&C++),i.spotLightMatrix[y]=R.matrix,L.castShadow){let $=t.get(L);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,i.spotShadow[y]=$,i.spotShadowMap[y]=Q,x++}y++}else if(L.isRectAreaLight){let q=e.get(L);q.color.copy(k).multiplyScalar(V),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[w]=q,w++}else if(L.isPointLight){let q=e.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){let R=L.shadow,$=t.get(L);$.shadowIntensity=R.intensity,$.shadowBias=R.bias,$.shadowNormalBias=R.normalBias,$.shadowRadius=R.radius,$.shadowMapSize=R.mapSize,$.shadowCameraNear=R.camera.near,$.shadowCameraFar=R.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=Q,i.pointShadowMatrix[g]=L.shadow.matrix,E++}i.point[g]=q,g++}else if(L.isHemisphereLight){let q=e.get(L);q.skyColor.copy(L.color).multiplyScalar(V),q.groundColor.copy(L.groundColor).multiplyScalar(V),i.hemi[v]=q,v++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let D=i.hash;(D.sunLength!==u||D.directionalLength!==m||D.pointLength!==g||D.spotLength!==y||D.rectAreaLength!==w||D.hemiLength!==v||D.numSunShadows!==p||D.numDirectionalShadows!==b||D.numPointShadows!==E||D.numSpotShadows!==x||D.numSpotMaps!==M||D.numLightProbes!==A)&&(i.sun.length=u,i.directional.length=m,i.spot.length=y,i.rectArea.length=w,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+M-C,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=C,i.numLightProbes=A,D.sunLength=u,D.directionalLength=m,D.pointLength=g,D.spotLength=y,D.rectAreaLength=w,D.hemiLength=v,D.numSunShadows=p,D.numDirectionalShadows=b,D.numPointShadows=E,D.numSpotShadows=x,D.numSpotMaps=M,D.numLightProbes=A,i.version=lE++)}function l(c,h){let d=0,f=0,u=0,p=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){let v=c[y];if(v.isSunLight){let b=i.sun[d];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),d++}else if(v.isDirectionalLight){let b=i.directional[f];b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),f++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),n.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(n),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=i.rectArea[_];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),o.identity(),s.copy(v.matrixWorld),s.premultiply(g),o.extractRotation(s),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let b=i.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:i}}function Rx(r){let e=new hE(r),t=[],i=[],n=[];function s(d){h.camera=d,t.length=0,i.length=0,n.length=0}function o(d){d.isLightProbeGrid?n.push(d):t.push(d)}function a(d){i.push(d)}function l(){e.setup(t),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function uE(r){let e=new WeakMap;function t(n,s=0){let o=e.get(n),a;return o===void 0?(a=new Rx(r),e.set(n,[a])):s>=o.length?(a=new Rx(r),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}function gE(r,e,t){let i=new gs,n=new Pe,s=new Pe,o=new Ot,a=new ru,l=new su,c={},h=t.maxTextureSize,d={[gr]:Ni,[Ni]:gr,[kn]:kn},f=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:fE,fragmentShader:dE}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ci;p.setAttribute("position",new mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new kt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=eo;let g=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===b_&&(We("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=eo);let C=r.getRenderTarget(),A=r.getActiveCubeFace(),D=r.getActiveMipmapLevel(),I=r.state;I.setBlending(Xr),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let O=g!==this.type;O&&x.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(k=>k.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,k=E.length;L<k;L++){let V=E[L],B=V.shadow;if(B===void 0){We("WebGLShadowMap:",V,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;n.copy(B.mapSize);let Q=B.getFrameExtents();n.multiply(Q),s.copy(B.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(s.x=Math.floor(h/Q.x),n.x=s.x*Q.x,B.mapSize.x=s.x),n.y>h&&(s.y=Math.floor(h/Q.y),n.y=s.y*Q.y,B.mapSize.y=s.y));let q=r.state.buffers.depth.getReversed();if(B.camera._reversedDepth=q,B.map===null||O===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===la){if(V.isPointLight){We("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new li(n.x,n.y,{format:ys,type:xi,minFilter:an,magFilter:an,generateMipmaps:!1}),B.map.texture.name=V.name+".shadowMap",B.map.depthTexture=new Wr(n.x,n.y,Hn),B.map.depthTexture.name=V.name+".shadowMapDepth",B.map.depthTexture.format=Hr,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ei,B.map.depthTexture.magFilter=Ei}else V.isPointLight?(B.map=new ac(n.x),B.map.depthTexture=new Nl(n.x,er)):(B.map=new li(n.x,n.y),B.map.depthTexture=new Wr(n.x,n.y,er)),B.map.depthTexture.name=V.name+".shadowMap",B.map.depthTexture.format=Hr,this.type===eo?(B.map.depthTexture.compareFunction=q?Np:Dp,B.map.depthTexture.minFilter=an,B.map.depthTexture.magFilter=an):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Ei,B.map.depthTexture.magFilter=Ei);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==n.x||B.map.height!==n.y)&&B.map.setSize(n.x,n.y);let R=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();V.isPointLight!==!0&&B.updateMatrices(V,M);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let ge=0;ge<R;ge++){let Ae=B.getCamera(ge);if(V.isPointLight){let J=B.camera,he=B.matrix,be=V.distance||J.far;be!==J.far&&(J.far=be,J.updateProjectionMatrix()),sc.setFromMatrixPosition(V.matrixWorld),J.position.copy(sc),$p.copy(J.position),$p.add(pE[ge]),J.up.copy(mE[ge]),J.lookAt($p),J.updateMatrixWorld(),he.makeTranslation(-sc.x,-sc.y,-sc.z),Px.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(Px,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)r.setRenderTarget(B.map,ge),r.clear();else{ge===0&&(r.setRenderTarget(B.map),r.clear());let J=B.getViewport(ge);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),I.viewport(o)}i=B.getFrustum(ge),v(x,M,Ae,V,$,this.type)}B.isPointLightShadow!==!0&&this.type===la&&y(B,M),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,r.setRenderTarget(C,A,D)};function y(E,x){let M=e.update(_);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null?E.mapPass=new li(n.x,n.y,{format:ys,type:xi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(x,null,M,f,_,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(x,null,M,u,_,null)}function w(E,x,M,C){let A=null,D=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=M.isPointLight===!0?l:a,r.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let I=A.uuid,O=x.uuid,L=c[I];L===void 0&&(L={},c[I]=L);let k=L[O];k===void 0&&(k=A.clone(),L[O]=k,x.addEventListener("dispose",b)),A=k}if(A.visible=x.visible,A.wireframe=x.wireframe,C===la?A.side=x.shadowSide!==null?x.shadowSide:x.side:A.side=x.shadowSide!==null?x.shadowSide:d[x.side],A.alphaMap=x.alphaMap,A.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,A.map=x.map,A.clipShadows=x.clipShadows,A.clippingPlanes=x.clippingPlanes,A.clipIntersection=x.clipIntersection,A.displacementMap=x.displacementMap,A.displacementScale=x.displacementScale,A.displacementBias=x.displacementBias,A.wireframeLinewidth=x.wireframeLinewidth,A.linewidth=x.linewidth,M.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let I=r.properties.get(A);I.light=M}return A}function v(E,x,M,C,A,D){if(E.visible===!1)return;if(E.layers.test(A)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&D===la)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let L=e.update(E),k=E.material;if(Array.isArray(k)){let V=L.groups;for(let B=0,Q=V.length;B<Q;B++){let q=V[B],R=k[q.materialIndex];if(R&&R.visible){let $=w(E,R,C,D);E.onBeforeShadow(r,E,x,M,L,$,q),r.renderBufferDirect(M,null,L,$,E,q),E.onAfterShadow(r,E,x,M,L,$,q)}}}else if(k.visible){let V=w(E,k,C,D);E.onBeforeShadow(r,E,x,M,L,V,null),r.renderBufferDirect(M,null,L,V,E,null),E.onAfterShadow(r,E,x,M,L,V,null)}}let O=E.children;for(let L=0,k=O.length;L<k;L++)v(O[L],x,M,C,A,D)}function b(E){E.target.removeEventListener("dispose",b);for(let M in c){let C=c[M],A=E.target.uuid;A in C&&(C[A].dispose(),delete C[A])}}}function _E(r,e){function t(){let F=!1,ee=new Ot,j=null,xe=new Ot(0,0,0,0);return{setMask:function(fe){j!==fe&&!F&&(r.colorMask(fe,fe,fe,fe),j=fe)},setLocked:function(fe){F=fe},setClear:function(fe,ve,ue,Me,se){se===!0&&(fe*=Me,ve*=Me,ue*=Me),ee.set(fe,ve,ue,Me),xe.equals(ee)===!1&&(r.clearColor(fe,ve,ue,Me),xe.copy(ee))},reset:function(){F=!1,j=null,xe.set(-1,0,0,0)}}}function i(){let F=!1,ee=!1,j=null,xe=null,fe=null;return{setReversed:function(ve){if(ee!==ve){let ue=e.get("EXT_clip_control");ve?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),ee=ve;let Me=fe;fe=null,this.setClear(Me)}},getReversed:function(){return ee},setTest:function(ve){ve?le(r.DEPTH_TEST):Oe(r.DEPTH_TEST)},setMask:function(ve){j!==ve&&!F&&(r.depthMask(ve),j=ve)},setFunc:function(ve){if(ee&&(ve=ix[ve]),xe!==ve){switch(ve){case Dh:r.depthFunc(r.NEVER);break;case Nh:r.depthFunc(r.ALWAYS);break;case Fh:r.depthFunc(r.LESS);break;case Ko:r.depthFunc(r.LEQUAL);break;case Uh:r.depthFunc(r.EQUAL);break;case Oh:r.depthFunc(r.GEQUAL);break;case Bh:r.depthFunc(r.GREATER);break;case zh:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}xe=ve}},setLocked:function(ve){F=ve},setClear:function(ve){fe!==ve&&(fe=ve,ee&&(ve=1-ve),r.clearDepth(ve))},reset:function(){F=!1,j=null,xe=null,fe=null,ee=!1}}}function n(){let F=!1,ee=null,j=null,xe=null,fe=null,ve=null,ue=null,Me=null,se=null;return{setTest:function(ne){F||(ne?le(r.STENCIL_TEST):Oe(r.STENCIL_TEST))},setMask:function(ne){ee!==ne&&!F&&(r.stencilMask(ne),ee=ne)},setFunc:function(ne,we,ie){(j!==ne||xe!==we||fe!==ie)&&(r.stencilFunc(ne,we,ie),j=ne,xe=we,fe=ie)},setOp:function(ne,we,ie){(ve!==ne||ue!==we||Me!==ie)&&(r.stencilOp(ne,we,ie),ve=ne,ue=we,Me=ie)},setLocked:function(ne){F=ne},setClear:function(ne){se!==ne&&(r.clearStencil(ne),se=ne)},reset:function(){F=!1,ee=null,j=null,xe=null,fe=null,ve=null,ue=null,Me=null,se=null}}}let s=new t,o=new i,a=new n,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,b=null,E=null,x=null,M=new Ie(0,0,0),C=0,A=!1,D=null,I=null,O=null,L=null,k=null,V=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Q=0,q=r.getParameter(r.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),B=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),B=Q>=2);let R=null,$={},ge=r.getParameter(r.SCISSOR_BOX),Ae=r.getParameter(r.VIEWPORT),J=new Ot().fromArray(ge),he=new Ot().fromArray(Ae);function be(F,ee,j,xe){let fe=new Uint8Array(4),ve=r.createTexture();r.bindTexture(F,ve),r.texParameteri(F,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(F,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let ue=0;ue<j;ue++)F===r.TEXTURE_3D||F===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,xe,0,r.RGBA,r.UNSIGNED_BYTE,fe):r.texImage2D(ee+ue,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,fe);return ve}let Ee={};Ee[r.TEXTURE_2D]=be(r.TEXTURE_2D,r.TEXTURE_2D,1),Ee[r.TEXTURE_CUBE_MAP]=be(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[r.TEXTURE_2D_ARRAY]=be(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Ee[r.TEXTURE_3D]=be(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),le(r.DEPTH_TEST),o.setFunc(Ko),K(!1),Ve(yp),le(r.CULL_FACE),ut(Xr);function le(F){h[F]!==!0&&(r.enable(F),h[F]=!0)}function Oe(F){h[F]!==!1&&(r.disable(F),h[F]=!1)}function Tt(F,ee){return f[F]!==ee?(r.bindFramebuffer(F,ee),f[F]=ee,F===r.DRAW_FRAMEBUFFER&&(f[r.FRAMEBUFFER]=ee),F===r.FRAMEBUFFER&&(f[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function Le(F,ee){let j=p,xe=!1;if(F){j=u.get(ee),j===void 0&&(j=[],u.set(ee,j));let fe=F.textures;if(j.length!==fe.length||j[0]!==r.COLOR_ATTACHMENT0){for(let ve=0,ue=fe.length;ve<ue;ve++)j[ve]=r.COLOR_ATTACHMENT0+ve;j.length=fe.length,xe=!0}}else j[0]!==r.BACK&&(j[0]=r.BACK,xe=!0);xe&&r.drawBuffers(j)}function $e(F){return _!==F?(r.useProgram(F),_=F,!0):!1}let Ne={[io]:r.FUNC_ADD,[T_]:r.FUNC_SUBTRACT,[E_]:r.FUNC_REVERSE_SUBTRACT};Ne[A_]=r.MIN,Ne[C_]=r.MAX;let Be={[R_]:r.ZERO,[P_]:r.ONE,[I_]:r.SRC_COLOR,[bp]:r.SRC_ALPHA,[O_]:r.SRC_ALPHA_SATURATE,[F_]:r.DST_COLOR,[D_]:r.DST_ALPHA,[L_]:r.ONE_MINUS_SRC_COLOR,[wp]:r.ONE_MINUS_SRC_ALPHA,[U_]:r.ONE_MINUS_DST_COLOR,[N_]:r.ONE_MINUS_DST_ALPHA,[B_]:r.CONSTANT_COLOR,[z_]:r.ONE_MINUS_CONSTANT_COLOR,[k_]:r.CONSTANT_ALPHA,[H_]:r.ONE_MINUS_CONSTANT_ALPHA};function ut(F,ee,j,xe,fe,ve,ue,Me,se,ne){if(F===Xr){m===!0&&(Oe(r.BLEND),m=!1);return}if(m===!1&&(le(r.BLEND),m=!0),F!==w_){if(F!==g||ne!==A){if((y!==io||b!==io)&&(r.blendEquation(r.FUNC_ADD),y=io,b=io),ne)switch(F){case ca:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case to:r.blendFunc(r.ONE,r.ONE);break;case Sp:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Mp:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Ze("WebGLState: Invalid blending: ",F);break}else switch(F){case ca:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case to:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Sp:Ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mp:Ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ze("WebGLState: Invalid blending: ",F);break}w=null,v=null,E=null,x=null,M.set(0,0,0),C=0,g=F,A=ne}return}fe=fe||ee,ve=ve||j,ue=ue||xe,(ee!==y||fe!==b)&&(r.blendEquationSeparate(Ne[ee],Ne[fe]),y=ee,b=fe),(j!==w||xe!==v||ve!==E||ue!==x)&&(r.blendFuncSeparate(Be[j],Be[xe],Be[ve],Be[ue]),w=j,v=xe,E=ve,x=ue),(Me.equals(M)===!1||se!==C)&&(r.blendColor(Me.r,Me.g,Me.b,se),M.copy(Me),C=se),g=F,A=!1}function st(F,ee){F.side===kn?Oe(r.CULL_FACE):le(r.CULL_FACE);let j=F.side===Ni;ee&&(j=!j),K(j),F.blending===ca&&F.transparent===!1?ut(Xr):ut(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),s.setMask(F.colorWrite);let xe=F.stencilWrite;a.setTest(xe),xe&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),mt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?le(r.SAMPLE_ALPHA_TO_COVERAGE):Oe(r.SAMPLE_ALPHA_TO_COVERAGE)}function K(F){D!==F&&(F?r.frontFace(r.CW):r.frontFace(r.CCW),D=F)}function Ve(F){F!==S_?(le(r.CULL_FACE),F!==I&&(F===yp?r.cullFace(r.BACK):F===M_?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):Oe(r.CULL_FACE),I=F}function Dt(F){F!==O&&(B&&r.lineWidth(F),O=F)}function mt(F,ee,j){F?(le(r.POLYGON_OFFSET_FILL),(L!==ee||k!==j)&&(L=ee,k=j,o.getReversed()&&(ee=-ee,j=-j),r.polygonOffset(ee,j))):Oe(r.POLYGON_OFFSET_FILL)}function je(F){F?le(r.SCISSOR_TEST):Oe(r.SCISSOR_TEST)}function qt(F){F===void 0&&(F=r.TEXTURE0+V-1),R!==F&&(r.activeTexture(F),R=F)}function Yt(F,ee,j){j===void 0&&(R===null?j=r.TEXTURE0+V-1:j=R);let xe=$[j];xe===void 0&&(xe={type:void 0,texture:void 0},$[j]=xe),(xe.type!==F||xe.texture!==ee)&&(R!==j&&(r.activeTexture(j),R=j),r.bindTexture(F,ee||Ee[F]),xe.type=F,xe.texture=ee)}function H(){let F=$[R];F!==void 0&&F.type!==void 0&&(r.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function St(){try{r.compressedTexImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ct(){try{r.compressedTexImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function qe(){try{r.texSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function me(){try{r.texSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function et(){try{r.compressedTexSubImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ue(){try{r.compressedTexSubImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Ge(){try{r.texStorage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function P(){try{r.texStorage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function T(){try{r.texImage2D(...arguments)}catch(F){Ze("WebGLState:",F)}}function Y(){try{r.texImage3D(...arguments)}catch(F){Ze("WebGLState:",F)}}function ae(F){return d[F]!==void 0?d[F]:r.getParameter(F)}function re(F,ee){d[F]!==ee&&(r.pixelStorei(F,ee),d[F]=ee)}function _e(F){J.equals(F)===!1&&(r.scissor(F.x,F.y,F.z,F.w),J.copy(F))}function Se(F){he.equals(F)===!1&&(r.viewport(F.x,F.y,F.z,F.w),he.copy(F))}function Z(F,ee){let j=c.get(ee);j===void 0&&(j=new WeakMap,c.set(ee,j));let xe=j.get(F);xe===void 0&&(xe=r.getUniformBlockIndex(ee,F.name),r.uniformBlockBinding(ee,xe,xe),j.set(F,xe))}function te(F,ee,j){let fe=c.get(ee).get(F);l[fe]!==j&&(r.bindBufferBase(r.UNIFORM_BUFFER,fe,j),l[fe]=j)}function pe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),h={},d={},R=null,$={},f={},l={},u=new WeakMap,p=[],_=null,m=!1,g=null,y=null,w=null,v=null,b=null,E=null,x=null,M=new Ie(0,0,0),C=0,A=!1,D=null,I=null,O=null,L=null,k=null,J.set(0,0,r.canvas.width,r.canvas.height),he.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:le,disable:Oe,bindFramebuffer:Tt,drawBuffers:Le,useProgram:$e,setBlending:ut,setMaterial:st,setFlipSided:K,setCullFace:Ve,setLineWidth:Dt,setPolygonOffset:mt,setScissorTest:je,activeTexture:qt,bindTexture:Yt,unbindTexture:H,compressedTexImage2D:St,compressedTexImage3D:ct,texImage2D:T,texImage3D:Y,pixelStorei:re,getParameter:ae,updateUBOMapping:Z,uniformBlockBinding:te,texStorage2D:Ge,texStorage3D:P,texSubImage2D:qe,texSubImage3D:me,compressedTexSubImage2D:et,compressedTexSubImage3D:Ue,scissor:_e,viewport:Se,reset:pe}}function xE(r,e,t,i,n,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Pe,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,_=new FinalizationRegistry(P=>p.delete(P)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,T){return m?new OffscreenCanvas(P,T):xl("canvas")}function y(P,T,Y){let ae=1,re=Ge(P);if((re.width>Y||re.height>Y)&&(ae=Y/Math.max(re.width,re.height)),ae<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let _e=Math.floor(ae*re.width),Se=Math.floor(ae*re.height);f===void 0&&(f=g(_e,Se));let Z=T?g(_e,Se):f;return Z.width=_e,Z.height=Se,Z.getContext("2d").drawImage(P,0,0,_e,Se),We("WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+_e+"x"+Se+")."),Z}else return"data"in P&&We("WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),P;return P}function w(P){return P.generateMipmaps}function v(P){r.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function E(P,T,Y,ae,re,_e=!1){if(P!==null){if(r[P]!==void 0)return r[P];We("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Se;ae&&(Se=e.get("EXT_texture_norm16"),Se||We("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Z=T;if(T===r.RED&&(Y===r.FLOAT&&(Z=r.R32F),Y===r.HALF_FLOAT&&(Z=r.R16F),Y===r.UNSIGNED_BYTE&&(Z=r.R8),Y===r.UNSIGNED_SHORT&&Se&&(Z=Se.R16_EXT),Y===r.SHORT&&Se&&(Z=Se.R16_SNORM_EXT)),T===r.RED_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.R8UI),Y===r.UNSIGNED_SHORT&&(Z=r.R16UI),Y===r.UNSIGNED_INT&&(Z=r.R32UI),Y===r.BYTE&&(Z=r.R8I),Y===r.SHORT&&(Z=r.R16I),Y===r.INT&&(Z=r.R32I)),T===r.RG&&(Y===r.FLOAT&&(Z=r.RG32F),Y===r.HALF_FLOAT&&(Z=r.RG16F),Y===r.UNSIGNED_BYTE&&(Z=r.RG8),Y===r.UNSIGNED_SHORT&&Se&&(Z=Se.RG16_EXT),Y===r.SHORT&&Se&&(Z=Se.RG16_SNORM_EXT)),T===r.RG_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RG8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RG16UI),Y===r.UNSIGNED_INT&&(Z=r.RG32UI),Y===r.BYTE&&(Z=r.RG8I),Y===r.SHORT&&(Z=r.RG16I),Y===r.INT&&(Z=r.RG32I)),T===r.RGB_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RGB8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RGB16UI),Y===r.UNSIGNED_INT&&(Z=r.RGB32UI),Y===r.BYTE&&(Z=r.RGB8I),Y===r.SHORT&&(Z=r.RGB16I),Y===r.INT&&(Z=r.RGB32I)),T===r.RGBA_INTEGER&&(Y===r.UNSIGNED_BYTE&&(Z=r.RGBA8UI),Y===r.UNSIGNED_SHORT&&(Z=r.RGBA16UI),Y===r.UNSIGNED_INT&&(Z=r.RGBA32UI),Y===r.BYTE&&(Z=r.RGBA8I),Y===r.SHORT&&(Z=r.RGBA16I),Y===r.INT&&(Z=r.RGBA32I)),T===r.RGB&&(Y===r.UNSIGNED_SHORT&&Se&&(Z=Se.RGB16_EXT),Y===r.SHORT&&Se&&(Z=Se.RGB16_SNORM_EXT),Y===r.UNSIGNED_INT_5_9_9_9_REV&&(Z=r.RGB9_E5),Y===r.UNSIGNED_INT_10F_11F_11F_REV&&(Z=r.R11F_G11F_B10F)),T===r.RGBA){let te=_e?_l:ht.getTransfer(re);Y===r.FLOAT&&(Z=r.RGBA32F),Y===r.HALF_FLOAT&&(Z=r.RGBA16F),Y===r.UNSIGNED_BYTE&&(Z=te===wt?r.SRGB8_ALPHA8:r.RGBA8),Y===r.UNSIGNED_SHORT&&Se&&(Z=Se.RGBA16_EXT),Y===r.SHORT&&Se&&(Z=Se.RGBA16_SNORM_EXT),Y===r.UNSIGNED_SHORT_4_4_4_4&&(Z=r.RGBA4),Y===r.UNSIGNED_SHORT_5_5_5_1&&(Z=r.RGB5_A1)}return(Z===r.R16F||Z===r.R32F||Z===r.RG16F||Z===r.RG32F||Z===r.RGBA16F||Z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function x(P,T){let Y;return P?T===null||T===er||T===so?Y=r.DEPTH24_STENCIL8:T===Hn?Y=r.DEPTH32F_STENCIL8:T===ua&&(Y=r.DEPTH24_STENCIL8,We("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===er||T===so?Y=r.DEPTH_COMPONENT24:T===Hn?Y=r.DEPTH_COMPONENT32F:T===ua&&(Y=r.DEPTH_COMPONENT16),Y}function M(P,T){return w(P)===!0||P.isFramebufferTexture&&P.minFilter!==Ei&&P.minFilter!==an?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function C(P){let T=new WeakRef(P);i.get(P).__ref=T,p.add(T),_.register(P,T,T)}function A(P){let T=i.get(P).__ref;T!==void 0&&(p.delete(T),_.unregister(T))}function D(P){O(P.target)}function I(P){L(P.target)}function O(P){P.removeEventListener("dispose",D),A(P),V(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&d.delete(P)}function L(P){P.removeEventListener("dispose",I),A(P),Q(P)}function k(){for(let P of p){let T=P.deref();T!==void 0&&(T.isRenderTarget===!0?L(T):O(T))}p.clear(),d.clear()}function V(P){let T=i.get(P);if(T.__webglInit===void 0)return;let Y=P.source,ae=u.get(Y);if(ae){let re=ae[T.__cacheKey];re.usedTimes--,re.usedTimes===0&&B(P),Object.keys(ae).length===0&&u.delete(Y)}i.remove(P)}function B(P){let T=i.get(P);r.deleteTexture(T.__webglTexture);let Y=P.source,ae=u.get(Y);delete ae[T.__cacheKey],o.memory.textures--}function Q(P){let T=i.get(P);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&O(Y),P.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(T.__webglFramebuffer[re]))for(let _e=0;_e<T.__webglFramebuffer[re].length;_e++)r.deleteFramebuffer(T.__webglFramebuffer[re][_e]);else r.deleteFramebuffer(T.__webglFramebuffer[re]);T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer[re])}else{if(Array.isArray(T.__webglFramebuffer))for(let re=0;re<T.__webglFramebuffer.length;re++)r.deleteFramebuffer(T.__webglFramebuffer[re]);else r.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&r.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&r.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let re=0;re<T.__webglColorRenderbuffer.length;re++)T.__webglColorRenderbuffer[re]&&r.deleteRenderbuffer(T.__webglColorRenderbuffer[re]);T.__webglDepthRenderbuffer&&r.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ae=P.textures;for(let re=0,_e=ae.length;re<_e;re++){let Se=i.get(ae[re]);Se.__webglTexture&&(r.deleteTexture(Se.__webglTexture),o.memory.textures--),i.remove(ae[re])}i.remove(P)}let q=0;function R(){q=0}function $(){return q}function ge(P){q=P}function Ae(){let P=q;return P>=n.maxTextures&&We("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),q+=1,P}function J(P){let T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.mipmapsAutoUpdate),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function he(P,T){let Y=i.get(P);if(P.isVideoTexture&&et(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let ae=P.image;if(ae===null)We("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)We("WebGLRenderer: Texture marked for update but image is incomplete");else{st(Y,P,T);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,Y.__webglTexture,r.TEXTURE0+T)}function be(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){st(Y,P,T);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,Y.__webglTexture,r.TEXTURE0+T)}function Ee(P,T){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){st(Y,P,T);return}t.bindTexture(r.TEXTURE_3D,Y.__webglTexture,r.TEXTURE0+T)}function le(P,T){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){K(Y,P,T);return}t.bindTexture(r.TEXTURE_CUBE_MAP,Y.__webglTexture,r.TEXTURE0+T)}let Oe={[$s]:r.REPEAT,[hr]:r.CLAMP_TO_EDGE,[kh]:r.MIRRORED_REPEAT},Tt={[Ei]:r.NEAREST,[W_]:r.NEAREST_MIPMAP_NEAREST,[Ql]:r.NEAREST_MIPMAP_LINEAR,[an]:r.LINEAR,[yu]:r.LINEAR_MIPMAP_NEAREST,[qr]:r.LINEAR_MIPMAP_LINEAR},Le={[Z_]:r.NEVER,[Fp]:r.ALWAYS,[J_]:r.LESS,[Dp]:r.LEQUAL,[$_]:r.EQUAL,[Np]:r.GEQUAL,[K_]:r.GREATER,[Q_]:r.NOTEQUAL};function $e(P,T){if(T.type===Hn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===an||T.magFilter===yu||T.magFilter===Ql||T.magFilter===qr||T.minFilter===an||T.minFilter===yu||T.minFilter===Ql||T.minFilter===qr)&&We("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Oe[T.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Oe[T.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Oe[T.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,Tt[T.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,Tt[T.minFilter]),T.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Le[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ei||T.minFilter!==Ql&&T.minFilter!==qr||T.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Y=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,n.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ne(P,T){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",D),C(T));let ae=T.source,re=u.get(ae);re===void 0&&(re={},u.set(ae,re));let _e=J(T);if(_e!==P.__cacheKey){re[_e]===void 0&&(re[_e]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),re[_e].usedTimes++;let Se=re[P.__cacheKey];Se!==void 0&&(re[P.__cacheKey].usedTimes--,Se.usedTimes===0&&B(T)),P.__cacheKey=_e,P.__webglTexture=re[_e].texture}return Y}function Be(P,T,Y){return Math.floor(Math.floor(P/Y)/T)}function ut(P,T,Y,ae){let _e=P.updateRanges;if(_e.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,T.width,T.height,Y,ae,T.data);else{_e.sort((F,ee)=>F.start-ee.start);let Se=0;for(let F=1;F<_e.length;F++){let ee=_e[Se],j=_e[F],xe=ee.start+ee.count,fe=Be(j.start,T.width,4),ve=Be(ee.start,T.width,4);j.start<=xe+1&&fe===ve&&Be(j.start+j.count-1,T.width,4)===fe?ee.count=Math.max(ee.count,j.start+j.count-ee.start):(++Se,_e[Se]=j)}_e.length=Se+1;let Z=t.getParameter(r.UNPACK_ROW_LENGTH),te=t.getParameter(r.UNPACK_SKIP_PIXELS),pe=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,T.width);for(let F=0,ee=_e.length;F<ee;F++){let j=_e[F],xe=Math.floor(j.start/4),fe=Math.ceil(j.count/4),ve=xe%T.width,ue=Math.floor(xe/T.width),Me=fe,se=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(r.TEXTURE_2D,0,ve,ue,Me,se,Y,ae,T.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,Z),t.pixelStorei(r.UNPACK_SKIP_PIXELS,te),t.pixelStorei(r.UNPACK_SKIP_ROWS,pe)}}function st(P,T,Y){let ae=r.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ae=r.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ae=r.TEXTURE_3D);let re=Ne(P,T),_e=T.source;t.bindTexture(ae,P.__webglTexture,r.TEXTURE0+Y);let Se=i.get(_e);if(_e.version!==Se.__version||re===!0){if(t.activeTexture(r.TEXTURE0+Y),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let se=ht.getPrimaries(ht.workingColorSpace),ne=T.colorSpace===Zr?null:ht.getPrimaries(T.colorSpace),we=T.colorSpace===Zr||se===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment);let te=y(T.image,!1,n.maxTextureSize);te=Ue(T,te);let pe=s.convert(T.format,T.colorSpace),F=s.convert(T.type),ee=E(T.internalFormat,pe,F,T.normalized,T.colorSpace,T.isVideoTexture);$e(ae,T);let j,xe=T.mipmaps,fe=T.isVideoTexture!==!0,ve=Se.__version===void 0||re===!0,ue=_e.dataReady,Me=M(T,te);if(T.isDepthTexture)ee=x(T.format===Yr,T.type),ve&&(fe?t.texStorage2D(r.TEXTURE_2D,1,ee,te.width,te.height):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,pe,F,null));else if(T.isDataTexture)if(xe.length>0){fe&&ve&&t.texStorage2D(r.TEXTURE_2D,Me,ee,xe[0].width,xe[0].height);for(let se=0,ne=xe.length;se<ne;se++)j=xe[se],fe?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,pe,F,j.data):t.texImage2D(r.TEXTURE_2D,se,ee,j.width,j.height,0,pe,F,j.data);T.generateMipmaps=!1}else fe?(ve&&t.texStorage2D(r.TEXTURE_2D,Me,ee,te.width,te.height),ue&&ut(T,te,pe,F)):t.texImage2D(r.TEXTURE_2D,0,ee,te.width,te.height,0,pe,F,te.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){fe&&ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,ee,xe[0].width,xe[0].height,te.depth);for(let se=0,ne=xe.length;se<ne;se++)if(j=xe[se],T.format!==tr)if(pe!==null)if(fe){if(ue)if(T.layerUpdates.size>0){let we=Vp(j.width,j.height,T.format,T.type);for(let ie of T.layerUpdates){let Ce=j.data.subarray(ie*we/j.data.BYTES_PER_ELEMENT,(ie+1)*we/j.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,ie,j.width,j.height,1,pe,Ce)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,te.depth,pe,j.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,se,ee,j.width,j.height,te.depth,0,j.data,0,0);else We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else fe?ue&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,se,0,0,0,j.width,j.height,te.depth,pe,F,j.data):t.texImage3D(r.TEXTURE_2D_ARRAY,se,ee,j.width,j.height,te.depth,0,pe,F,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{fe&&ve&&t.texStorage2D(r.TEXTURE_2D,Me,ee,xe[0].width,xe[0].height);for(let se=0,ne=xe.length;se<ne;se++)j=xe[se],T.format!==tr?pe!==null?fe?ue&&t.compressedTexSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,pe,j.data):t.compressedTexImage2D(r.TEXTURE_2D,se,ee,j.width,j.height,0,j.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):fe?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,j.width,j.height,pe,F,j.data):t.texImage2D(r.TEXTURE_2D,se,ee,j.width,j.height,0,pe,F,j.data)}else if(T.isDataArrayTexture)if(fe){if(ve&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Me,ee,te.width,te.height,te.depth),ue)if(T.layerUpdates.size>0){let se=Vp(te.width,te.height,T.format,T.type);for(let ne of T.layerUpdates){let we=te.data.subarray(ne*se/te.data.BYTES_PER_ELEMENT,(ne+1)*se/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,te.width,te.height,1,pe,F,we)}T.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,pe,F,te.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,ee,te.width,te.height,te.depth,0,pe,F,te.data);else if(T.isData3DTexture)fe?(ve&&t.texStorage3D(r.TEXTURE_3D,Me,ee,te.width,te.height,te.depth),ue&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,pe,F,te.data)):t.texImage3D(r.TEXTURE_3D,0,ee,te.width,te.height,te.depth,0,pe,F,te.data);else if(T.isFramebufferTexture){if(ve)if(fe)t.texStorage2D(r.TEXTURE_2D,Me,ee,te.width,te.height);else{let se=te.width,ne=te.height;for(let we=0;we<Me;we++)t.texImage2D(r.TEXTURE_2D,we,ee,se,ne,0,pe,F,null),se>>=1,ne>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in r){let se=r.canvas;if(se.hasAttribute("layoutsubtree")||se.setAttribute("layoutsubtree","true"),te.parentNode!==se){se.appendChild(te),d.add(T),se.onpaint=ne=>{let we=ne.changedElements;for(let ie of d)we.includes(ie.image)&&(ie.needsUpdate=!0)},se.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,te);else{let we=r.RGBA,ie=r.RGBA,Ce=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,we,ie,Ce,te)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(xe.length>0){if(fe&&ve){let se=Ge(xe[0]);t.texStorage2D(r.TEXTURE_2D,Me,ee,se.width,se.height)}for(let se=0,ne=xe.length;se<ne;se++)j=xe[se],fe?ue&&t.texSubImage2D(r.TEXTURE_2D,se,0,0,pe,F,j):t.texImage2D(r.TEXTURE_2D,se,ee,pe,F,j);T.generateMipmaps=!1}else if(fe){if(ve){let se=Ge(te);t.texStorage2D(r.TEXTURE_2D,Me,ee,se.width,se.height)}ue&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,pe,F,te)}else t.texImage2D(r.TEXTURE_2D,0,ee,pe,F,te);w(T)&&T.mipmapsAutoUpdate===!0&&v(ae),Se.__version=_e.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function K(P,T,Y){if(T.image.length!==6)return;let ae=Ne(P,T),re=T.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+Y);let _e=i.get(re);if(re.version!==_e.__version||ae===!0){t.activeTexture(r.TEXTURE0+Y);let Se=ht.getPrimaries(ht.workingColorSpace),Z=T.colorSpace===Zr?null:ht.getPrimaries(T.colorSpace),te=T.colorSpace===Zr||Se===Z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,T.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,T.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pe=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ee=[];for(let ie=0;ie<6;ie++)!pe&&!F?ee[ie]=y(T.image[ie],!0,n.maxCubemapSize):ee[ie]=F?T.image[ie].image:T.image[ie],ee[ie]=Ue(T,ee[ie]);let j=ee[0],xe=s.convert(T.format,T.colorSpace),fe=s.convert(T.type),ve=E(T.internalFormat,xe,fe,T.normalized,T.colorSpace),ue=T.isVideoTexture!==!0,Me=_e.__version===void 0||ae===!0,se=re.dataReady,ne=M(T,j);$e(r.TEXTURE_CUBE_MAP,T);let we;if(T.isDepthTexture){if(ve=x(T.format===Yr,T.type),Me)if(ue)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,ve,j.width,j.height);else for(let ie=0;ie<6;ie++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,j.width,j.height,0,xe,fe,null)}else if(pe){ue&&Me&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,j.width,j.height);for(let ie=0;ie<6;ie++){we=ee[ie].mipmaps;for(let Ce=0;Ce<we.length;Ce++){let tt=we[Ce];T.format!==tr?xe!==null?ue?se&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,tt.width,tt.height,xe,tt.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,tt.width,tt.height,0,tt.data):We("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,0,0,tt.width,tt.height,xe,fe,tt.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce,ve,tt.width,tt.height,0,xe,fe,tt.data)}}}else{if(we=T.mipmaps,ue&&Me){we.length>0&&ne++;let ie=Ge(ee[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ne,ve,ie.width,ie.height)}for(let ie=0;ie<6;ie++)if(F){ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,ee[ie].width,ee[ie].height,xe,fe,ee[ie].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,ee[ie].width,ee[ie].height,0,xe,fe,ee[ie].data);for(let Ce=0;Ce<we.length;Ce++){let Je=we[Ce].image[ie].image;ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,Je.width,Je.height,xe,fe,Je.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,Je.width,Je.height,0,xe,fe,Je.data)}}else{ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,0,0,xe,fe,ee[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,0,ve,xe,fe,ee[ie]);for(let Ce=0;Ce<we.length;Ce++){let tt=we[Ce];ue?se&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,0,0,xe,fe,tt.image[ie]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ie,Ce+1,ve,xe,fe,tt.image[ie])}}}w(T)&&T.mipmapsAutoUpdate===!0&&v(r.TEXTURE_CUBE_MAP),_e.__version=re.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function Ve(P,T,Y,ae,re,_e){let Se=s.convert(Y.format,Y.colorSpace),Z=s.convert(Y.type),te=E(Y.internalFormat,Se,Z,Y.normalized,Y.colorSpace),pe=i.get(T),F=i.get(Y);if(F.__renderTarget=T,!pe.__hasExternalTextures){let ee=Math.max(1,T.width>>_e),j=Math.max(1,T.height>>_e);re===r.TEXTURE_3D||re===r.TEXTURE_2D_ARRAY?t.texImage3D(re,_e,te,ee,j,T.depth,0,Se,Z,null):t.texImage2D(re,_e,te,ee,j,0,Se,Z,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),me(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ae,re,F.__webglTexture,0,qe(T)):(re===r.TEXTURE_2D||re>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ae,re,F.__webglTexture,_e),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Dt(P,T,Y){if(r.bindRenderbuffer(r.RENDERBUFFER,P),T.depthBuffer){let ae=T.depthTexture,re=ae&&ae.isDepthTexture?ae.type:null,_e=x(T.stencilBuffer,re),Se=T.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;me(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(T),_e,T.width,T.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(T),_e,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,_e,T.width,T.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,Se,r.RENDERBUFFER,P)}else{let ae=T.textures;for(let re=0;re<ae.length;re++){let _e=ae[re],Se=s.convert(_e.format,_e.colorSpace),Z=s.convert(_e.type),te=E(_e.internalFormat,Se,Z,_e.normalized,_e.colorSpace);me(T)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,qe(T),te,T.width,T.height):Y?r.renderbufferStorageMultisample(r.RENDERBUFFER,qe(T),te,T.width,T.height):r.renderbufferStorage(r.RENDERBUFFER,te,T.width,T.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function mt(P,T,Y){let ae=T.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let re=i.get(T.depthTexture);re.__renderTarget=T;let _e=ae?T.depthTexture.image[0]:T.depthTexture.image;(!re.__webglTexture||_e.width!==T.width||_e.height!==T.height)&&(_e.width=T.width,_e.height=T.height,T.depthTexture.needsUpdate=!0),ae?le(T.depthTexture,0):he(T.depthTexture,0);let Se=re.__webglTexture,Z=qe(T),te=ae?r.TEXTURE_CUBE_MAP_POSITIVE_X+Y:r.TEXTURE_2D,pe=T.depthTexture.format===Yr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(T.depthTexture.format===Hr)me(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,te,Se,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,pe,te,Se,0);else if(T.depthTexture.format===Yr)me(T)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,pe,te,Se,0,Z):r.framebufferTexture2D(r.FRAMEBUFFER,pe,te,Se,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(P){let T=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){let ae=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ae){let re=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ae.removeEventListener("dispose",re)};ae.addEventListener("dispose",re),T.__depthDisposeCallback=re}T.__boundDepthTexture=ae}if(P.depthTexture&&!T.__autoAllocateDepthBuffer)if(Y)for(let ae=0;ae<6;ae++)mt(T.__webglFramebuffer[ae],P,ae);else P.texture.mipmaps.length>0?mt(T.__webglFramebuffer[0],P,0):mt(T.__webglFramebuffer,P,0);else if(Y){T.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[ae]),T.__webglDepthbuffer[ae]===void 0)T.__webglDepthbuffer[ae]=r.createRenderbuffer(),Dt(T.__webglDepthbuffer[ae],P,!1);else{let re=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer[ae];r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,_e)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=r.createRenderbuffer(),Dt(T.__webglDepthbuffer,P,!1);else{let re=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,_e=T.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,_e),r.framebufferRenderbuffer(r.FRAMEBUFFER,re,r.RENDERBUFFER,_e)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function qt(P,T,Y){let ae=i.get(P);T!==void 0&&Ve(ae.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),Y!==void 0&&je(P)}function Yt(P){let T=P.texture,Y=i.get(P),ae=i.get(T);P.addEventListener("dispose",I),C(P);let re=P.textures,_e=P.isWebGLCubeRenderTarget===!0,Se=re.length>1;if(Se||(ae.__webglTexture===void 0&&(ae.__webglTexture=r.createTexture()),ae.__version=T.version,o.memory.textures++),_e){Y.__webglFramebuffer=[];for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0){Y.__webglFramebuffer[Z]=[];for(let te=0;te<T.mipmaps.length;te++)Y.__webglFramebuffer[Z][te]=r.createFramebuffer()}else Y.__webglFramebuffer[Z]=r.createFramebuffer()}else{if(T.mipmaps.length>0){Y.__webglFramebuffer=[];for(let Z=0;Z<T.mipmaps.length;Z++)Y.__webglFramebuffer[Z]=r.createFramebuffer()}else Y.__webglFramebuffer=r.createFramebuffer();if(Se)for(let Z=0,te=re.length;Z<te;Z++){let pe=i.get(re[Z]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&me(P)===!1){Y.__webglMultisampledFramebuffer=r.createFramebuffer(),Y.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let Z=0;Z<re.length;Z++){let te=re[Z];Y.__webglColorRenderbuffer[Z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,Y.__webglColorRenderbuffer[Z]);let pe=s.convert(te.format,te.colorSpace),F=s.convert(te.type),ee=E(te.internalFormat,pe,F,te.normalized,te.colorSpace,P.isXRRenderTarget===!0),j=qe(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,j,ee,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Z,r.RENDERBUFFER,Y.__webglColorRenderbuffer[Z])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=r.createRenderbuffer(),Dt(Y.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(_e){t.bindTexture(r.TEXTURE_CUBE_MAP,ae.__webglTexture),$e(r.TEXTURE_CUBE_MAP,T);for(let Z=0;Z<6;Z++)if(T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Ve(Y.__webglFramebuffer[Z][te],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,te);else Ve(Y.__webglFramebuffer[Z],P,T,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0);w(T)?v(r.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}else if(Se){for(let Z=0,te=re.length;Z<te;Z++){let pe=re[Z],F=i.get(pe),ee=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ee=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(ee,F.__webglTexture),$e(ee,pe),Ve(Y.__webglFramebuffer,P,pe,r.COLOR_ATTACHMENT0+Z,ee,0),w(pe)&&v(ee)}t.unbindTexture()}else{let Z=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Z=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Z,ae.__webglTexture),$e(Z,T),T.mipmaps.length>0)for(let te=0;te<T.mipmaps.length;te++)Ve(Y.__webglFramebuffer[te],P,T,r.COLOR_ATTACHMENT0,Z,te);else Ve(Y.__webglFramebuffer,P,T,r.COLOR_ATTACHMENT0,Z,0);w(T)?v(Z):T.mipmaps.length>0&&r.texParameteri(Z,r.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&je(P)}function H(P){let T=P.textures;for(let Y=0,ae=T.length;Y<ae;Y++){let re=T[Y];if(w(re)&&re.mipmapsAutoUpdate===!0){let _e=b(P),Se=i.get(re).__webglTexture;t.bindTexture(_e,Se),v(_e),t.unbindTexture()}}}let St=[];function ct(P){if(P.samples>0){if(me(P)===!1){let T=P.textures,Y=P.width,ae=P.height,re=r.COLOR_BUFFER_BIT,_e=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=i.get(P),Z=T.length>1;if(Z)for(let pe=0;pe<T.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let pe=0;pe<T.length;pe++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(re|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(re|=r.STENCIL_BUFFER_BIT)),Z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let F=i.get(T[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,F,0)}r.blitFramebuffer(0,0,Y,ae,0,0,Y,ae,re,r.NEAREST),l===!0&&(St.length=0,St.push(r.COLOR_ATTACHMENT0+pe),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&St.push(_e),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,St))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Z)for(let pe=0;pe<T.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,Se.__webglColorRenderbuffer[pe]);let F=i.get(T[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,Se.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,F,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&l){let T=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[T])}}}function qe(P){return Math.min(n.maxSamples,P.samples)}function me(P){let T=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(P){let T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Ue(P,T){let Y=P.colorSpace,ae=P.format,re=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==gl&&Y!==Zr&&(ht.getTransfer(Y)===wt?(ae!==tr||re!==gn)&&We("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ze("WebGLTextures: Unsupported texture color space:",Y)),T}function Ge(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Ae,this.resetTextureUnits=R,this.getTextureUnits=$,this.setTextureUnits=ge,this.setTexture2D=he,this.setTexture2DArray=be,this.setTexture3D=Ee,this.setTextureCube=le,this.rebindTextures=qt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=ct,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Ve,this.useMultisampledRTT=me,this.dispose=k}function vE(r,e){function t(i,n=Zr){let s,o=ht.getTransfer(n);if(i===gn)return r.UNSIGNED_BYTE;if(i===Mu)return r.UNSIGNED_SHORT_4_4_4_4;if(i===bu)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Rp)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Pp)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ap)return r.BYTE;if(i===Cp)return r.SHORT;if(i===ua)return r.UNSIGNED_SHORT;if(i===Su)return r.INT;if(i===er)return r.UNSIGNED_INT;if(i===Hn)return r.FLOAT;if(i===xi)return r.HALF_FLOAT;if(i===Ip)return r.ALPHA;if(i===Lp)return r.RGB;if(i===tr)return r.RGBA;if(i===Hr)return r.DEPTH_COMPONENT;if(i===Yr)return r.DEPTH_STENCIL;if(i===wu)return r.RED;if(i===Tu)return r.RED_INTEGER;if(i===ys)return r.RG;if(i===Eu)return r.RG_INTEGER;if(i===Au)return r.RGBA_INTEGER;if(i===jl||i===ec||i===tc||i===ic)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===jl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===jl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===tc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Cu||i===Ru||i===Pu||i===Iu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Cu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ru)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Pu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Lu||i===Du||i===Nu||i===Fu||i===Uu||i===nc||i===Ou)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Lu||i===Du)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===Fu)return s.COMPRESSED_R11_EAC;if(i===Uu)return s.COMPRESSED_SIGNED_R11_EAC;if(i===nc)return s.COMPRESSED_RG11_EAC;if(i===Ou)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Bu||i===zu||i===ku||i===Hu||i===Vu||i===Gu||i===Wu||i===Xu||i===qu||i===Yu||i===Zu||i===Ju||i===$u||i===Ku)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Bu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ku)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Gu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Wu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Xu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Zu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ju)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$u)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ku)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qu||i===ju||i===ef)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qu)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ju)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ef)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tf||i===nf||i===rc||i===rf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===tf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===rc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===so?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}function bE(r,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,zp(r)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function n(m,g,y,w,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),d(m,g)):g.isMeshPhongMaterial?(s(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),f(m,g),g.isMeshPhysicalMaterial&&u(m,g,v)):g.isMeshMatcapMaterial?(s(m,g),p(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),_(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,y,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Ni&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Ni&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=e.get(g),w=y.envMap,v=y.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(ME.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hx),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,y,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function u(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ni&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wE(r,e,t,i){let n={},s={};function o(y,w){let v=w.program;i.uniformBlockBinding(y,v,n[y.id])}function a(y,w){let v=n[y.id];v===void 0&&(p(y),v=l(y),n[y.id]=v,y.addEventListener("dispose",m));let b=w.program;i.updateUBOMapping(y,b);let E=e.render.frame;s[y.id]!==E&&(c(y),s[y.id]=E)}function l(y){let w=r.createBuffer(),v=y.__size,b=y.usage;return r.bindBuffer(r.UNIFORM_BUFFER,w),r.bufferData(r.UNIFORM_BUFFER,v,b),r.bindBuffer(r.UNIFORM_BUFFER,null),w}function c(y){let w=n[y.id],v=y.uniforms,b=y.__cache;r.bindBuffer(r.UNIFORM_BUFFER,w);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let C=0,A=M.length;C<A;C++)h(M[C],E,C,b);else h(M,E,0,b)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function h(y,w,v,b){if(f(y,w,v,b)===!0){let E=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let C=0;C<x.length;C++){let A=x[C],D=_(A,!0);d(A,y.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,y.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,E,y.__data)}}function d(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function f(y,w,v,b){let E=y.value,x=w+"_"+v;if(Array.isArray(E)){b[x]===void 0&&(b[x]=[]);let M=b[x],C=!1;for(let A=0;A<E.length;A++)u(E[A],M,A)===!0&&(C=!0);return C}return u(E,b,x)}function u(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let b=w[v];if(typeof y=="number"||typeof y=="boolean"){if(b!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(b.equals(y)===!1)return b.copy(y),!0}}return!1}function p(y){let w=y.uniforms,v=0,b=16;for(let x=0,M=w.length;x<M;x++){let C=Array.isArray(w[x])?w[x]:[w[x]];for(let A=0,D=C.length;A<D;A++){let I=C[A],O=Array.isArray(I.value)?I.value:[I.value],L=Array.isArray(w[x])||Array.isArray(I.value),k=v;for(let B=0,Q=O.length;B<Q;B++){let q=O[B],R=_(q,L),$=v%b,ge=$%R.boundary,Ae=$+ge;v+=ge,Ae!==0&&b-Ae<R.storage&&(v+=b-Ae),B===0&&(k=v),v+=R.storage}let V=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new V((v-k)/Float32Array.BYTES_PER_ELEMENT),I.__offset=k}}let E=v%b;return E>0&&(v+=b-E),y.__size=v,y.__cache={},this}function _(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?We("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):We("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let w=y.target;w.removeEventListener("dispose",m),r.deleteBuffer(n[w.id]),delete n[w.id],delete s[w.id]}function g(){for(let y in n)r.deleteBuffer(n[y]);n={},s={}}return{bind:o,update:a,dispose:g}}function EE(){return xr===null&&(xr=new Rl(TE,16,16,ys,xi),xr.name="DFG_LUT",xr.minFilter=an,xr.magFilter=an,xr.wrapS=hr,xr.wrapT=hr,xr.generateMipmaps=!1,xr.needsUpdate=!0),xr}var GM,WM,XM,qM,YM,ZM,JM,$M,KM,QM,jM,eb,tb,ib,nb,rb,sb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,_b,xb,vb,yb,Sb,Mb,bb,wb,Tb,Eb,Ab,Cb,Rb,Pb,Ib,Lb,Db,Nb,Fb,Ub,Ob,Bb,zb,kb,Hb,Vb,Gb,Wb,Xb,qb,Yb,Zb,Jb,$b,Kb,Qb,jb,e1,t1,i1,n1,r1,s1,o1,a1,l1,c1,h1,u1,f1,d1,p1,m1,g1,_1,x1,v1,y1,S1,M1,b1,w1,T1,E1,A1,C1,R1,P1,I1,L1,D1,N1,F1,U1,O1,B1,z1,k1,H1,V1,G1,W1,X1,q1,Y1,Z1,J1,$1,K1,Q1,j1,ew,tw,iw,nw,rw,sw,ow,aw,lw,cw,hw,uw,fw,dw,pw,mw,gw,_w,xw,vw,yw,Sw,rt,Te,vr,af,Mw,Lx,ac,hx,Cw,Rw,Dx,Nx,Pw,Iw,Lw,cf,Gw,Fx,Ux,Ox,Bx,zx,kx,px,mx,gx,_x,xx,Kp,Qp,jp,Jp,fa,LT,DT,Sx,OT,lf,GT,XT,YT,JT,KT,eE,tm,im,lE,fE,dE,pE,mE,Px,sc,$p,yE,SE,nm,rm,ME,Hx,TE,xr,hf,yr=It(()=>{Zp();Zp();GM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,WM=`#ifdef USE_ALPHAHASH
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
#endif`,XM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ZM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,JM=`#ifdef USE_AOMAP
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
#endif`,$M=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KM=`#ifdef USE_BATCHING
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
#endif`,QM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,eb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ib=`#ifdef USE_IRIDESCENCE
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
#endif`,nb=`#ifdef USE_BUMPMAP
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
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,hb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ub=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fb=`#define PI 3.141592653589793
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
} // validated`,db=`vec3 transformedNormal = objectNormal;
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
#endif`,pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xb="gl_FragColor = linearToOutputTexel( gl_FragColor );",vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yb=`#ifdef USE_ENVMAP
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
#endif`,Sb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wb=`#ifdef USE_ENVMAP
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
#endif`,Tb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Eb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ab=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rb=`#ifdef USE_GRADIENTMAP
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
}`,Pb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ib=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Db=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nb=`#ifdef USE_ENVMAP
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
#endif`,Fb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ub=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ob=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zb=`PhysicalMaterial material;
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
#endif`,kb=`uniform sampler2D dfgLUT;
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
}`,Hb=`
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
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wb=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$b=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qb=`#if defined( USE_POINTS_UV )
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
#endif`,jb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i1=`#if defined( USE_MORPHCOLORS )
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
#endif`,n1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r1=`#ifdef USE_MORPHTARGETS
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
#endif`,s1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,l1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,u1=`#ifdef USE_NORMALMAP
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
#endif`,f1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,d1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,p1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,m1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,g1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,T1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,A1=`float getShadowMask() {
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
}`,C1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R1=`#ifdef USE_SKINNING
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
#endif`,P1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I1=`#ifdef USE_SKINNING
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
#endif`,L1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,D1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U1=`#ifdef USE_TRANSMISSION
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
#endif`,O1=`#ifdef USE_TRANSMISSION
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
#endif`,B1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,V1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G1=`uniform sampler2D t2D;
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
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X1=`uniform float backgroundBlurriness;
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`#include <common>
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
}`,J1=`#if DEPTH_PACKING == 3200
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
}`,$1=`#define DISTANCE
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
}`,K1=`#define DISTANCE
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
}`,Q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`uniform float scale;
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
}`,tw=`uniform vec3 diffuse;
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
}`,iw=`#include <common>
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
}`,nw=`uniform vec3 diffuse;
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
}`,rw=`#define LAMBERT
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
}`,sw=`#define LAMBERT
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
}`,ow=`#define MATCAP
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
}`,aw=`#define MATCAP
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
}`,lw=`#define NORMAL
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
}`,cw=`#define NORMAL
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
}`,hw=`#define PHONG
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
}`,uw=`#define PHONG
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
}`,fw=`#define STANDARD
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
}`,dw=`#define STANDARD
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
}`,pw=`#define TOON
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
}`,mw=`#define TOON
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
}`,gw=`uniform float size;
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
}`,_w=`uniform vec3 diffuse;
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
}`,xw=`#include <common>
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
}`,vw=`uniform vec3 color;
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
}`,yw=`uniform float rotation;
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
}`,Sw=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:GM,alphahash_pars_fragment:WM,alphamap_fragment:XM,alphamap_pars_fragment:qM,alphatest_fragment:YM,alphatest_pars_fragment:ZM,aomap_fragment:JM,aomap_pars_fragment:$M,batching_pars_vertex:KM,batching_vertex:QM,begin_vertex:jM,beginnormal_vertex:eb,bsdfs:tb,iridescence_fragment:ib,bumpmap_pars_fragment:nb,clipping_planes_fragment:rb,clipping_planes_pars_fragment:sb,clipping_planes_pars_vertex:ob,clipping_planes_vertex:ab,color_fragment:lb,color_pars_fragment:cb,color_pars_vertex:hb,color_vertex:ub,common:fb,defaultnormal_vertex:db,displacementmap_pars_vertex:pb,displacementmap_vertex:mb,emissivemap_fragment:gb,emissivemap_pars_fragment:_b,colorspace_fragment:xb,colorspace_pars_fragment:vb,envmap_fragment:yb,envmap_common_pars_fragment:Sb,envmap_pars_fragment:Mb,envmap_pars_vertex:bb,envmap_physical_pars_fragment:Nb,envmap_vertex:wb,fog_vertex:Tb,fog_pars_vertex:Eb,fog_fragment:Ab,fog_pars_fragment:Cb,gradientmap_pars_fragment:Rb,lightmap_pars_fragment:Pb,lights_lambert_fragment:Ib,lights_lambert_pars_fragment:Lb,lights_pars_begin:Db,lights_toon_fragment:Fb,lights_toon_pars_fragment:Ub,lights_phong_fragment:Ob,lights_phong_pars_fragment:Bb,lights_physical_fragment:zb,lights_physical_pars_fragment:kb,lights_fragment_begin:Hb,lights_fragment_maps:Vb,lights_fragment_end:Gb,lightprobes_pars_fragment:Wb,logdepthbuf_fragment:Xb,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:Zb,map_fragment:Jb,map_pars_fragment:$b,map_particle_fragment:Kb,map_particle_pars_fragment:Qb,metalnessmap_fragment:jb,metalnessmap_pars_fragment:e1,morphinstance_vertex:t1,morphcolor_vertex:i1,morphnormal_vertex:n1,morphtarget_pars_vertex:r1,morphtarget_vertex:s1,normal_fragment_begin:o1,normal_fragment_maps:a1,normal_pars_fragment:l1,normal_pars_vertex:c1,normal_vertex:h1,normalmap_pars_fragment:u1,clearcoat_normal_fragment_begin:f1,clearcoat_normal_fragment_maps:d1,clearcoat_pars_fragment:p1,iridescence_pars_fragment:m1,opaque_fragment:g1,packing:_1,premultiplied_alpha_fragment:x1,project_vertex:v1,dithering_fragment:y1,dithering_pars_fragment:S1,roughnessmap_fragment:M1,roughnessmap_pars_fragment:b1,shadowmap_pars_fragment:w1,shadowmap_pars_vertex:T1,shadowmap_vertex:E1,shadowmask_pars_fragment:A1,skinbase_vertex:C1,skinning_pars_vertex:R1,skinning_vertex:P1,skinnormal_vertex:I1,specularmap_fragment:L1,specularmap_pars_fragment:D1,tonemapping_fragment:N1,tonemapping_pars_fragment:F1,transmission_fragment:U1,transmission_pars_fragment:O1,uv_pars_fragment:B1,uv_pars_vertex:z1,uv_vertex:k1,worldpos_vertex:H1,background_vert:V1,background_frag:G1,backgroundCube_vert:W1,backgroundCube_frag:X1,cube_vert:q1,cube_frag:Y1,depth_vert:Z1,depth_frag:J1,distance_vert:$1,distance_frag:K1,equirect_vert:Q1,equirect_frag:j1,linedashed_vert:ew,linedashed_frag:tw,meshbasic_vert:iw,meshbasic_frag:nw,meshlambert_vert:rw,meshlambert_frag:sw,meshmatcap_vert:ow,meshmatcap_frag:aw,meshnormal_vert:lw,meshnormal_frag:cw,meshphong_vert:hw,meshphong_frag:uw,meshphysical_vert:fw,meshphysical_frag:dw,meshtoon_vert:pw,meshtoon_frag:mw,points_vert:gw,points_frag:_w,shadow_vert:xw,shadow_frag:vw,sprite_vert:yw,sprite_frag:Sw},Te={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},vr={basic:{uniforms:Zi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Zi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Zi([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Zi([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Zi([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Ie(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Zi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Zi([Te.points,Te.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Zi([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Zi([Te.common,Te.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Zi([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Zi([Te.sprite,Te.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distance:{uniforms:Zi([Te.common,Te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distance_vert,fragmentShader:rt.distance_frag},shadow:{uniforms:Zi([Te.lights,Te.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};vr.physical={uniforms:Zi([vr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new Pe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};af={r:0,b:0,g:0},Mw=new pt,Lx=new Ke;Lx.set(-1,0,0,0,1,0,0,0,1);ac=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Ll(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new pr(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:ao(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ni,blending:Xr});s.uniforms.tEquirect.value=t;let o=new kt(n,s),a=t.minFilter;return t.minFilter===qr&&(t.minFilter=an),new aa(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,n);e.setRenderTarget(s)}},hx=256,Cw=3,Rw=20,Dx=256,Nx=16,Pw=3,Iw=new U,Lw=new Ie,cf=class r{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new aa(1,10,null),this._boxMesh=new kt(new pr(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,n=100,s={}){let{size:o=256,position:a=Iw}=s,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Lw));let m=new aa(i,n,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(hx,nx(e))}_fromTexture(e,t){e.mapping===ro||e.mapping===ha?this._setSize(e.image.length===0?hx:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=ux(e,!1,!1),i=Math.log2(e)-Cw;for(let n=0;n<=i;n++)t.texture.mipmaps.push({width:e>>n,height:e>>n});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ux(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){let n=this._boxMesh,s=this._cubeCamera;n.material=i,s.renderTarget=e,s.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),s.update(this._renderer,n),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ro||e.mapping===ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=dx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Dw(),this._integrationMaterial=Nw());let t=this._cubeSize,i=e.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(t/Nx);for(let o=0;o<=i;o++){let a=r.lodToRoughness(o,i);if(o>i-Pw)s.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(Dx*Math.pow(a,4)))+.5:0;n.roughness.value=a,n.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Fw());let i=this._blurMaterial,n=i.uniforms,s=this._sourceTarget;n.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,n.envMap.value=s.texture,this._renderCube(e,0,i),n.envMap.value=e.texture,this._renderCube(s,0,i)}};Gw={[ql]:"LINEAR_TONE_MAPPING",[Yl]:"REINHARD_TONE_MAPPING",[Zl]:"CINEON_TONE_MAPPING",[no]:"ACES_FILMIC_TONE_MAPPING",[$l]:"AGX_TONE_MAPPING",[Kl]:"NEUTRAL_TONE_MAPPING",[Jl]:"CUSTOM_TONE_MAPPING"};Fx=new ln,Ux=new Wr(1,1),Ox=new Nl(1),Bx=new yl,zx=new Xh,kx=new Ll,px=[],mx=[],gx=new Float32Array(16),_x=new Float32Array(9),xx=new Float32Array(4);Kp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=hT(t.type)}},Qp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=PT(t.type)}},jp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let n=this.seq;for(let s=0,o=n.length;s!==o;++s){let a=n[s];a.setValue(e,t[a.id],i)}}},Jp=/(\w+)(\])?(\[|\.)?/g;fa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);IT(a,l,this)}let n=[],s=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(o):s.push(o);n.length>0&&(this.seq=n.concat(s))}setValue(e,t,i,n){let s=this.map[t];s!==void 0&&s.setValue(e,i,n)}setOptional(e,t,i){let n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,n)}}static seqWithValue(e,t){let i=[];for(let n=0,s=e.length;n!==s;++n){let o=e[n];o.id in t&&i.push(o)}return i}};LT=37297,DT=0;Sx=new Ke;OT={[ql]:"Linear",[Yl]:"Reinhard",[Zl]:"Cineon",[no]:"ACESFilmic",[$l]:"AgX",[Kl]:"Neutral",[Jl]:"Custom"};lf=new U;GT=/^[ \t]*#include +<([\w\d./]+)>/gm;XT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;YT={[eo]:"SHADOWMAP_TYPE_PCF",[la]:"SHADOWMAP_TYPE_VSM"};JT={[ha]:"ENVMAP_MODE_REFRACTION"};KT={[Tp]:"ENVMAP_BLENDING_MULTIPLY",[V_]:"ENVMAP_BLENDING_MIX",[G_]:"ENVMAP_BLENDING_ADD"};eE=0,tm=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new im(e),t.set(e,i)),i}},im=class{constructor(e){this.id=eE++,this.code=e,this.usedTimes=0}};lE=0;fE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,dE=`uniform sampler2D shadow_pass;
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
}`,pE=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],mE=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Px=new pt,sc=new U,$p=new U;yE=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,SE=`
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

}`,nm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Fl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new ri({vertexShader:yE,fragmentShader:SE,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new kt(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},rm=class extends ur{constructor(e,t){super();let i=this,n=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,_=typeof XRWebGLBinding<"u",m=new nm,g={},y=t.getContextAttributes(),w=null,v=null,b=[],E=[],x=new Pe,M=null,C=null,A=new Ti;A.viewport=new Ot;let D=new Ti;D.viewport=new Ot;let I=[A,D],O=new gu,L=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let he=b[J];return he===void 0&&(he=new ta,b[J]=he),he.getTargetRaySpace()},this.getControllerGrip=function(J){let he=b[J];return he===void 0&&(he=new ta,b[J]=he),he.getGripSpace()},this.getHand=function(J){let he=b[J];return he===void 0&&(he=new ta,b[J]=he),he.getHandSpace()};function V(J){let he=E.indexOf(J.inputSource);if(he===-1)return;let be=b[he];be!==void 0&&(be.update(J.inputSource,J.frame,c||o),be.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",B),n.removeEventListener("inputsourceschange",Q);for(let J=0;J<b.length;J++){let he=E[J];he!==null&&(E[J]=null,b[J].disconnect(he))}L=null,k=null,m.reset();for(let J in g)delete g[J];if(e.setRenderTarget(w),u=null,f=null,d=null,n=null,v=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),C!==null){let J=C.camera;J.fov=C.fov,J.zoom=C.zoom,J.updateProjectionMatrix(),C=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&We("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&We("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(n,t)),d},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(J){if(n=J,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",B),n.addEventListener("inputsourceschange",Q),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Ee=null,le=null;y.depth&&(le=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=y.stencil?Yr:Hr,Ee=y.stencil?so:er);let Oe={colorFormat:t.RGBA8,depthFormat:le,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Oe),n.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new li(f.textureWidth,f.textureHeight,{format:tr,type:gn,depthTexture:new Wr(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let be={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(n,t,be),n.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new li(u.framebufferWidth,u.framebufferHeight,{format:tr,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await n.requestReferenceSpace(a),Ae.setContext(n),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let he=0;he<J.removed.length;he++){let be=J.removed[he],Ee=E.indexOf(be);Ee>=0&&(E[Ee]=null,b[Ee].disconnect(be))}for(let he=0;he<J.added.length;he++){let be=J.added[he],Ee=E.indexOf(be);if(Ee===-1){for(let Oe=0;Oe<b.length;Oe++)if(Oe>=E.length){E.push(be),Ee=Oe;break}else if(E[Oe]===null){E[Oe]=be,Ee=Oe;break}if(Ee===-1)break}let le=b[Ee];le&&le.connect(be)}}function q(J,he){he===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(he.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(n===null)return;let he=J.near,be=J.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(be=m.depthFar)),O.near=D.near=A.near=he,O.far=D.far=A.far=be,(L!==O.near||k!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),L=O.near,k=O.far),O.layers.mask=J.layers.mask|6,A.layers.mask=O.layers.mask&-5,D.layers.mask=O.layers.mask&-3;let Ee=J.parent,le=O.cameras;q(O,Ee);for(let Oe=0;Oe<le.length;Oe++)q(le[Oe],Ee);O.projectionMatrix.copy(A.projectionMatrix),O.projectionMatrixInverse.copy(A.projectionMatrixInverse),C===null&&J.isPerspectiveCamera&&(C={camera:J,fov:J.fov,zoom:J.zoom}),R(J,O,Ee)};function R(J,he,be){be===null?J.matrix.copy(he.matrixWorld):(J.matrix.copy(be.matrixWorld),J.matrix.invert(),J.matrix.multiply(he.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(he.projectionMatrix),J.projectionMatrixInverse.copy(he.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Vh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(J){return g[J]};let $=null;function ge(J,he){if(h=he.getViewerPose(c||o),p=he,h!==null){let be=h.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ee=!1;be.length!==O.cameras.length&&(O.cameras.length=0,Ee=!0);for(let Le=0;Le<be.length;Le++){let $e=be[Le],Ne=null;if(u!==null)Ne=u.getViewport($e);else{let ut=d.getViewSubImage(f,$e);Ne=ut.viewport,Le===0&&(e.setRenderTargetTextures(v,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(v))}let Be=I[Le];Be===void 0&&(Be=new Ti,Be.layers.enable(Le),Be.viewport=new Ot,I[Le]=Be),Be.matrix.fromArray($e.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray($e.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),Le===0&&(O.matrix.copy(Be.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Ee===!0&&O.cameras.push(Be)}let le=n.enabledFeatures;if(le&&le.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&_){d=i.getBinding();let Le=d.getDepthInformation(be[0]);Le&&Le.isValid&&Le.texture&&m.init(Le,n.renderState)}if(le&&le.includes("camera-access")&&_){e.state.unbindTexture(),d=i.getBinding();for(let Le=0;Le<be.length;Le++){let $e=be[Le].camera;if($e){let Ne=g[$e];Ne||(Ne=new Fl,g[$e]=Ne);let Be=d.getCameraImage($e);Ne.sourceTexture=Be}}}}for(let be=0;be<b.length;be++){let Ee=E[be],le=b[be];Ee!==null&&le!==void 0&&le.update(Ee,he,c||o)}$&&$(J,he),he.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:he}),p=null}let Ae=new Ix;Ae.setAnimationLoop(ge),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},ME=new pt,Hx=new Ke;Hx.set(-1,0,0,0,1,0,0,0,1);TE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xr=null;hf=class{constructor(e={}){let{canvas:t=j_(),context:i=null,depth:n=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=gn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let _=u,m=new Set([Au,Eu,Tu]),g=new Set([gn,er,ua,so,Mu,bu]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},b=null,E=null,x=[],M=[],C=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_r,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,D=!1,I=null,O=null,L=null,k=null;this._outputColorSpace=Yi;let V=0,B=0,Q=null,q=-1,R=null,$=new Ot,ge=new Ot,Ae=null,J=new Ie(0),he=0,be=t.width,Ee=t.height,le=1,Oe=null,Tt=null,Le=new Ot(0,0,be,Ee),$e=new Ot(0,0,be,Ee),Ne=!1,Be=new gs,ut=new Yh,st=!1,K=!1,Ve=new pt,Dt=new U,mt=new Ot,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function Yt(){return Q===null?le:1}let H=i;function St(S,N){return t.getContext(S,N)}let ct,qe,me,et,Ue,Ge,P,T,Y,ae,re,_e,Se,Z,te,pe,F,ee,j,xe,fe,ve,ue;try{let S={alpha:!0,depth:n,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ne,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ie,!1),H===null){let N="webgl2";if(H=St(N,S),H===null)throw St(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(S){throw t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),Ze("WebGLRenderer: "+S.message),S}function Me(){ct=new Ow(H),ct.init(),fe=new vE(H,ct),qe=new Ew(H,ct,e,fe),me=new _E(H,ct),qe.reversedDepthBuffer&&f&&me.buffers.depth.setReversed(!0),O=H.createFramebuffer(),L=H.createFramebuffer(),k=H.createFramebuffer(),et=new kw(H),Ue=new nE,Ge=new xE(H,ct,me,Ue,qe,fe,et),P=new Uw(A),T=new VM(H),ve=new ww(H,T),Y=new Bw(H,T,et,ve),ae=new Vw(H,Y,T,ve,et),ee=new Hw(H,qe,Ge),te=new Aw(Ue),re=new iE(A,P,ct,qe,ve,te),_e=new bE(A,Ue),Se=new sE,Z=new uE(ct),F=new bw(A,P,me,ae,p,l),pe=new gE(A,ae,qe),ue=new wE(H,et,qe,me),j=new Tw(H,ct,et),xe=new zw(H,ct,et),et.programs=re.programs,A.capabilities=qe,A.extensions=ct,A.properties=Ue,A.renderLists=Se,A.shadowMap=pe,A.state=me,A.info=et}_!==gn&&(C=new Ww(_,t.width,t.height,a,n,s));let se=new rm(A,H);this.xr=se,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let S=ct.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ct.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(S){S!==void 0&&(le=S,this.setSize(be,Ee,!1))},this.getSize=function(S){return S.set(be,Ee)},this.setSize=function(S,N,W=!0){if(se.isPresenting){We("WebGLRenderer: Can't change size while VR device is presenting.");return}be=S,Ee=N,t.width=Math.floor(S*le),t.height=Math.floor(N*le),W===!0&&(t.style.width=S+"px",t.style.height=N+"px"),C!==null&&C.setSize(t.width,t.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(be*le,Ee*le).floor()},this.setDrawingBufferSize=function(S,N,W){be=S,Ee=N,le=W,t.width=Math.floor(S*W),t.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(_===gn){Ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){We("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy($)},this.getViewport=function(S){return S.copy(Le)},this.setViewport=function(S,N,W,z){S.isVector4?Le.set(S.x,S.y,S.z,S.w):Le.set(S,N,W,z),me.viewport($.copy(Le).multiplyScalar(Yt()).round())},this.getScissor=function(S){return S.copy($e)},this.setScissor=function(S,N,W,z){S.isVector4?$e.set(S.x,S.y,S.z,S.w):$e.set(S,N,W,z),me.scissor(ge.copy($e).multiplyScalar(Yt()).round())},this.getScissorTest=function(){return Ne},this.setScissorTest=function(S){me.setScissorTest(Ne=S)},this.setOpaqueSort=function(S){Oe=S},this.setTransparentSort=function(S){Tt=S},this.getClearColor=function(S){return S.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let z=0;if(S){let G=!1;if(Q!==null){let oe=Q.texture.format;G=m.has(oe)}if(G){let oe=Q.texture.type,ye=g.has(oe),ce=F.getClearColor(),Re=F.getClearAlpha(),Fe=ce.r,Ye=ce.g,ot=ce.b;ye?(y[0]=Fe,y[1]=Ye,y[2]=ot,y[3]=Re,H.clearBufferuiv(H.COLOR,0,y)):(w[0]=Fe,w[1]=Ye,w[2]=ot,w[3]=Re,H.clearBufferiv(H.COLOR,0,w))}else z|=H.COLOR_BUFFER_BIT}N&&(z|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&H.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),I=S},this.dispose=function(){t.removeEventListener("webglcontextlost",ne,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ie,!1),F.dispose(),Se.dispose(),Z.dispose(),Ge.dispose(),Ue.dispose(),P.dispose(),ae.dispose(),Y.dispose(),ve.dispose(),ue.dispose(),re.dispose(),se.dispose(),se.removeEventListener("sessionstart",xt),se.removeEventListener("sessionend",vt),oi.stop()};function ne(S){S.preventDefault(),vl("WebGLRenderer: Context Lost."),D=!0}function we(){vl("WebGLRenderer: Context Restored."),D=!1;let S=et.autoReset,N=pe.enabled,W=pe.autoUpdate,z=pe.needsUpdate,G=pe.type;Me(),et.autoReset=S,pe.enabled=N,pe.autoUpdate=W,pe.needsUpdate=z,pe.type=G}function ie(S){Ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Ce(S){let N=S.target;N.removeEventListener("dispose",Ce),tt(N)}function tt(S){Je(S),Ue.remove(S)}function Je(S){let N=Ue.get(S).programs;N!==void 0&&(N.forEach(function(W){re.releaseProgram(W)}),S.isShaderMaterial&&re.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,z,G,oe){N===null&&(N=je);let ye=G.isMesh&&G.matrixWorld.determinantAffine()<0,ce=Mt(S,N,W,z,G);me.setMaterial(z,ye);let Re=W.index,Fe=1;if(z.wireframe===!0){if(Re=Y.getWireframeAttribute(W),Re===void 0)return;Fe=2}let Ye=W.drawRange,ot=W.attributes.position,ke=Ye.start*Fe,dt=(Ye.start+Ye.count)*Fe;oe!==null&&(ke=Math.max(ke,oe.start*Fe),dt=Math.min(dt,(oe.start+oe.count)*Fe)),Re!==null?(ke=Math.max(ke,0),dt=Math.min(dt,Re.count)):ot!=null&&(ke=Math.max(ke,0),dt=Math.min(dt,ot.count));let hi=dt-ke;if(hi<0||hi===1/0)return;ve.setup(G,z,ce,W,Re);let zt,Nt=j;if(Re!==null&&(zt=T.get(Re),Nt=xe,Nt.setIndex(zt)),G.isMesh)z.wireframe===!0?(me.setLineWidth(z.wireframeLinewidth*Yt()),Nt.setMode(H.LINES)):Nt.setMode(H.TRIANGLES);else if(G.isLine){let Ui=z.linewidth;Ui===void 0&&(Ui=1),me.setLineWidth(Ui*Yt()),G.isLineSegments?Nt.setMode(H.LINES):G.isLineLoop?Nt.setMode(H.LINE_LOOP):Nt.setMode(H.LINE_STRIP)}else G.isPoints?Nt.setMode(H.POINTS):G.isSprite&&Nt.setMode(H.TRIANGLES);if(G.isBatchedMesh)if(ct.get("WEBGL_multi_draw"))Nt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{let Ui=G._multiDrawStarts,He=G._multiDrawCounts,$i=G._multiDrawCount,Et=Re?T.get(Re).bytesPerElement:1,Ts=Ue.get(z).currentProgram.getUniforms();for(let Oi=0;Oi<$i;Oi++)Ts.setValue(H,"_gl_DrawID",Oi),Nt.render(Ui[Oi]/Et,He[Oi])}else if(G.isInstancedMesh)Nt.renderInstances(ke,hi,G.count);else if(W.isInstancedBufferGeometry){let Ui=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,He=Math.min(W.instanceCount,Ui);Nt.renderInstances(ke,hi,He)}else Nt.render(ke,hi)};function Xe(S,N,W,z){I!==null&&S.isNodeMaterial&&I.setObject(z,S),st===!0&&te.setState(S,W,!1),S.transparent===!0&&S.side===kn&&S.forceSinglePass===!1?(S.side=Ni,S.needsUpdate=!0,ci(S,N,z),S.side=gr,S.needsUpdate=!0,ci(S,N,z),S.side=kn):ci(S,N,z)}this.compile=function(S,N,W=null){W===null&&(W=S),I!==null&&I.renderStart(S,N,W),E=Z.get(W),E.init(N),M.push(E),W.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),S!==W&&S.traverseVisible(function(G){G.isLight&&G.layers.test(N.layers)&&(E.pushLight(G),G.castShadow&&E.pushShadow(G))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),K=this.localClippingEnabled,st=te.init(this.clippingPlanes,K),st===!0&&te.setGlobalState(this.clippingPlanes,N),I!==null&&pe.render(E.state.shadowsArray,W,N);let z=new Set;return S.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;let oe=G.material;if(oe)if(Array.isArray(oe))for(let ye=0;ye<oe.length;ye++){let ce=oe[ye];Xe(ce,W,N,G),z.add(ce)}else Xe(oe,W,N,G),z.add(oe)}),E=M.pop(),I!==null&&I.renderEnd(),z},this.compileAsync=function(S,N,W=null){let z=this.compile(S,N,W);return new Promise(G=>{function oe(){if(z.forEach(function(ye){let Re=Ue.get(ye).currentProgram;(Re===void 0||Re.isReady())&&z.delete(ye)}),z.size===0){G(S);return}setTimeout(oe,10)}ct.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let Wt=null;function it(S){Wt&&Wt(S)}function xt(){oi.stop()}function vt(){oi.start()}let oi=new Ix;oi.setAnimationLoop(it),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(S){Wt=S,se.setAnimationLoop(S),S===null?oi.stop():oi.start()},se.addEventListener("sessionstart",xt),se.addEventListener("sessionend",vt),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;I!==null&&I.renderStart(S,N);let W=se.enabled===!0&&se.isPresenting===!0,z=C!==null&&(Q===null||W)&&C.begin(A,Q);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),se.enabled===!0&&se.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(se.cameraAutoUpdate===!0&&se.updateCamera(N),N=se.getCamera()),S.isScene===!0&&S.onBeforeRender(A,S,N,Q),E=Z.get(S,M.length),E.init(N),E.state.textureUnits=Ge.getTextureUnits(),M.push(E),Ve.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ut.setFromArrayCamera(N):Be.setFromProjectionMatrix(Ve,On,N.reversedDepth),K=this.localClippingEnabled,st=te.init(this.clippingPlanes,K),b=Se.get(S,x.length),b.init(),x.push(b),this.info.render.frame++,se.enabled===!0&&se.isPresenting===!0){let ye=A.xr.getDepthSensingMesh();ye!==null&&yt(ye,N,-1/0,A.sortObjects)}yt(S,N,0,A.sortObjects),b.finish(),I!==null&&I.updateLights(E.state.lightsArray),A.sortObjects===!0&&b.sort(Oe,Tt),qt=se.enabled===!1||se.isPresenting===!1||se.hasDepthSensing()===!1,qt&&F.addToRenderList(b,S),this.info.autoReset===!0&&this.info.reset(),st===!0&&te.beginShadows();let G=E.state.shadowsArray;if(pe.render(G,S,N),st===!0&&te.endShadows(),(z&&C.hasRenderPass())===!1){let ye=b.opaque,ce=b.transmissive;if(E.setupLights(),N.isArrayCamera){let Re=N.cameras;if(ce.length>0)for(let Fe=0,Ye=Re.length;Fe<Ye;Fe++){let ot=Re[Fe];Fi(ye,ce,S,ot)}qt&&F.render(S);for(let Fe=0,Ye=Re.length;Fe<Ye;Fe++){let ot=Re[Fe];jt(b,S,ot,ot.viewport)}}else ce.length>0&&Fi(ye,ce,S,N),qt&&F.render(S),jt(b,S,N)}Q!==null&&B===0&&(Ge.updateMultisampleRenderTarget(Q),Ge.updateRenderTargetMipmap(Q)),z&&C.end(A),S.isScene===!0&&S.onAfterRender(A,S,N),ve.resetDefaultState(),q=-1,R=null,M.pop(),M.length>0?(E=M[M.length-1],Ge.setTextureUnits(E.state.textureUnits),st===!0&&te.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,I!==null&&I.renderEnd()};function yt(S,N,W,z){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)E.pushLight(S),S.castShadow&&E.pushShadow(S);else if(S.isSprite){let ye=N.isArrayCamera?ut:Be;if(!S.frustumCulled||S.intersectsFrustum(ye)){z&&mt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ve);let ce=ae.update(S),Re=S.material;Re.visible&&b.push(S,ce,Re,W,mt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let ye=N.isArrayCamera?ut:Be;if(!S.frustumCulled||S.intersectsFrustum(ye)){let ce=ae.update(S),Re=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),mt.copy(S.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),mt.copy(ce.boundingSphere.center)),mt.applyMatrix4(S.matrixWorld).applyMatrix4(Ve)),Array.isArray(Re)){let Fe=ce.groups;for(let Ye=0,ot=Fe.length;Ye<ot;Ye++){let ke=Fe[Ye],dt=Re[ke.materialIndex];dt&&dt.visible&&b.push(S,ce,dt,W,mt.z,ke,N)}}else Re.visible&&b.push(S,ce,Re,W,mt.z,null,N)}}}let oe=S.children;for(let ye=0,ce=oe.length;ye<ce;ye++)yt(oe[ye],N,W,z)}function jt(S,N,W,z){let{opaque:G,transmissive:oe,transparent:ye}=S;E.setupLightsView(W),st===!0&&te.setGlobalState(A.clippingPlanes,W),z&&me.viewport($.copy(z)),G.length>0&&Ht(G,N,W),oe.length>0&&Ht(oe,N,W),ye.length>0&&Ht(ye,N,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Fi(S,N,W,z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[z.id]===void 0){let ke=ct.has("EXT_color_buffer_half_float")||ct.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[z.id]=new li(1,1,{generateMipmaps:!0,type:ke?xi:gn,minFilter:qr,samples:Math.max(4,qe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ht.workingColorSpace})}let oe=E.state.transmissionRenderTarget[z.id],ye=z.viewport||$;oe.setSize(ye.z*A.transmissionResolutionScale,ye.w*A.transmissionResolutionScale);let ce=A.getRenderTarget(),Re=A.getActiveCubeFace(),Fe=A.getActiveMipmapLevel();A.setRenderTarget(oe),A.getClearColor(J),he=A.getClearAlpha(),he<1&&A.setClearColor(16777215,.5),A.clear(),qt&&F.render(W);let Ye=A.toneMapping;A.toneMapping=_r;let ot=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),E.setupLightsView(z),st===!0&&te.setGlobalState(A.clippingPlanes,z),Ht(S,W,z),Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe),ct.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let dt=0,hi=N.length;dt<hi;dt++){let zt=N[dt],{object:Nt,geometry:Ui,material:He,group:$i}=zt;if(He.side===kn&&Nt.layers.test(z.layers)){let Et=He.side;He.side=Ni,He.needsUpdate=!0,ei(Nt,W,z,Ui,He,$i),He.side=Et,He.needsUpdate=!0,ke=!0}}ke===!0&&(Ge.updateMultisampleRenderTarget(oe),Ge.updateRenderTargetMipmap(oe))}A.setRenderTarget(ce,Re,Fe),A.setClearColor(J,he),ot!==void 0&&(z.viewport=ot),A.toneMapping=Ye}function Ht(S,N,W){let z=N.isScene===!0?N.overrideMaterial:null;for(let G=0,oe=S.length;G<oe;G++){let ye=S[G],{object:ce,geometry:Re,group:Fe}=ye,Ye=ye.material;Ye.allowOverride===!0&&z!==null&&(Ye=z),ce.layers.test(W.layers)&&ei(ce,N,W,Re,Ye,Fe)}}function ei(S,N,W,z,G,oe){I!==null&&G.isNodeMaterial&&I.setObject(S,G),S.onBeforeRender(A,N,W,z,G,oe),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),G.onBeforeRender(A,N,W,z,S,oe),G.transparent===!0&&G.side===kn&&G.forceSinglePass===!1?(G.side=Ni,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,S,oe),G.side=gr,G.needsUpdate=!0,A.renderBufferDirect(W,N,z,G,S,oe),G.side=kn):A.renderBufferDirect(W,N,z,G,S,oe),S.onAfterRender(A,N,W,z,G,oe)}function At(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function ci(S,N,W){N.isScene!==!0&&(N=je);let z=Ue.get(S),G=E.state.lights,oe=E.state.shadowsArray,ye=G.state.version,ce=re.getParameters(S,G.state,oe,N,W,E.state.lightProbeGridArray),Re=re.getProgramCacheKey(ce),Fe=z.programs;z.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Ye=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;z.envMap=P.get(S.envMap||z.environment,Ye),z.envMapRotation=z.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",Ce),Fe=new Map,z.programs=Fe,z.programVariants=new Map);let ot=Fe.get(Re);if(ot!==void 0){if(z.currentProgram===ot&&z.lightsStateVersion===ye)return Pt(S,ce),ot}else ce.uniforms=re.getUniforms(S),I!==null&&S.isNodeMaterial&&I.build(S,W,ce),S.onBeforeCompile(ce,A),ot=re.acquireProgram(ce,Re),Fe.set(Re,ot),z.uniforms=ce.uniforms;let ke=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(ke.clippingPlanes=te.uniform),Pt(S,ce),z.needsLights=X(S),z.lightsStateVersion=ye,z.needsLights&&(ke.ambientLightColor.value=G.state.ambient,ke.lightProbe.value=G.state.probe,ke.sunLights.value=G.state.sun,ke.sunLightShadows.value=G.state.sunShadow,ke.directionalLights.value=G.state.directional,ke.directionalLightShadows.value=G.state.directionalShadow,ke.spotLights.value=G.state.spot,ke.spotLightShadows.value=G.state.spotShadow,ke.rectAreaLights.value=G.state.rectArea,ke.ltc_1.value=G.state.rectAreaLTC1,ke.ltc_2.value=G.state.rectAreaLTC2,ke.pointLights.value=G.state.point,ke.pointLightShadows.value=G.state.pointShadow,ke.hemisphereLights.value=G.state.hemi,ke.sunShadowMatrix.value=G.state.sunShadowMatrix,ke.sunShadowCascade.value=G.state.sunShadowCascade,ke.directionalShadowMatrix.value=G.state.directionalShadowMatrix,ke.spotLightMatrix.value=G.state.spotLightMatrix,ke.spotLightMap.value=G.state.spotLightMap,ke.pointShadowMatrix.value=G.state.pointShadowMatrix),z.numLightProbeGrids=At(E.state.lightProbeGridArray),z.currentProgram=ot,z.uniformsList=null,ot}function Xn(S,N,W,z,G){let oe=Ue.get(S),ye=oe.currentProgram.id+","+z+","+G,ce=oe.programVariants.get(ye);return ce===void 0?(ce=ci(S,N,W),oe.programVariants.set(ye,ce)):(oe.currentProgram=ce,oe.uniformsList=null,oe.outputColorSpace=z,oe.toneMapping=G),ce}function Vt(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=fa.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function Pt(S,N){let W=Ue.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Mt(S,N,W,z,G){N.isScene!==!0&&(N=je),Ge.resetTextureUnits();let oe=N.fog,ye=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,ce=Q===null?A.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ht.workingColorSpace,Re=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Fe=P.get(z.envMap||ye,Re),Ye=z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ot=!!W.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ke=!!W.morphAttributes.position,dt=!!W.morphAttributes.normal,hi=!!W.morphAttributes.color,zt=_r;z.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(zt=A.toneMapping);let Nt=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ui=Nt!==void 0?Nt.length:0,He=Ue.get(z),$i=E.state.lights;if(st===!0&&(K===!0||S!==R)){let Zt=S===R&&z.id===q;te.setState(z,S,Zt)}let Et=!1,Ts=!1;z.version===He.__version?He.needsLights&&He.lightsStateVersion!==$i.state.version||G.isBatchedMesh&&He.batching===!1||!G.isBatchedMesh&&He.batching===!0||G.isBatchedMesh&&He.batchingColor===!0&&G._colorsTexture===null||G.isBatchedMesh&&He.batchingColor===!1&&G._colorsTexture!==null||G.isInstancedMesh&&He.instancing===!1||!G.isInstancedMesh&&He.instancing===!0||G.isSkinnedMesh&&He.skinning===!1||!G.isSkinnedMesh&&He.skinning===!0||G.isInstancedMesh&&He.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&He.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&He.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&He.instancingMorph===!1&&G.morphTexture!==null||He.envMap!==Fe||z.fog===!0&&He.fog!==oe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==te.numPlanes||He.numIntersection!==te.numIntersection)||He.vertexAlphas!==Ye||He.vertexTangents!==ot||He.morphTargets!==ke||He.morphNormals!==dt||He.morphColors!==hi||He.morphTargetsCount!==Ui||He.numLightProbeGrids!==At(E.state.lightProbeGridArray)?Et=!0:(He.outputColorSpace!==ce||He.toneMapping!==zt)&&(Ts=!0):(Et=!0,He.__version=z.version);let Oi=He.currentProgram;(Et===!0||Ts===!0)&&(Oi=Ts===!0?Xn(z,N,G,ce,zt):ci(z,N,G),I&&z.isNodeMaterial&&I.onUpdateProgram(z,Oi,He));let dc=!1,Jr=!1,Es=!1,bt=Oi.getUniforms(),Ri=He.uniforms;if(me.useProgram(Oi.program)&&(dc=!0,Jr=!0,Es=!0),z.id!==q&&(q=z.id,Jr=!0),dc||R!==S){me.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),bt.setValue(H,"projectionMatrix",S.projectionMatrix),bt.setValue(H,"viewMatrix",S.matrixWorldInverse);let Si=bt.map.cameraPosition;Si!==void 0&&Si.setValue(H,Dt.setFromMatrixPosition(S.matrixWorld)),qe.logarithmicDepthBuffer&&bt.setValue(H,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&bt.setValue(H,"isOrthographic",S.isOrthographicCamera===!0),R!==S&&(R=S,Jr=!0,Es=!0)}if(He.needsLights&&($i.state.sunShadowMap.length>0&&bt.setValue(H,"sunShadowMap",$i.state.sunShadowMap,Ge),$i.state.directionalShadowMap.length>0&&bt.setValue(H,"directionalShadowMap",$i.state.directionalShadowMap,Ge),$i.state.spotShadowMap.length>0&&bt.setValue(H,"spotShadowMap",$i.state.spotShadowMap,Ge),$i.state.pointShadowMap.length>0&&bt.setValue(H,"pointShadowMap",$i.state.pointShadowMap,Ge)),G.isSkinnedMesh){bt.setOptional(H,G,"bindMatrix"),bt.setOptional(H,G,"bindMatrixInverse");let Zt=G.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),bt.setValue(H,"boneTexture",Zt.boneTexture,Ge))}G.isBatchedMesh&&(bt.setOptional(H,G,"batchingTexture"),bt.setValue(H,"batchingTexture",G._matricesTexture,Ge),bt.setOptional(H,G,"batchingIdTexture"),bt.setValue(H,"batchingIdTexture",G._indirectTexture,Ge),bt.setOptional(H,G,"batchingColorTexture"),G._colorsTexture!==null&&bt.setValue(H,"batchingColorTexture",G._colorsTexture,Ge));let qn=W.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ee.update(G,W,Oi),(Jr||He.receiveShadow!==G.receiveShadow)&&(He.receiveShadow=G.receiveShadow,bt.setValue(H,"receiveShadow",G.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(Ri.envMapIntensity.value=N.environmentIntensity),Ri.dfgLUT!==void 0&&(Ri.dfgLUT.value=EE()),Jr){if(bt.setValue(H,"toneMappingExposure",A.toneMappingExposure),He.needsLights&&ws(Ri,Es),oe&&z.fog===!0&&_e.refreshFogUniforms(Ri,oe),_e.refreshMaterialUniforms(Ri,z,le,Ee,E.state.transmissionRenderTarget[S.id]),He.needsLights&&He.numLightProbeGrids>0){let Zt=v,Si=0;for(let Mr of E.state.lightProbeGridArray)Mr.texture!==null&&(Zt.textures[Si]=Mr.texture,Zt.min[Si]=Mr.boundingBox.min,Zt.max[Si]=Mr.boundingBox.max,Zt.resolution[Si]=Mr.resolution,Si++);for(let Mr in Zt)Zt[Mr].length=Si;Ri.probesSH.value=Zt.textures,Ri.probesMin.value=Zt.min,Ri.probesMax.value=Zt.max,Ri.probesResolution.value=Zt.resolution}fa.upload(H,Vt(He),Ri,Ge)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(fa.upload(H,Vt(He),Ri,Ge),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&bt.setValue(H,"center",G.center),bt.setValue(H,"modelViewMatrix",G.modelViewMatrix),bt.setValue(H,"normalMatrix",G.normalMatrix),bt.setValue(H,"modelMatrix",G.matrixWorld),z.uniformsGroups!==void 0){let Zt=z.uniformsGroups;for(let Si=0,Mr=Zt.length;Si<Mr;Si++){let gm=Zt[Si];ue.update(gm,Oi),ue.bind(gm,Oi)}}return Oi}function ws(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function X(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(S,N,W){let z=Ue.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(S.texture).__webglTexture=N,Ue.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:W,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=Ue.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){Q=S,V=N,B=W;let z=null,G=!1,oe=!1;if(S){let ce=Ue.get(S);if(ce.__useDefaultFramebuffer!==void 0){me.bindFramebuffer(H.FRAMEBUFFER,ce.__webglFramebuffer),$.copy(S.viewport),ge.copy(S.scissor),Ae=S.scissorTest,me.viewport($),me.scissor(ge),me.setScissorTest(Ae),q=-1;return}else if(ce.__webglFramebuffer===void 0)Ge.setupRenderTarget(S);else if(ce.__hasExternalTextures)Ge.rebindTextures(S,Ue.get(S.texture).__webglTexture,Ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ye=S.depthTexture;if(ce.__boundDepthTexture!==Ye){if(Ye!==null&&Ue.has(Ye)&&(S.width!==Ye.image.width||S.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ge.setupDepthRenderbuffer(S)}}let Re=S.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(oe=!0);let Fe=Ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Fe[N])?z=Fe[N][W]:z=Fe[N],G=!0):S.samples>0&&Ge.useMultisampledRTT(S)===!1?z=Ue.get(S).__webglMultisampledFramebuffer:Array.isArray(Fe)?z=Fe[W]:z=Fe,$.copy(S.viewport),ge.copy(S.scissor),Ae=S.scissorTest}else $.copy(Le).multiplyScalar(le).floor(),ge.copy($e).multiplyScalar(le).floor(),Ae=Ne;if(W!==0&&(z=O),me.bindFramebuffer(H.FRAMEBUFFER,z)&&me.drawBuffers(S,z),me.viewport($),me.scissor(ge),me.setScissorTest(Ae),G){let ce=Ue.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+N,ce.__webglTexture,W)}else if(oe){let ce=N;for(let Re=0;Re<S.textures.length;Re++){let Fe=Ue.get(S.textures[Re]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Re,Fe.__webglTexture,W,ce)}}else if(S!==null&&W!==0){let ce=Ue.get(S.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ce.__webglTexture,W)}q=-1};function de(S){let N=Ue.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=qe.textureFormatReadable(S.format),N.__typeReadable=qe.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,z,G,oe,ye,ce=0){if(!(S&&S.isWebGLRenderTarget)){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Re=Re[ye],Array.isArray(Re)&&(Re=Re[0])),Re){me.bindFramebuffer(H.FRAMEBUFFER,Re);try{let Fe=S.textures[ce],Ye=Fe.format,ot=Fe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ce);let ke=de(Fe);if(ke.__formatReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ke.__typeReadable===!1){Ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-z&&W>=0&&W<=S.height-G&&H.readPixels(N,W,z,G,fe.convert(Ye),fe.convert(ot),oe)}finally{let Fe=Q!==null?Ue.get(Q).__webglFramebuffer:null;me.bindFramebuffer(H.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,z,G,oe,ye,ce=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&ye!==void 0&&(Re=Re[ye],Array.isArray(Re)&&(Re=Re[0])),Re)if(N>=0&&N<=S.width-z&&W>=0&&W<=S.height-G){me.bindFramebuffer(H.FRAMEBUFFER,Re);let Fe=S.textures[ce],Ye=Fe.format,ot=Fe.type;S.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+ce);let ke=de(Fe);if(ke.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ke.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.bufferData(H.PIXEL_PACK_BUFFER,oe.byteLength,H.STREAM_READ),H.readPixels(N,W,z,G,fe.convert(Ye),fe.convert(ot),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let hi=Q!==null?Ue.get(Q).__webglFramebuffer:null;me.bindFramebuffer(H.FRAMEBUFFER,hi);let zt=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await tx(H,zt,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,dt),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,oe),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(dt),H.deleteSync(zt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let z=Math.pow(2,-W),G=Math.floor(S.image.width*z),oe=Math.floor(S.image.height*z),ye=N!==null?N.x:0,ce=N!==null?N.y:0;Ge.setTexture2D(S,0),H.copyTexSubImage2D(H.TEXTURE_2D,W,0,0,ye,ce,G,oe),me.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,z=null,G=0,oe=0){let ye,ce,Re,Fe,Ye,ot,ke,dt,hi,zt=S.isCompressedTexture?S.mipmaps[oe]:S.image;if(W!==null)ye=W.max.x-W.min.x,ce=W.max.y-W.min.y,Re=W.isBox3?W.max.z-W.min.z:1,Fe=W.min.x,Ye=W.min.y,ot=W.isBox3?W.min.z:0;else{let bt=Math.pow(2,-G);ye=Math.floor(zt.width*bt),ce=Math.floor(zt.height*bt),S.isDataArrayTexture?Re=zt.depth:S.isData3DTexture?Re=Math.floor(zt.depth*bt):Re=1,Fe=0,Ye=0,ot=0}z!==null?(ke=z.x,dt=z.y,hi=z.z):(ke=0,dt=0,hi=0);let Nt=fe.convert(N.format),Ui=fe.convert(N.type),He;N.isData3DTexture?(Ge.setTexture3D(N,0),He=H.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ge.setTexture2DArray(N,0),He=H.TEXTURE_2D_ARRAY):(Ge.setTexture2D(N,0),He=H.TEXTURE_2D),me.activeTexture(H.TEXTURE0),me.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,N.flipY),me.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),me.pixelStorei(H.UNPACK_ALIGNMENT,N.unpackAlignment);let $i=me.getParameter(H.UNPACK_ROW_LENGTH),Et=me.getParameter(H.UNPACK_IMAGE_HEIGHT),Ts=me.getParameter(H.UNPACK_SKIP_PIXELS),Oi=me.getParameter(H.UNPACK_SKIP_ROWS),dc=me.getParameter(H.UNPACK_SKIP_IMAGES);me.pixelStorei(H.UNPACK_ROW_LENGTH,zt.width),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,zt.height),me.pixelStorei(H.UNPACK_SKIP_PIXELS,Fe),me.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),me.pixelStorei(H.UNPACK_SKIP_IMAGES,ot);let Jr=S.isDataArrayTexture||S.isData3DTexture,Es=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let bt=Ue.get(S),Ri=Ue.get(N),qn=Ue.get(bt.__renderTarget),Zt=Ue.get(Ri.__renderTarget);me.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let Si=0;Si<Re;Si++)Jr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(S).__webglTexture,G,ot+Si),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(N).__webglTexture,oe,hi+Si)),H.blitFramebuffer(Fe,Ye,Fe+ye,Ye+ce,ke,dt,ke+ye,dt+ce,H.DEPTH_BUFFER_BIT,H.NEAREST);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(G!==0||S.isRenderTargetTexture||Ue.has(S)){let bt=Ue.get(S),Ri=Ue.get(N);me.bindFramebuffer(H.READ_FRAMEBUFFER,L),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,k);for(let qn=0;qn<Re;qn++)Jr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,bt.__webglTexture,G,ot+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,bt.__webglTexture,G),Es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ri.__webglTexture,oe,hi+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ri.__webglTexture,oe),G!==0?H.blitFramebuffer(Fe,Ye,Fe+ye,Ye+ce,ke,dt,ke+ye,dt+ce,H.COLOR_BUFFER_BIT,H.NEAREST):Es?H.copyTexSubImage3D(He,oe,ke,dt,hi+qn,Fe,Ye,ye,ce):H.copyTexSubImage2D(He,oe,ke,dt,Fe,Ye,ye,ce);me.bindFramebuffer(H.READ_FRAMEBUFFER,null),me.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Es?S.isDataTexture||S.isData3DTexture?H.texSubImage3D(He,oe,ke,dt,hi,ye,ce,Re,Nt,Ui,zt.data):N.isCompressedArrayTexture?H.compressedTexSubImage3D(He,oe,ke,dt,hi,ye,ce,Re,Nt,zt.data):H.texSubImage3D(He,oe,ke,dt,hi,ye,ce,Re,Nt,Ui,zt):S.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,oe,ke,dt,ye,ce,Nt,Ui,zt.data):S.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,oe,ke,dt,zt.width,zt.height,Nt,zt.data):H.texSubImage2D(H.TEXTURE_2D,oe,ke,dt,ye,ce,Nt,Ui,zt);me.pixelStorei(H.UNPACK_ROW_LENGTH,$i),me.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Et),me.pixelStorei(H.UNPACK_SKIP_PIXELS,Ts),me.pixelStorei(H.UNPACK_SKIP_ROWS,Oi),me.pixelStorei(H.UNPACK_SKIP_IMAGES,dc),oe===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&H.generateMipmap(He),me.unbindTexture()},this.initRenderTarget=function(S){Ue.get(S).__webglFramebuffer===void 0&&Ge.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ge.setTextureCube(S,0):S.isData3DTexture?Ge.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ge.setTexture2DArray(S,0):Ge.setTexture2D(S,0),me.unbindTexture()},this.resetState=function(){V=0,B=0,Q=null,me.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}}});function Vx({renderer:r,maxDpr:e=Math.min(window.devicePixelRatio||1,1.75),minDpr:t=1,minFps:i=42,onLevel:n=()=>{},warmup:s=900,maxLevel:o=4}={}){let a=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,l=a?Math.max(t,e*.8):e,c=a?1:0,h=()=>{r.setPixelRatio(l),n(c,l)};a&&h();let d=0,f=0,u=0,p=0,_=0,m=0;return{get level(){return c},get dpr(){return l},weak:a,frame(y=performance.now()){if(!p){p=y,u=y;return}let w=y-u;if(u=y,document.hidden||w>250){d=0,f=0,m=0;return}if(!(y-p<s||c>=o)){if(!d){d=y,f=0;return}if(f++,y-d>1200){let v=f*1e3/(y-d);if(d=y,f=0,m=v<i?m+1:0,_>=6&&m===1&&v>=i*.7)return;v<i&&l>t+.01?(l=Math.max(t,l*.75),c++,_=0,h()):v<i*.7&&c<o?(c++,_=0,n(c,l)):_=Math.min(7,_+1)}}}}}var Gx=It(()=>{});var df,Wx=It(()=>{yr();df=class extends kt{constructor(e,t={}){super(e),this.isWater=!0;let i=this,n=t.textureWidth!==void 0?t.textureWidth:512,s=t.textureHeight!==void 0?t.textureHeight:512,o=t.clipBias!==void 0?t.clipBias:0,a=t.alpha!==void 0?t.alpha:1,l=t.time!==void 0?t.time:0,c=t.waterNormals!==void 0?t.waterNormals:null,h=t.sunDirection!==void 0?t.sunDirection:new U(.70707,.70707,0),d=new Ie(t.sunColor!==void 0?t.sunColor:16777215),f=new Ie(t.waterColor!==void 0?t.waterColor:8355711),u=t.eye!==void 0?t.eye:new U(0,0,0),p=t.distortionScale!==void 0?t.distortionScale:20,_=t.side!==void 0?t.side:gr,m=t.fog!==void 0?t.fog:!1,g=new An,y=new U,w=new U,v=new U,b=new pt,E=new U(0,0,-1),x=new Ot,M=new U,C=new U,A=new Ot,D=new pt,I=new Ti,O=new li(n,s,{type:xi}),L={name:"MirrorShader",uniforms:Vn.merge([Te.fog,Te.lights,{normalSampler:{value:null},mirrorSampler:{value:null},alpha:{value:1},time:{value:0},size:{value:1},distortionScale:{value:20},textureMatrix:{value:new pt},sunColor:{value:new Ie(8355711)},sunDirection:{value:new U(.70707,.70707,0)},eye:{value:new U},waterColor:{value:new Ie(5592405)}}]),vertexShader:`
				uniform mat4 textureMatrix;
				uniform float time;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				#include <common>
				#include <fog_pars_vertex>
				#include <shadowmap_pars_vertex>
				#include <logdepthbuf_pars_vertex>

				void main() {
					mirrorCoord = modelMatrix * vec4( position, 1.0 );
					worldPosition = mirrorCoord.xyzw;
					mirrorCoord = textureMatrix * mirrorCoord;
					vec4 mvPosition =  modelViewMatrix * vec4( position, 1.0 );
					gl_Position = projectionMatrix * mvPosition;

				#include <beginnormal_vertex>
				#include <defaultnormal_vertex>
				#include <logdepthbuf_vertex>
				#include <fog_vertex>
				#include <shadowmap_vertex>
			}`,fragmentShader:`
				uniform sampler2D mirrorSampler;
				uniform float alpha;
				uniform float time;
				uniform float size;
				uniform float distortionScale;
				uniform sampler2D normalSampler;
				uniform vec3 sunColor;
				uniform vec3 sunDirection;
				uniform vec3 eye;
				uniform vec3 waterColor;

				varying vec4 mirrorCoord;
				varying vec4 worldPosition;

				vec4 getNoise( vec2 uv ) {
					vec2 uv0 = ( uv / 103.0 ) + vec2(time / 17.0, time / 29.0);
					vec2 uv1 = uv / 107.0-vec2( time / -19.0, time / 31.0 );
					vec2 uv2 = uv / vec2( 8907.0, 9803.0 ) + vec2( time / 101.0, time / 97.0 );
					vec2 uv3 = uv / vec2( 1091.0, 1027.0 ) - vec2( time / 109.0, time / -113.0 );
					vec4 noise = texture2D( normalSampler, uv0 ) +
						texture2D( normalSampler, uv1 ) +
						texture2D( normalSampler, uv2 ) +
						texture2D( normalSampler, uv3 );
					return noise * 0.5 - 1.0;
				}

				void sunLight( const vec3 surfaceNormal, const vec3 eyeDirection, float shiny, float spec, float diffuse, inout vec3 diffuseColor, inout vec3 specularColor ) {
					vec3 reflection = normalize( reflect( -sunDirection, surfaceNormal ) );
					float direction = max( 0.0, dot( eyeDirection, reflection ) );
					specularColor += pow( direction, shiny ) * sunColor * spec;
					diffuseColor += max( dot( sunDirection, surfaceNormal ), 0.0 ) * sunColor * diffuse;
				}

				#include <common>
				#include <packing>
				#include <bsdfs>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <lights_pars_begin>
				#include <shadowmap_pars_fragment>
				#include <shadowmask_pars_fragment>

				void main() {

					#include <logdepthbuf_fragment>
					vec4 noise = getNoise( worldPosition.xz * size );
					vec3 surfaceNormal = normalize( noise.xzy * vec3( 1.5, 1.0, 1.5 ) );

					vec3 diffuseLight = vec3(0.0);
					vec3 specularLight = vec3(0.0);

					vec3 worldToEye = eye-worldPosition.xyz;
					vec3 eyeDirection = normalize( worldToEye );
					sunLight( surfaceNormal, eyeDirection, 100.0, 2.0, 0.5, diffuseLight, specularLight );

					float distance = length(worldToEye);

					vec2 distortion = surfaceNormal.xz * ( 0.001 + 1.0 / distance ) * distortionScale;
					vec3 reflectionSample = vec3( texture2D( mirrorSampler, mirrorCoord.xy / mirrorCoord.w + distortion ) );

					float theta = max( dot( eyeDirection, surfaceNormal ), 0.0 );
					float rf0 = 0.02;
					float reflectance = rf0 + ( 1.0 - rf0 ) * pow( ( 1.0 - theta ), 5.0 );
					vec3 scatter = max( 0.0, dot( surfaceNormal, eyeDirection ) ) * waterColor;
					vec3 albedo = mix( ( sunColor * diffuseLight * 0.3 + scatter ) * getShadowMask(), reflectionSample + specularLight, reflectance );
					vec3 outgoingLight = albedo;
					gl_FragColor = vec4( outgoingLight, alpha );

					#include <tonemapping_fragment>
					#include <colorspace_fragment>
					#include <fog_fragment>	
				}`},k=new ri({name:L.name,uniforms:Vn.clone(L.uniforms),vertexShader:L.vertexShader,fragmentShader:L.fragmentShader,lights:!0,side:_,fog:m});k.uniforms.mirrorSampler.value=O.texture,k.uniforms.textureMatrix.value=D,k.uniforms.alpha.value=a,k.uniforms.time.value=l,k.uniforms.normalSampler.value=c,k.uniforms.sunColor.value=d,k.uniforms.waterColor.value=f,k.uniforms.sunDirection.value=h,k.uniforms.distortionScale.value=p,k.uniforms.eye.value=u,i.material=k,i.onBeforeRender=function(V,B,Q){if(w.setFromMatrixPosition(i.matrixWorld),v.setFromMatrixPosition(Q.matrixWorld),b.extractRotation(i.matrixWorld),y.set(0,0,1),y.applyMatrix4(b),M.subVectors(w,v),M.dot(y)>0)return;M.reflect(y).negate(),M.add(w),b.extractRotation(Q.matrixWorld),E.set(0,0,-1),E.applyMatrix4(b),E.add(v),C.subVectors(w,E),C.reflect(y).negate(),C.add(w),I.position.copy(M),I.up.set(0,1,0),I.up.applyMatrix4(b),I.up.reflect(y),I.lookAt(C),I.far=Q.far,I.updateMatrixWorld(),I.projectionMatrix.copy(Q.projectionMatrix),D.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),D.multiply(I.projectionMatrix),D.multiply(I.matrixWorldInverse),g.setFromNormalAndCoplanarPoint(y,w),g.applyMatrix4(I.matrixWorldInverse),x.set(g.normal.x,g.normal.y,g.normal.z,g.constant);let q=I.projectionMatrix;A.x=(Math.sign(x.x)+q.elements[8])/q.elements[0],A.y=(Math.sign(x.y)+q.elements[9])/q.elements[5],A.z=-1,A.w=(1+q.elements[10])/q.elements[14],x.multiplyScalar(2/x.dot(A)),q.elements[2]=x.x,q.elements[6]=x.y,q.elements[10]=x.z+1-o,q.elements[14]=x.w,u.setFromMatrixPosition(Q.matrixWorld);let R=V.getRenderTarget(),$=V.xr.enabled,ge=V.shadowMap.autoUpdate;i.visible=!1,V.xr.enabled=!1,V.shadowMap.autoUpdate=!1,V.setRenderTarget(O),V.state.buffers.depth.setMask(!0),V.autoClear===!1&&V.clear(),V.render(B,I),i.visible=!0,V.xr.enabled=$,V.shadowMap.autoUpdate=ge,V.setRenderTarget(R);let Ae=Q.viewport;Ae!==void 0&&V.state.viewport(Ae)}}}});var pa,sm=It(()=>{pa={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Rn,CE,om,RE,Ss,ma=It(()=>{yr();Rn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},CE=new js(-1,1,1,-1,0,1),om=class extends Ci{constructor(){super(),this.setAttribute("position",new Ut([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ut([0,2,0,0,2,0],2))}},RE=new om,Ss=class{constructor(e){this._mesh=new kt(RE,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,CE)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var ga,am=It(()=>{yr();ma();ga=class extends Rn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ri?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Vn.clone(e.uniforms),this.material=new ri({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ss(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var cc,pf,Xx=It(()=>{ma();cc=class extends Rn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){let n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}},pf=class extends Rn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var mf,qx=It(()=>{yr();sm();am();Xx();mf=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let i=e.getSize(new Pe);this._width=i.width,this._height=i.height,t=new li(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:xi}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ga(pa),this.copyPass.material.blending=Xr,this.timer=new Xl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),i=!1;for(let n=0,s=this.passes.length;n<s;n++){let o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}cc!==void 0&&(o instanceof cc?i=!0:o instanceof pf&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var gf,Yx=It(()=>{yr();ma();gf=class extends Rn{constructor(e,t,i=null,n=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ie}render(e,t,i){let n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}});var Zx,Jx=It(()=>{yr();Zx={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ie(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var _a,$x=It(()=>{yr();ma();sm();Jx();_a=class r extends Rn{constructor(e,t=1,i,n){super(),this.strength=t,this.radius=i,this.threshold=n,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new Ie(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new li(s,o,{type:xi,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new li(s,o,{type:xi,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new li(s,o,{type:xi,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}let a=Zx;this.highPassUniforms=Vn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ri({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Pe(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Vn.clone(pa.uniforms),this.blendMaterial=new ri({uniforms:this.copyUniforms,vertexShader:pa.vertexShader,fragmentShader:pa.fragmentShader,premultipliedAlpha:!0,blending:to,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ie,this._oldClearAlpha=1,this._basic=new ms,this._fsQuad=new Ss(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),n=Math.round(t/2);this.renderTargetBright.setSize(i,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,n),this.renderTargetsVertical[s].setSize(i,n),this.separableBlurMaterials[s].uniforms.invSize.value=new Pe(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(e,t,i,n,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=r.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],i=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(i*i))/i);let n=[],s=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;n.push((o*a+(o+1)*l)/c),s.push(c)}return new ri({defines:{KERNEL_PAIRS:n.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:n},gaussianWeights:{value:s}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ri({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};_a.BlurDirectionX=new Pe(1,0);_a.BlurDirectionY=new Pe(0,1)});var hc,Kx=It(()=>{hc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var _f,Qx=It(()=>{yr();ma();Kx();_f=class extends Rn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Vn.clone(hc.uniforms),this.material=new sa({name:hc.name,uniforms:this.uniforms,vertexShader:hc.vertexShader,fragmentShader:hc.fragmentShader}),this._fsQuad=new Ss(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ht.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ql?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Yl?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Zl?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===no?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===$l?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Kl?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Jl&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function lm(){let r=new Float32Array(64),e=0;return{arr:r,add(t,i,n,s){r.set([t,i,s,n],e++%16*4)},max:16}}function LE(r,e,{map:t,moveStrength:i=.35,tapStrength:n=1}={}){let s=0,o=0,a=0,l=d=>{let f=r.getBoundingClientRect(),u=(d.clientX-f.left)/f.width,p=1-(d.clientY-f.top)/f.height;return t?t(u,p):[u,p]},c=d=>{let f=performance.now();if(f-s<55)return;let u=Math.hypot(d.clientX-o,d.clientY-a);if(o=d.clientX,a=d.clientY,s=f,u<4)return;let p=l(d);p&&e(p[0],p[1],Math.min(1,u/60)*i)},h=d=>{let f=l(d);f&&e(f[0],f[1],n)};return r.addEventListener("pointermove",c,{passive:!0}),r.addEventListener("pointerdown",h,{passive:!0}),()=>{r.removeEventListener("pointermove",c),r.removeEventListener("pointerdown",h)}}function tv(r,e={}){let t=Object.assign({source:null,host:r.parentElement,dpr:1.5,amp:.035,freq:60,speed:.3,spec:.8,swell:1,tint:[0,0,0],tintAmt:0,horizon:0,focus:[.5,.5],autoDrops:2.6,reduced:!1,interactive:!0,autoVisible:!0},e),i=r.getContext("webgl",{antialias:!1,premultipliedAlpha:!1,alpha:!1});if(!i)return null;let n=(D,I)=>{let O=i.createShader(D);if(i.shaderSource(O,I),i.compileShader(O),!i.getShaderParameter(O,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(O));return O},s=i.createProgram();i.attachShader(s,n(i.VERTEX_SHADER,PE)),i.attachShader(s,n(i.FRAGMENT_SHADER,IE)),i.linkProgram(s),i.useProgram(s);let o=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,o),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),i.STATIC_DRAW);let a=i.getAttribLocation(s,"p");i.enableVertexAttribArray(a),i.vertexAttribPointer(a,2,i.FLOAT,!1,0,0);let l=D=>i.getUniformLocation(s,D),c=i.createTexture();i.bindTexture(i.TEXTURE_2D,c),[[i.TEXTURE_MIN_FILTER,i.LINEAR],[i.TEXTURE_MAG_FILTER,i.LINEAR],[i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE],[i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE]].forEach(([D,I])=>i.texParameteri(i.TEXTURE_2D,D,I));let h=1,d=1,f=!1;function u(D){try{i.bindTexture(i.TEXTURE_2D,c),i.texImage2D(i.TEXTURE_2D,0,i.RGB,i.RGB,i.UNSIGNED_BYTE,D),h=D.naturalWidth||D.width,d=D.naturalHeight||D.height,f=!0,b(),C()}catch(I){console.info("[fx-water-ripple] Textur nicht nutzbar (file:// braucht data:-URL):",I.message),f=!1}}let p=lm(),_=0,m=!1,g=0,y=0,w=0,v=!1;function b(){let D=r.width,I=r.height,O=D/I,L=h/d,k=1,V=1;O>L?V=L/O:k=O/L,i.uniform2f(l("uCover"),k,V),i.uniform2f(l("uCoverOff"),(1-k)*t.focus[0],(1-V)*(1-t.focus[1])),i.uniform1f(l("uAspect"),O)}function E(){let D=Math.min(devicePixelRatio||1,t.dpr),I=Math.max(2,Math.round(r.clientWidth*D)),O=Math.max(2,Math.round(r.clientHeight*D));(I!==r.width||O!==r.height)&&(r.width=I,r.height=O,i.viewport(0,0,I,O),b())}i.uniform1i(l("uTex"),0),i.uniform1f(l("uFreq"),t.freq),i.uniform1f(l("uSpeed"),t.speed),i.uniform1f(l("uAmp"),t.amp),i.uniform1f(l("uSpec"),t.spec),i.uniform1f(l("uSwell"),t.reduced?0:t.swell),i.uniform3fv(l("uTint"),t.tint),i.uniform1f(l("uTintAmt"),t.tintAmt),i.uniform1f(l("uHorizon"),t.horizon);function x(){f&&(i.uniform1f(l("uTime"),_),i.uniform4fv(l("uDrops"),p.arr),i.drawArrays(i.TRIANGLES,0,3))}function M(D){let I=Math.min(.05,(D-(y||D))/1e3);y=D,_+=I,t.autoDrops&&_>w&&(p.add(.12+Math.random()*.76,.06+Math.random()*(t.horizon?t.horizon-.12:.5),.35+Math.random()*.4,_),w=_+t.autoDrops*(.6+Math.random()*.8)),x(),m&&(g=requestAnimationFrame(M))}function C(){E(),x()}let A={canvas:r,setSource:u,resize:()=>{E(),x()},renderOnce:C,drop(D,I,O=1){p.add(D,I,O,_),m||(A.start(),setTimeout(()=>!v&&A.stop(),4200))},start(){t.reduced||m||(m=!0,y=0,g=requestAnimationFrame(M))},stop(){m=!1,cancelAnimationFrame(g)},setVisible(D){v=D,D?A.start():A.stop()}};if(t.interactive&&!t.reduced&&LE(t.host,(D,I,O)=>p.add(D,I,O,_)),addEventListener("resize",()=>requestAnimationFrame(A.resize)),t.source){let D=t.source;D.complete===!1?D.addEventListener("load",()=>u(D),{once:!0}):u(D)}return E(),t.autoVisible&&"IntersectionObserver"in window&&new IntersectionObserver(D=>A.setVisible(D[0].isIntersecting),{rootMargin:"80px"}).observe(r),A}var jx,PE,IE,ev,cm=It(()=>{jx=`
uniform vec4 uDrops[16]; // x,y (0..1, y nach oben), t0, St\xE4rke
uniform float uTime, uAspect, uFreq, uSpeed;
vec2 rippleOffset(vec2 uv, out float hgt){
  vec2 off = vec2(0.); hgt = 0.;
  for (int i = 0; i < 16; i++) {
    vec4 d = uDrops[i]; if (d.w <= 0.0) continue;
    float age = uTime - d.z; if (age < 0.0 || age > 4.0) continue;
    vec2 dv = (uv - d.xy) * vec2(uAspect, 1.0); float dist = length(dv);
    float front = age * uSpeed; float x = dist - front;
    float env = exp(-x * x * 90.0) * exp(-age * 1.15) * d.w / (1.0 + dist * 6.0);
    float w = sin(x * uFreq) * env; hgt += w;
    off += (dist > 1e-4 ? dv / dist : vec2(0.)) * cos(x * uFreq) * env;
  }
  return off;
}`,PE="attribute vec2 p; varying vec2 vUv; void main(){ vUv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }",IE=`precision mediump float; varying vec2 vUv; uniform sampler2D uTex; uniform vec2 uCover; uniform vec2 uCoverOff;
uniform float uAmp, uSpec, uSwell, uHorizon; uniform vec3 uTint; uniform float uTintAmt;
${jx}
void main(){
  float h; vec2 off = rippleOffset(vUv, h);
  // sanfte Grundd\xFCnung
  float s = sin(vUv.x * 38.0 + uTime * 1.3) * sin(vUv.y * 61.0 - uTime * 1.1) + sin((vUv.x + vUv.y) * 23.0 + uTime * .7);
  off += vec2(s * .0012, s * .0018) * uSwell; h += s * .03 * uSwell;
  float m = uHorizon > 0. ? smoothstep(uHorizon, uHorizon - .07, vUv.y) : 1.; off *= m; h *= m;
  vec2 uv = vUv + off * uAmp;
  vec2 tuv = uCoverOff + uv * uCover; tuv.y = 1.0 - tuv.y;
  vec3 c = texture2D(uTex, clamp(tuv, 0.001, .999)).rgb;
  c = mix(c, uTint, uTintAmt);
  vec3 n = normalize(vec3(-off * 60.0, 1.0)); float sp = pow(max(dot(n, normalize(vec3(-.4, .55, .75))), 0.), 28.0);
  c += sp * uSpec * .55 + h * .06 * uSpec;
  gl_FragColor = vec4(c, 1.0);
}`;ev={uniforms:{tDiffuse:{value:null},uDrops:{value:null},uTime:{value:0},uAspect:{value:1},uFreq:{value:60},uSpeed:{value:.33},uAmp:{value:.03},uHorizon:{value:.42},uOn:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`uniform sampler2D tDiffuse; uniform float uAmp, uHorizon, uOn; varying vec2 vUv; ${jx}
  void main(){ float h; vec2 off = rippleOffset(vUv, h); float m = smoothstep(uHorizon, uHorizon - .06, vUv.y) * uOn;
    vec4 c = texture2D(tDiffuse, vUv + off * uAmp * m); c.rgb += max(h, 0.) * .10 * m; gl_FragColor = c; }`}});function nv(){try{let r=document.createElement("canvas");return!!(window.WebGL2RenderingContext&&r.getContext("webgl2"))}catch{return!1}}function bs(r,e){let t=Math.sin(r*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function rv(r,e){let t=Math.floor(r),i=Math.floor(e),n=r-t,s=e-i,o=n*n*(3-2*n),a=s*s*(3-2*s),l=bs(t,i),c=bs(t+1,i),h=bs(t,i+1),d=bs(t+1,i+1);return l+(c-l)*o+(h-l)*a+(l-c-h+d)*o*a}function xf(r,e,t=5){let i=0,n=.5,s=1,o=0;for(let a=0;a<t;a++)i+=n*rv(r*s,e*s),o+=n,n*=.5,s*=2.03;return i/o}function DE(r,e,t=5){let i=0,n=.5,s=1,o=0;for(let a=0;a<t;a++)i+=n*(1-Math.abs(2*rv(r*s,e*s)-1))**2,o+=n,n*=.5,s*=2.1;return i/o}function FE(r){return .8+Math.max(0,r-13.5)*.66}function UE(r,e){return Ji(Ms.x0-3,Ms.x0,r)*(1-Ji(Ms.x1,Ms.x1+8,r))*Ji(Ms.z0-6,Ms.z0,e)*(1-Ji(Ms.z1,Ms.z1+6,e))}function ov(r,e){return Math.max(Math.abs(r-sv(e))-NE(e),e-46,-230-e)}function iv(r,e){let t=ov(r,e),i;if(t<0)i=Math.max(-5,t*.45);else{let s=xf(r*.016+3,e*.016-7),o=DE(r*.011+11,e*.011+2),a=1+Ji(-40,-230,e)*1.1;i=(1-Math.exp(-t*.2))*2.4+t*.09+Ji(10,95,t)**1.3*(24+o*44)*a*(.55+.7*s)+xf(r*.09,e*.09,3)*3.5*Ji(1,18,t)}let n=UE(r,e);return n>0&&(i=i*(1-n)+Math.max(FE(r),r<13?.6+(r-11)*.1:0)*n),i}function uc(r,e,t,i=!0){let n=document.createElement("canvas");n.width=r,n.height=e,t(n.getContext("2d"),r,e);let s=new Dl(n);return i&&(s.colorSpace=Yi),s}function OE(){let e=new Float32Array(65536),t=[];for(let i=0;i<14;i++)t.push([Math.floor(1+si()*9)*(si()<.5?-1:1),Math.floor(1+si()*9),si()*6.28,.4+si()]);for(let i=0;i<256;i++)for(let n=0;n<256;n++){let s=0;for(let[o,a,l,c]of t)s+=Math.sin((o*n+a*i)/256*6.2832+l)*c/Math.hypot(o,a);e[i*256+n]=s}return uc(256,256,i=>{let n=i.createImageData(256,256);for(let s=0;s<256;s++)for(let o=0;o<256;o++){let a=e[s*256+(o+256-1)%256],l=e[s*256+(o+1)%256],c=e[(s+256-1)%256*256+o],h=e[(s+1)%256*256+o],d=(a-l)*1.6,f=(c-h)*1.6,u=1,p=Math.hypot(d,f,u),_=(s*256+o)*4;n.data[_]=(d/p*.5+.5)*255,n.data[_+1]=(f/p*.5+.5)*255,n.data[_+2]=(u/p*.5+.5)*255,n.data[_+3]=255}i.putImageData(n,0,0)},!1)}function BE(r,e){let t=e,i=()=>(t=t*16807%2147483647)/2147483647;return uc(r*32,64,(n,s,o)=>{for(let a=0;a<r;a++){let l=i(),c=a*32,h=l<.18?.12:.55+i()*.45,d=n.createLinearGradient(0,0,0,o);d.addColorStop(0,`rgba(255,${190+i()*30|0},${120+i()*40|0},${h*.75})`),d.addColorStop(.7,`rgba(255,${170+i()*30|0},${100+i()*30|0},${h})`),d.addColorStop(1,`rgba(120,70,40,${h*.8})`),n.fillStyle="#000",n.fillRect(c,0,32,o),n.fillStyle=d,n.fillRect(c+2,3,28,o-6),i()<.5&&(n.fillStyle="rgba(30,18,10,.55)",n.fillRect(c+4+i()*10,o*.62,10+i()*10,o*.38)),i()<.35&&(n.fillStyle="rgba(255,240,220,.25)",n.fillRect(c+2,3,7,o-6))}})}function zE(){return uc(256,128,(r,e,t)=>{for(let s=0;s<70;s++){let o=si()*e,a=t*(.35+si()*.35),l=20+si()*50,c=r.createRadialGradient(o,a,0,o,a,l);c.addColorStop(0,"rgba(255,255,255,.10)"),c.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=c,r.fillRect(0,0,e,t)}let i=r.createLinearGradient(0,0,e,0);r.globalCompositeOperation="destination-in",i.addColorStop(0,"rgba(0,0,0,0)"),i.addColorStop(.25,"rgba(0,0,0,1)"),i.addColorStop(.75,"rgba(0,0,0,1)"),i.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=i,r.fillRect(0,0,e,t);let n=r.createLinearGradient(0,0,0,t);n.addColorStop(0,"rgba(0,0,0,0)"),n.addColorStop(.45,"rgba(0,0,0,1)"),n.addColorStop(.6,"rgba(0,0,0,1)"),n.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=n,r.fillRect(0,0,e,t)})}function av(r,{mobile:e=!1}={}){let t=new hf({canvas:r,antialias:!1,powerPreference:"high-performance",alpha:!1,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio||1,e?1.5:1.75)),t.outputColorSpace=Yi,t.toneMapping=no,t.shadowMap.enabled=!0,t.shadowMap.type=eo;let i=k0(new bl);i.fog=new Ml(2474,30,260);let n=new Ti(38,1,.3,1200),s={uTop:{value:new Ie},uHor:{value:new Ie},uSunDir:{value:new U},uSunCol:{value:new Ie},uStars:{value:0},uNight:{value:0},uTime:{value:0}},o=new kt(new zl(600,48,24),new ri({uniforms:s,side:Ni,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDir; void main(){ vDir = normalize(position); vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p; gl_Position.z = gl_Position.w; }",fragmentShader:`
      uniform vec3 uTop,uHor,uSunDir,uSunCol; uniform float uStars,uNight,uTime; varying vec3 vDir;
      float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
      void main(){
        vec3 d = normalize(vDir); float e = max(d.y, -0.2);
        vec3 col = mix(uHor, uTop, pow(smoothstep(-0.02, 0.55, e), 0.6));
        float s = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunCol * (pow(s, 6.0)*0.35 + pow(s, 64.0)*0.6) * (1.0 - uNight*0.85);
        col += uSunCol * smoothstep(0.9993, 0.9997, s) * (1.0 - uNight) * 3.0;           // sun disc
        col += vec3(0.8,0.85,1.0) * smoothstep(0.99955, 0.9997, s) * uNight * 1.4;      // moon disc
        // stars
        vec2 uv = vec2(atan(d.z, d.x)*120.0, asin(clamp(d.y,-1.,1.))*120.0);
        vec2 id = floor(uv); vec2 f = fract(uv) - 0.5;
        float r = h21(id); float star = step(0.972, r) * smoothstep(0.08, 0.0, length(f - (vec2(h21(id+1.3), h21(id+7.1))-0.5)*0.6));
        star *= 0.6 + 0.4*sin(uTime*2.0 + r*60.0);
        col += star * uStars * smoothstep(0.02, 0.2, e) * 2.4;
        // milky band
        float band = exp(-pow(dot(d, normalize(vec3(0.4,0.5,-0.75)))*4.0, 2.0)) * smoothstep(0.05,0.4,e);
        col += vec3(0.35,0.4,0.6) * band * uStars * 0.08;
        gl_FragColor = vec4(col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}));o.frustumCulled=!1,o.renderOrder=-10,i.add(o);let a=new Hl(16777215,2236962,1);i.add(a);let l=new Wl(16777215,2);l.castShadow=!0,l.shadow.mapSize.set(e?1024:2048,e?1024:2048);let c=l.shadow.camera;c.left=-26,c.right=26,c.top=26,c.bottom=-26,c.near=1,c.far=160,l.shadow.bias=-6e-4,l.shadow.normalBias=.04,l.target.position.set(17,3,-4),i.add(l,l.target);let h=360,d=340,f=e?150:220,u=new jn(h,d,f,f);u.rotateX(-Math.PI/2),u.translate(0,0,-110);let p=u.attributes.position;for(let X=0;X<p.count;X++)p.setY(X,iv(p.getX(X),p.getZ(X)));u.computeVertexNormals();let _=u.attributes.normal,m=new Float32Array(p.count*3),g=Gn("#1b261c"),y=Gn("#46552f"),w=Gn("#5a5652"),v=Gn("#e9eef4"),b=Gn("#7d7464"),E=Gn("#25302c"),x=new Ie;for(let X=0;X<p.count;X++){let de=p.getX(X),S=p.getY(X),N=p.getZ(X),W=_.getY(X),z=xf(de*.08,N*.08,3);S<.05?x.copy(E).lerp(b,Ji(-1.5,0,S)):(x.copy(g).lerp(y,Ji(.55,.8,z)*.6),S<.9&&x.lerp(b,1-Ji(.2,.9,S)),x.lerp(w,Ji(.82,.62,W)*.9+Ji(22,34,S)*.6),x.lerp(v,Ji(34+z*10,42+z*10,S)*Ji(.45,.7,W))),x.toArray(m,X*3)}u.setAttribute("color",new mn(m,3));let M=new kt(u,new _i({vertexColors:!0,roughness:.95,metalness:0}));M.receiveShadow=!0,i.add(M);let C=new Ul(1,1,7,1);C.translate(0,.5,0);let A=e?2600:5200,D=new Ks(C,new _i({color:16777215,roughness:.9,flatShading:!0}),A),I=new pt,O=new Bn,L=new U,k=new U,V=new Ie,B=0,Q=0;for(;B<A&&Q++<A*12;){let X=(si()-.5)*300,de=40-si()*280,S=iv(X,de);if(S<.7||S>30||ov(X,de)<1.5||X>10&&X<38&&de>-19&&de<11&&!(X>30||de<-15||de>7)||xf(X*.03+9,de*.03,3)<.42+S*.008)continue;let W=.8+si()*1.3+(S<8?.4:0);k.set(X,S-.2,de),L.set(W*.55,W*(2.6+si()*1.4),W*.55),O.setFromAxisAngle(new U(0,1,0),si()*6.28),I.compose(k,O,L),D.setMatrixAt(B,I),V.setHSL(.33+si()*.06,.25+si()*.15,.07+si()*.07),D.setColorAt(B,V),B++}D.count=B,D.castShadow=!0,D.receiveShadow=!0,i.add(D);let q=OE();q.wrapS=q.wrapT=$s;let R=(navigator.hardwareConcurrency||8)<=4?384:e?512:1024,$=new df(new jn(420,420),{textureWidth:R,textureHeight:R,waterNormals:q,sunDirection:new U,sunColor:16777215,waterColor:1780794,distortionScale:.6,fog:!0});$.rotation.x=-Math.PI/2,$.position.set(0,0,-110),$.material.uniforms.size.value=3.5,i.add($);let ge=new Qn;i.add(ge);let Ae=new _i({color:14209218,roughness:.85}),J=new _i({color:9406331,roughness:.9}),he=new _i({color:10252104,roughness:.75}),be=new _i({color:4863270,roughness:.85}),Ee=[],le=(X,de,S,N,W,z,G,oe=ge)=>{let ye=new kt(new pr(X,de,S),N);return ye.position.set(W,z,G),ye.castShadow=ye.receiveShadow=!0,oe.add(ye),ye};function Oe(X,de,S,N,W,z,G=-Math.PI/2){let oe=BE(Math.max(3,Math.round(X/1.1)),z),ye=new _i({color:1581611,roughness:.12,metalness:.55,emissive:16777215,emissiveMap:oe,emissiveIntensity:.3});Ee.push(ye);let ce=new kt(new jn(X,de),ye);return ce.position.set(S,N,W),ce.rotation.y=G,ge.add(ce),ce}let Tt=new pr(.07,1,.09);function Le(X,de,S,N,W,z=.24){let G=Math.floor((W-N)/z),oe=new Ks(Tt,he,G);for(let ye=0;ye<G;ye++)I.compose(k.set(X,de+S/2,N+ye*z),O.identity(),L.set(1,S,1)),oe.setMatrixAt(ye,I);oe.castShadow=!0,ge.add(oe)}[[0,13.6,-12.5,6.5],[1,16,-11,5],[2,18.4,-13.5,3.2],[3,20.8,-9,1.5]].forEach(([X,de,S,N],W)=>{let z=.8+X*1.6,G=N-S,oe=(S+N)/2,ye=7;le(ye,.24,G+.6,Ae,de+ye/2-.3,z+1.56,oe),le(ye-.6,1.36,G,J,de+ye/2+.2,z+.7,oe),Oe(G-.2,1.22,de-.08,z+.68,oe,11+W*31),le(.06,.5,G+.4,new _i({color:2106922,roughness:.2,metalness:.6,transparent:!0,opacity:.35}),de-.32,z+1.85,oe),W%2===1?Le(de-.18,z+.02,1.4,S+G*.5,N-.2):Le(de-.18,z+.02,1.4,S+.2,S+G*.28),le(.5,.25,G*.6,new _i({color:3095333,roughness:1}),de+ye-1,z+1.8,oe+G*.1)});let Ne=15.2,Be=-15.2,ut=7.6;le(4.6,ut,4.6,be,Ne+1.6,.8+ut/2,Be),le(5,.24,5,Ae,Ne+1.6,.8+ut+.12,Be);for(let X=0;X<4;X++)Oe(4.4,1.2,Ne-.72,1.55+X*1.8,Be,100+X*17);for(let X=0;X<4;X++)Oe(4.4,1.2,Ne+1.6,1.55+X*1.8,Be+2.32,200+X*13,0);Le(Ne-.78,.8,ut,Be-2.3,Be-1.1,.2),le(3.2,.7,7.2,Ae,12,.55,-6.3);let st=new _i({color:2919573,roughness:.5,metalness:.1,emissive:2738121,emissiveIntensity:.1}),K=new kt(new jn(2.8,6.8),st);K.rotation.x=-Math.PI/2,K.position.set(12,.91,-6.3),ge.add(K);let Ve=1.8,Dt=13.2,mt=2.5;le(Dt-mt,.14,1.4,he,(Dt+mt)/2,.42,Ve);for(let X=mt+.3;X<Dt;X+=1.6)le(.12,1.2,.12,be,X,-.2,Ve-.62),le(.12,1.2,.12,be,X,-.2,Ve+.62);let je=1.3;le(2.6,.16,2.6,he,je,.42,Ve),le(2.2,2,2.2,be,je,1.5,Ve),le(2.5,.12,2.5,be,je,2.56,Ve);let qt=Oe(1.2,.8,je-1.11,1.55,Ve,999),Yt=new _i({color:2236962,emissive:16758123,emissiveIntensity:.2}),H=[],St=uc(128,128,(X,de,S)=>{let N=X.createRadialGradient(64,64,0,64,64,64);N.addColorStop(0,"rgba(255,199,124,.9)"),N.addColorStop(.58,"rgba(255,163,70,.29)"),N.addColorStop(1,"rgba(255,154,56,0)"),X.fillStyle=N,X.fillRect(0,0,de,S)});for(let X=mt+1;X<Dt;X+=2.4){let de=Yt.clone();le(.092,.31,.092,be,X,.66,Ve+.62),le(.104,.145,.104,de,X,.888,Ve+.62),le(.14,.035,.14,be,X,.975,Ve+.62);let S=new kt(new jn(1.75,1.08),new ms({map:St,transparent:!0,blending:to,depthWrite:!1}));S.rotation.x=-Math.PI/2,S.position.set(X,.521,Ve+.15),ge.add(S),H.push({lamp:de,wash:S})}let ct=new Ks(new pr((Dt-mt)/60-.009,.035,1.39),he,60);for(let X=0;X<60;X++)ct.setMatrixAt(X,I.makeTranslation(mt+(X+.5)*(Dt-mt)/60,.5,Ve)),ct.setColorAt(X,new Ie().setScalar(.69+.26*bs(X,59)));ct.receiveShadow=!0,ge.add(ct);let qe=new _i({color:12433059,roughness:.27,metalness:.61});for(let X of[3.06,3.54]){let de=new mr([new U(X,.51,Ve-.45),new U(X,.9,Ve-.59),new U(X,.89,Ve-.88),new U(X,.41,Ve-.94),new U(X,-.34,Ve-.94)]);ge.add(new kt(new ra(de,24,.024,8,!1),qe))}for(let X of[.34,.11,-.12])le(.48,.039,.096,qe,3.3,X,Ve-.94);let me=uc(256,256,(X,de,S)=>{X.fillStyle="#777",X.fillRect(0,0,de,S);for(let N=0;N<140;N++)X.fillStyle=N%2?"#ffffff42":"#121f2b40",X.beginPath(),X.ellipse(de*bs(17,N),S*bs(N,36),7+32*bs(N,8),2.7,.11,0,Math.PI*2),X.fill()},!1);me.wrapS=me.wrapT=$s,me.repeat.set(2,5),st.bumpMap=me,st.bumpScale=.021,st.roughness=.21;let et=new Qn;i.add(et);let Ue=[],Ge=32;for(let X=0;X<=Ge;X++){let de=X/Ge,S=3.45*(de-.5),N=.648*Math.pow(Math.sin(Math.PI*de),.69);Ue.push({x:S,y:.34+.096*(2*de-1)**2,b:N})}let P=[];for(let X of[-1,1]){for(let N=0;N<4;N++){let W=[],z=[];for(let oe=0;oe<=Ge;oe++){let{x:ye,y:ce,b:Re}=Ue[oe];for(let Ye=0;Ye<2;Ye++){let ot=(N+Ye)/4;W.push(ye,-.12+(ce+.12)*ot,X*Re*(Math.pow(ot,.55)+.018*Ye))}let Fe=2*oe;oe&&z.push(Fe-2,Fe-1,Fe,Fe,Fe-1,Fe+1)}let G=new Ci;G.setAttribute("position",new Ut(W,3)),G.setIndex(z),G.computeVertexNormals(),et.add(new kt(G,new _i({color:[1915709,1915197,2639686,15916733][N],side:kn,roughness:.51})))}let de=Ue.map(({x:N,y:W,b:z})=>new U(N,W,X*z)),S=new ra(new mr(de),36,.027,6,!1);et.add(new kt(S,new _i({color:11696449,roughness:.45})))}let T=new _i({color:11366719,roughness:.6});for(let X of[7,15,24]){let de=Ue[X];le(.238,.044,de.b*1.89,T,de.x,.25,0,et)}let Y=new Il(new Ci().setFromPoints(Array.from({length:15},()=>new U)),new na({color:11966567}));Y.frustumCulled=!1,i.add(Y);let ae=new U(3.55,.515,Ve+.74),re=new U;function _e(X){et.position.set(5.1+.044*Math.cos(X*.56),.021*Math.sin(X*1.12),Ve+1.79+.08*Math.sin(X*.44)),et.rotation.set(.035*Math.sin(X*1.59),-.075+.024*Math.cos(X*.36),.022*Math.cos(X*1.13)),re.set(-1.69,.404,0).applyEuler(et.rotation).add(et.position);let de=Y.geometry.attributes.position;for(let S=0;S<15;S++){let N=S/14;de.setXYZ(S,ae.x+(re.x-ae.x)*N,ae.y+(re.y-ae.y)*N-.085*Math.sin(Math.PI*N),ae.z+(re.z-ae.z)*N)}de.needsUpdate=!0}let Se=new Qs(16757611,0,14,1.6);Se.position.set(12.5,2.6,-2),i.add(Se);let Z=new Qs(16754784,0,6,1.8);Z.position.set(je-1.6,1.4,Ve),i.add(Z);let te=new Qs(4186334,0,8,1.8);te.position.set(11,1.6,-6.3),i.add(te);let pe=zE(),F=[];for(let X=0;X<(e?8:14);X++){let de=new Al(new ia({map:pe,transparent:!0,depthWrite:!1,opacity:0,fog:!0})),S=20-X*14-si()*8;de.position.set(sv(S)+(si()-.5)*14,1.2+si()*1.8,S),de.scale.set(36+si()*30,6+si()*4,1),de.userData.v=.2+si()*.4,de.userData.x0=de.position.x,i.add(de),F.push(de)}let ee=null,j=null;ee=new mf(t),ee.addPass(new gf(i,n)),j=new _a(new Pe(256,256),.6,.55,.82),ee.addPass(j),ee.addPass(new _f);let xe=new ga(ev),fe=lm();xe.uniforms.uDrops.value=fe.arr,xe.uniforms.uAmp.value=e?.022:.028,ee.insertPass(xe,1);let ve=new U,ue=new U,Me=new mr(xa.map(X=>X.p),!1,"centripetal",.5),se=new mr(xa.map(X=>X.t),!1,"centripetal",.5),ne=new mr(xa.map(X=>X.tp),!1,"centripetal",.5),we=xa.length-1,ie=X=>X*X*X*(X*(X*6-15)+10),Ce={p:new U,t:new U,fov:38,top:new Ie,hor:new Ie,sunDir:new U,sunCol:new Ie,sunI:1,hemiS:new Ie,hemiG:new Ie,hemiI:1,water:new Ie,night:0,mist:0,stars:0,bloom:.5,exp:1,fogN:30,fogF:260},tt=["fov","sunI","hemiI","night","mist","stars","bloom","exp","fogN","fogF"],Je=["top","hor","sunCol","hemiS","hemiG","water"],Xe={progress:0,mx:0,my:0,w:1,h:1,portrait:1,snap:!1};function Wt(X,de){let S=Math.min(Math.max(X,0),1)*we,N=Math.min(Math.floor(S),we-1),W=ie(S-N),z=.16*(N===0?W:N===we-1?1-W:1),G=(N+W+(S-N-W)*z)/we;Me.getPoint(G,de.p),(Xe.portrait?ne:se).getPoint(G,de.t);let oe=xa[N],ye=xa[N+1];return tt.forEach(ce=>de[ce]=oe[ce]+(ye[ce]-oe[ce])*W),Je.forEach(ce=>de[ce].copy(oe[ce]).lerp(ye[ce],W)),de.sunDir.copy(oe.sunDir).lerp(ye.sunDir,W).normalize(),de}let it=Wt(0,{...Ce,p:new U,t:new U,top:new Ie,hor:new Ie,sunDir:new U,sunCol:new Ie,hemiS:new Ie,hemiG:new Ie,water:new Ie}),xt={...Ce};function vt(){let X=r.clientWidth||window.innerWidth,de=r.clientHeight||window.innerHeight;t.setSize(X,de,!1),ee.setSize(X,de),j.resolution.set(X/2,de/2),n.aspect=X/de,Xe.w=X,Xe.h=de,Xe.portrait=X/de<.9?1:0,n.updateProjectionMatrix()}vt();let oi=new Ie,yt=new U,jt=new U,Fi=new U;function Ht(X,de){yt.copy(X.p),jt.copy(X.t),Xe.portrait&&yt.sub(jt).multiplyScalar(1.12).add(jt);let S=1-Math.min(1,Math.max(0,(X.p.y-1.7)/3.8));yt.x+=Xe.mx*(.65-.28*S),yt.y=Math.max(1.04,yt.y-Xe.my*.3-.27*S),jt.y-=.13*S,n.position.copy(yt),n.lookAt(jt),n.fov=X.fov*(Xe.portrait?1.28:1),Xe.portrait?n.setViewOffset(Xe.w,Xe.h,0,Xe.h*.2,Xe.w,Xe.h):n.clearViewOffset(),n.updateProjectionMatrix(),s.uTop.value.copy(X.top),s.uHor.value.copy(X.hor),s.uSunDir.value.copy(X.sunDir),s.uSunCol.value.copy(X.sunCol),s.uStars.value=X.stars,s.uNight.value=X.night,s.uTime.value=de,i.fog.color.copy(X.hor).lerp(X.top,.15+X.night*.3),i.fog.near=X.fogN,i.fog.far=X.fogF,a.color.copy(X.hemiS),a.groundColor.copy(X.hemiG),a.intensity=X.hemiI,l.color.copy(X.sunCol),l.intensity=X.sunI,l.position.copy(l.target.position).addScaledVector(X.sunDir,70),!t.shadowMap.autoUpdate&&Fi.distanceToSquared(X.sunDir)>.0036&&(Fi.copy(X.sunDir),t.shadowMap.needsUpdate=!0);let N=$.material.uniforms;N.sunDirection.value.copy(X.sunDir),N.sunColor.value.copy(X.sunCol).multiplyScalar(.7+(1-X.night)*.3),N.waterColor.value.copy(X.water),me.offset.set(de*.012,de*.028),N.time.value=de*.35,N.distortionScale.value=(.45+(1-X.mist)*.25)*(1-.3*S),N.size.value=3.2+.75*S,_e(de);let W=X.night;Ee.forEach((G,oe)=>{let ye=oe*.61803398875%1,ce=Math.min(1,Math.max(0,(W-.18-.32*ye)/.48));G.emissiveIntensity=.16+ce*ce*(3-2*ce)*(1.25+.82*ye),G.color.setHex(1581611)}),st.emissiveIntensity=.06+W*1.3,H.forEach(({lamp:G,wash:oe},ye)=>{let ce=ie(Math.min(1,Math.max(0,(W-.14-.073*(H.length-1-ye))/.36)));G.emissiveIntensity=.1+ce*3.1,oe.material.opacity=.63*ce,oe.visible=ce>.001}),Se.intensity=W*9,Z.intensity=W*6,te.intensity=W*8,F.forEach(G=>{G.material.opacity=X.mist*(.5-X.night*.3),G.material.color.copy(X.hor).lerp(oi.set(16777215),.3*(1-X.night)),G.position.x=G.userData.x0+Math.sin(de*.05*G.userData.v)*6}),t.toneMappingExposure=X.exp*(1-.048*Math.sin(W*Math.PI)),j.strength=X.bloom*.5,j.threshold=.88-W*.18;let z=xe.uniforms;z.uTime.value=de,z.uAspect.value=Xe.w/Xe.h,n.getWorldDirection(ve),ve.y=0,ve.normalize(),ue.copy(n.position).addScaledVector(ve,140),ue.y=0,ue.project(n),z.uHorizon.value=Math.min(.95,Math.max(0,(ue.y+1)/2-.015)),z.uOn.value=Math.max(0,1-Xe.progress/.22)}let ei=Vx({renderer:t,maxDpr:Math.min(window.devicePixelRatio||1,e?1.5:1.75),minDpr:1,onLevel:(X,de)=>{ee.setPixelRatio&&ee.setPixelRatio(de),ee.setSize(Xe.w,Xe.h),X>=2&&(t.shadowMap.autoUpdate=!1),X>=3&&(j.enabled=!1)}}),At=!1,ci=0,Xn=performance.now(),Vt=0;function Pt(){let X=performance.now(),de=Math.min((X-Xn)/1e3,.06);Xn=X,Vt+=de,Wt(Xe.progress,xt);let S=Xe.snap?1:1-Math.pow(.0025,de);it.p.lerp(xt.p,S),it.t.lerp(xt.t,S),tt.forEach(N=>it[N]+=(xt[N]-it[N])*S),Je.forEach(N=>it[N].lerp(xt[N],S)),it.sunDir.lerp(xt.sunDir,S).normalize(),Ht(it,Vt),ee.render(de),ei.frame(X),At&&(ci=requestAnimationFrame(Pt))}let Mt={on:!1,session:null,rig:null,wasRunning:!1};async function ws(){if(Mt.on||!navigator.xr)return!1;let X=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});Mt.wasRunning=At,At=!1,cancelAnimationFrame(ci),Mt.on=!0,Mt.session=X,Wt(.64,it),Mt.rig=new Qn,Mt.rig.position.copy(it.p),Mt.rig.position.y=Math.max(it.p.y-1.6,.4),Mt.rig.rotation.y=Math.atan2(-(it.t.x-it.p.x),-(it.t.z-it.p.z)),i.add(Mt.rig),n.clearViewOffset(),n.position.set(0,0,0),n.rotation.set(0,0,0),Mt.rig.add(n),t.xr.enabled=!0,t.xr.setReferenceSpaceType("local-floor"),await t.xr.setSession(X);let de=performance.now();return t.setAnimationLoop(()=>{let S=performance.now(),N=Math.min((S-de)/1e3,.06);de=S,Vt+=N;let W=n.position.clone(),z=n.quaternion.clone();Ht(it,Vt),n.position.copy(W),n.quaternion.copy(z),t.render(i,n)}),X.addEventListener("end",()=>{t.setAnimationLoop(null),t.xr.enabled=!1,Mt.rig.remove(n),i.remove(Mt.rig),Mt.on=!1,Mt.session=null,vt(),Mt.wasRunning?(At=!0,Xn=performance.now(),ci=requestAnimationFrame(Pt)):Pt(),Mt.onEnd&&Mt.onEnd()}),!0}return{async xrSupported(){try{return!!(navigator.xr&&window.isSecureContext&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}},enterXR:ws,exitXR(){Mt.session&&Mt.session.end()},onXREnd(X){Mt.onEnd=X},start(){At||(At=!0,Xn=performance.now(),ci=requestAnimationFrame(Pt))},stop(){At=!1,cancelAnimationFrame(ci),ci=0},renderOnce(){let X=At;At=!1,Pt(),At=X},setProgress(X){Xe.progress=X},setMouse(X,de){Xe.mx=X,Xe.my=de},setSnap(X){Xe.snap=X},drop(X,de,S=1){fe.add(X,de,S,Vt)},camera:n,resize:vt}}var Ji,si,sv,NE,Ms,Gn,xa,lv=It(()=>{H0();yr();Gx();Wx();qx();Yx();$x();Qx();am();cm();Ji=(r,e,t)=>{let i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},si=(()=>{let r=7;return()=>(r=r*16807%2147483647)/2147483647})(),sv=r=>3*Math.sin(r*.018+.4)-1.2,NE=r=>12.6+4*Math.sin(r*.021+.25)+Ji(-20,-120,r)*14-Ji(-170,-225,r)*8,Ms={x0:11,x1:36,z0:-17,z1:9};Gn=r=>new Ie(r),xa=[{p:[-3,5.5,36],t:[5,4.5,-40],tp:[9,3.5,-22],fov:38,top:"#1d2944",hor:"#e8b49b",sunDir:[.05,.035,-1],sunCol:"#ffb38a",sunI:1.4,hemiS:"#9aa7c8",hemiG:"#2a2620",hemiI:.7,water:"#1b2c3a",night:.3,mist:1,stars:.15,bloom:.5,exp:.95,fogN:40,fogF:300},{p:[1,2.6,18],t:[16,3.2,-6],fov:40,top:"#3c6db0",hor:"#cfe0ea",sunDir:[-.55,.55,.35],sunCol:"#fff1dc",sunI:3,hemiS:"#bcd4ee",hemiG:"#3a3a2c",hemiI:1,water:"#143f4c",night:0,mist:.25,stars:0,bloom:.2,exp:.85,fogN:40,fogF:330},{p:[6.5,5.2,9],t:[14.5,3.4,-11],tp:[17,3.2,-4],fov:42,top:"#406fb0",hor:"#dde7ea",sunDir:[-.75,.48,-.35],sunCol:"#ffe6c4",sunI:3.2,hemiS:"#c0d6ee",hemiG:"#3b382c",hemiI:.95,water:"#123b47",night:.05,mist:0,stars:0,bloom:.25,exp:.82,fogN:40,fogF:330},{p:[-4.5,2.6,9],t:[8.8,2.4,-16],tp:[9.5,2.2,-2.7],fov:45,top:"#2d3866",hor:"#ff9b58",sunDir:[-.06,.045,-1],sunCol:"#ff9a4a",sunI:2.4,hemiS:"#8d8fb8",hemiG:"#3a2a20",hemiI:.7,water:"#1c2836",night:.45,mist:.1,stars:.05,bloom:.6,exp:.9,fogN:50,fogF:330},{p:[-13,7.5,21],t:[8,3.6,-15],tp:[15,3,-6],fov:38,top:"#03060f",hor:"#18233c",sunDir:[.35,.6,-.5],sunCol:"#8ea8ff",sunI:.45,hemiS:"#3c4a78",hemiG:"#0b0a0c",hemiI:.61,water:"#02070d",night:1,mist:.35,stars:1,bloom:1.05,exp:1.05,fogN:30,fogF:240},{p:[-8,12,38],t:[8,4,-23],tp:[11,4,-14],fov:38,top:"#02040b",hor:"#141e34",sunDir:[.35,.6,-.5],sunCol:"#8ea8ff",sunI:.4,hemiS:"#3a4878",hemiG:"#0b0a0c",hemiI:.78,water:"#0c2036",night:1,mist:.5,stars:1,bloom:.84,exp:1.26,fogN:30,fogF:240}].map(r=>({...r,p:new U(...r.p),t:new U(...r.t),tp:new U(...r.tp||r.t),sunDir:new U(...r.sunDir).normalize(),top:Gn(r.top),hor:Gn(r.hor),sunCol:Gn(r.sunCol),hemiS:Gn(r.hemiS),hemiG:Gn(r.hemiG),water:Gn(r.water)}))});function cv(r,e={}){let t=Object.assign({mode:"circle",x:"50%",y:"50%",duration:1250,reduced:!1,slant:22},e);return new Promise(i=>{if(!r)return i();if(t.reduced){r.style.transition="opacity .35s",r.style.opacity="0",setTimeout(i,360);return}let n=performance.now(),s=Math.hypot(innerWidth,innerHeight)*1.05,o=l=>l<.5?4*l*l*l:1-Math.pow(-2*l+2,3)/2;r.style.pointerEvents="none";function a(l){let c=Math.min(1,(l-n)/t.duration),h=o(c);if(t.mode==="circle"){let d=h*s,f=`radial-gradient(circle at ${t.x} ${t.y}, transparent ${d.toFixed(1)}px, #000 ${(d+1.5).toFixed(1)}px)`;r.style.webkitMaskImage=f,r.style.maskImage=f}else if(t.mode==="slash"){let d=h*(100+t.slant);r.style.clipPath=`polygon(${d}% 0,100% 0,100% 100%,${d-t.slant}% 100%)`}else r.style.clipPath=`inset(0 0 ${(h*100).toFixed(2)}% 0)`;c<1?requestAnimationFrame(a):i()}requestAnimationFrame(a)})}var hv=It(()=>{});function uv(r,e=document){e.querySelectorAll(r).forEach(t=>{if(t.querySelector(".ba__arr"))return;let i=!1;t.querySelectorAll('span[aria-hidden="true"]').forEach(s=>{let o=s.textContent.trim();(o==="\u2192"||o==="\u2193")&&(i=o==="\u2193",s.remove())});let n=document.createElement("span");n.className="ba__arr",n.setAttribute("aria-hidden","true"),t.classList.add("ba"),(i||t.dataset.ba==="down")&&t.classList.add("ba--down"),t.appendChild(n)})}var fv=It(()=>{});function dv(r,e={}){if(!r)return null;let t=Object.assign({mode:r.dataset.ffMode||"iris",reduced:!1,curtainMinW:640,curtainMaxH:.85,fitPad:0},e),i=r.querySelector("[data-ff-fit]"),n=[],s=[],o=-1,a=!1,l=0,c=document.createElement("div");c.className="ff-sentinel",c.setAttribute("aria-hidden","true"),r.parentNode.insertBefore(c,r),r.classList.add("ff","ff--js");function h(){if(!i)return;let p=i.firstElementChild||i;i.style.fontSize="100px";let _=getComputedStyle(i),m=i.clientWidth-(parseFloat(_.paddingLeft)||0)-(parseFloat(_.paddingRight)||0)-t.fitPad,g=p.getBoundingClientRect().width||1,y=parseFloat(i.dataset.ffFit)||1;i.style.fontSize=Math.max(32,Math.floor(100*m*y/g*100)/100)+"px"}function d(){h();let p=t.mode;p==="curtain"&&(r.classList.remove("ff--curtain"),innerWidth>=t.curtainMinW&&r.offsetHeight<innerHeight*t.curtainMaxH?r.classList.add("ff--curtain"):p="iris"),r.dataset.ffActive=p,f(!0)}function f(p){l=0;let _=innerHeight,m=c.getBoundingClientRect().top,g=Math.max(1,Math.min(r.offsetHeight,_)*.92),y=t.reduced?1:kE((_-m)/g);!p&&Math.abs(y-o)<.001||(o=y,r.style.setProperty("--ff-p",o.toFixed(4)),r.classList.toggle("is-near",o>0),o>.55&&!a&&(a=!0,r.classList.add("is-in"),s.forEach(w=>w())),n.forEach(w=>w(o)))}let u=()=>{l||(l=requestAnimationFrame(()=>f(!1)))};return addEventListener("scroll",u,{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(d)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(d),d(),{el:r,get progress(){return o},refit:d,onProgress(p){return n.push(p),p(Math.max(0,o)),this},onEnter(p){return a?p():s.push(p),this}}}var kE,pv=It(()=>{kE=(r,e=0,t=1)=>Math.min(t,Math.max(e,r))});var $E=Ev(()=>{Bd();Bd();lv();hv();fv();pv();cm();var pi=(r,e=document)=>e.querySelector(r),_n=(r,e=document)=>[...e.querySelectorAll(r)],yf=(r,e=0,t=1)=>Math.min(t,Math.max(e,r));N0();Di&&Di.stop();"scrollRestoration"in history&&(history.scrollRestoration="manual");window.scrollTo(0,0);var Bt=null,pm=pi("#webgl");if(pm&&nv())try{Bt=av(pm,{mobile:tl||(navigator.hardwareConcurrency||8)<=4}),Bt.renderOnce(),window.addEventListener("resize",()=>Bt.resize())}catch(r){console.warn("[STILLWASSER] WebGL deaktiviert:",r),Bt=null}Bt||document.documentElement.classList.add("no-webgl");window.__stillwasser={scene:Bt};Bt&&"xr"in navigator&&Bt.xrSupported().then(r=>{r&&document.querySelectorAll(".xr-btn").forEach(e=>{e.hidden=!1,e.addEventListener("click",async()=>{try{e.disabled=!0,await Bt.enterXR()}catch{}e.disabled=!1})})});var fc={v:0},mv=pi("#loadCount"),HE=pi(".preloader__bar i"),yv=!1;(document.fonts&&document.fonts.ready||Promise.resolve()).then(()=>{yv=!0});var Sv=!1;{let r=new Image;r.onload=r.onerror=()=>{Sv=!0},r.src="assets/img/hero-exterior.webp"}var VE=Qt?1:420,Mv=performance.now(),gv=Mv,mm=!1;function bv(){let r=performance.now(),e=r-Mv,t=Math.min(.1,(r-gv)/1e3);gv=r;let i=Math.min(1,.4+(yv||e>1200?.25:0)+(Sv||e>1200?.2:0)+Math.min(e/VE,1)*.15);if(fc.v+=(i-fc.v)*(1-Math.pow(5e-4,t)),mv.textContent=Math.round(fc.v*100),HE.style.transform=`scaleX(${fc.v})`,Qt||i>=1&&fc.v>.95||e>1250)return mv.textContent=100,XE();requestAnimationFrame(bv)}requestAnimationFrame(bv);var GE=Qt?null:Dr.create(".hero__word",{type:"chars",charsClass:"ch"}),WE=Qt?null:Dr.create(".hero__claim",{type:"words",wordsClass:"w"});function XE(){if(mm)return;mm=!0,Bt&&Bt.start(),document.body.classList.remove("is-loading");let r=()=>{Di&&Di.start();let s=pi("#preloader");s&&s.remove()},e=_t.timeline({onComplete:()=>{r(),Qe.refresh()}});if(Qt){e.to("#preloader",{opacity:0,duration:.3});return}let t=pi(".preloader__mark").getBoundingClientRect(),i=((t.left+t.width/2)/innerWidth*100).toFixed(1)+"%",n=((t.top+t.height/2)/innerHeight*100).toFixed(1)+"%";e.to(".preloader__word, .preloader__sub, .preloader__bar, .preloader__count",{opacity:0,y:-12,duration:.5,ease:"power2.in",stagger:.04}).to(".preloader__mark",{scale:.6,opacity:0,duration:.6,ease:"power2.in"},"-=0.3").add(()=>{cv(pi("#preloader"),{mode:"circle",x:i,y:n,duration:1500})},"-=0.35").to({},{duration:.6}).add(r).from("#webgl, .stage__fallback",{scale:1.045,filter:"brightness(.91)",duration:2.35,ease:"power2.out",clearProps:"filter"},.13).from(GE.chars,{yPercent:16,opacity:.76,filter:"blur(1px)",duration:1.2,ease:"power2.out",stagger:{each:.038,from:"center"},clearProps:"filter"},.22).from(WE.words,{y:10,opacity:.69,duration:.85,ease:"expo.out",stagger:.04},.46).from(".hero__lead, .hero__ctas .btn, .hero__hosts, .scrollhint, .clock",{opacity:.85,y:10,duration:.88,ease:"expo.out",stagger:.06},.58).from(".nav > *",{opacity:.93,y:-4,duration:.66,ease:"expo.out",stagger:.04},.05)}_t.from(".pl-wave",{strokeDasharray:60,strokeDashoffset:60,duration:1.4,ease:"power2.inOut"});var qE=_n(".chapter"),YE=pi("#stageBar"),_v=pi(".stage__sticky"),ZE=pi("#clockTime"),xv=pi("#clockLabel"),vf=[[0,348,"Morgend\xE4mmerung"],[.2,570,"Vormittag"],[.4,910,"Nachmittag"],[.6,1205,"Goldene Stunde"],[.8,1400,"Nacht"],[1,1480,"Nacht"]];function JE(r){let e=0;for(;e<vf.length-2&&r>vf[e+1][0];)e++;let[t,i,n]=vf[e],[s,o,a]=vf[e+1],l=yf((r-t)/(s-t)),c=Math.round(i+(o-i)*l)%1440;return[String(Math.floor(c/60)).padStart(2,"0")+":"+String(c%60).padStart(2,"0"),l<.5?n:a]}Qt?Bt&&(Bt.setProgress(0),Bt.setSnap(!0),Bt.renderOnce(),setTimeout(()=>{Bt.renderOnce(),Bt.stop()},600)):(Qe.create({trigger:"#stage",start:"top top",end:"bottom bottom",scrub:!0,onUpdate:r=>{let e=r.progress;Bt&&Bt.setProgress(e),YE.style.transform=`scaleX(${e})`;let[t,i]=JE(e);ZE.textContent=t,xv.textContent!==i&&(xv.textContent=i);let n=yf(1-e/.08);_t.set("#hero",{opacity:n,y:(1-n)*-50,visibility:n>0?"visible":"hidden"});let s=0,o="left";qE.forEach((a,l)=>{let c=(l+1)/5,h=Math.abs(e-c),d=yf((.075-h)/.03);d>s&&(s=d,o=a.dataset.side),_t.set(a,{opacity:d,visibility:d>.01?"visible":"hidden",y:(1-d)*36*(e<c?1:-1),...tl?{}:{yPercent:-50}})}),_v.style.setProperty("--chap",s.toFixed(3)),_v.dataset.side=o,document.documentElement.style.setProperty("--night",yf((e-.55)/.25).toFixed(3))}}),Qe.create({trigger:"#stage",start:"top bottom",end:"bottom top",onToggle:r=>Bt&&mm&&(r.isActive?Bt.start():Bt.stop())}),Bt&&window.matchMedia("(pointer:fine)").matches&&window.addEventListener("pointermove",r=>Bt.setMouse(r.clientX/innerWidth-.5,r.clientY/innerHeight-.5),{passive:!0}));var hm=pi("[data-scrub-words]");if(hm&&!Qt){let r=Dr.create(hm,{type:"words",wordsClass:"w"});_t.to(r.words,{opacity:1,stagger:.1,ease:"none",scrollTrigger:{trigger:hm,start:"top 82%",end:"bottom 50%",scrub:!0}})}var um=pi(".rooms__track");um&&!Qt&&_t.matchMedia().add("(min-width: 761px) and (min-height: 561px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",()=>{let r=pi(".rooms__pin"),e=()=>Math.max(0,um.scrollWidth-r.clientWidth+parseFloat(getComputedStyle(r).paddingLeft)),t=pi("#roomNum"),i=pi("#roomBar"),n=_n(".room:not(.room--end)"),s=_t.to(um,{x:()=>-e(),ease:"none",scrollTrigger:{trigger:".rooms",start:"top top",end:()=>"+="+e()*(tl?1.1:1),pin:r,scrub:1,invalidateOnRefresh:!0,anticipatePin:1,onUpdate:o=>{i.style.transform=`scaleX(${o.progress})`,t.textContent=String(Math.min(n.length,1+Math.floor(o.progress*n.length*.999))).padStart(2,"0")}}});_n(".room__img img").forEach(o=>_t.fromTo(o,{xPercent:-6,scale:1.14},{xPercent:6,scale:1.14,ease:"none",scrollTrigger:{trigger:o.closest(".room"),containerAnimation:s,start:"left right",end:"right left",scrub:!0}})),_n(".room__body").forEach(o=>_t.from(o.children,{opacity:0,y:24,duration:1,ease:"expo.out",stagger:.06,scrollTrigger:{trigger:o,containerAnimation:s,start:"left 85%"}})),_t.fromTo(".rooms",{"--rbg":0},{"--rbg":1,ease:"none",scrollTrigger:{trigger:".rooms",start:"top 85%",end:"top 15%",scrub:!0}})});Qt||_t.timeline({scrollTrigger:{trigger:".spa__pin",start:"top top",end:tl?"+=105%":"+=125%",pin:!0,scrub:.8,anticipatePin:1}}).fromTo(".spa__frame img",{scale:1.15,yPercent:-3},{scale:1.038,xPercent:0,yPercent:0,ease:"sine.inOut",duration:1},0).fromTo(".spa__shade",{opacity:.94},{opacity:1,duration:.6},0).fromTo(".spa__intro > *",{opacity:.93,y:15},{opacity:1,y:0,stagger:.045,duration:.6,ease:"power2.out"},0).to({},{duration:.35});Qt||(_n("[data-clip]").forEach(r=>{_t.fromTo(r,{clipPath:"inset(14% 10% 14% 10%)"},{clipPath:"inset(0% 0% 0% 0%)",ease:"none",scrollTrigger:{trigger:r,start:"top 95%",end:"top 35%",scrub:.6}})}),_n("[data-parallax]").forEach(r=>{let e=parseFloat(r.dataset.parallax)*100;_t.fromTo(r,{yPercent:-e},{yPercent:0,ease:"none",scrollTrigger:{trigger:r.parentElement,start:"top bottom",end:"bottom top",scrub:!0}})}),_t.fromTo(".booking__media img",{scale:1.2},{scale:1,ease:"none",scrollTrigger:{trigger:".booking",start:"top bottom",end:"bottom bottom",scrub:!0}}));var Sr=_n(".day__slide"),fm=_n(".day__text"),dm=_n(".day__dots li");if(Sr.length&&!Qt){_t.set(Sr.slice(1),{clipPath:"inset(100% 0% 0% 0%)"}),_t.set(fm.slice(1),{opacity:0,y:40});let r=_t.timeline({scrollTrigger:{trigger:".day__pin",start:"top top",end:"+="+Sr.length*70+"%",pin:!0,scrub:.8,anticipatePin:1,onUpdate:e=>{let t=Math.min(Sr.length-1,Math.round(e.progress*(Sr.length-1)));dm.forEach((i,n)=>i.classList.toggle("is-on",n===t))}}});r.fromTo(Sr[0].querySelector("img"),{scale:1.18},{scale:1.04,ease:"none",duration:1},0);for(let e=1;e<Sr.length;e++){let t=e-.5;r.to(Sr[e],{clipPath:"inset(0% 0% 0% 0%)",ease:"power2.inOut",duration:.7},t).fromTo(Sr[e].querySelector("img"),{scale:1.25,yPercent:6},{scale:1.04,yPercent:0,ease:"power2.out",duration:1.2},t).to(Sr[e-1].querySelector("img"),{scale:1,yPercent:-8,ease:"power2.inOut",duration:.7},t).to(fm[e-1],{opacity:0,y:-40,duration:.35},t).to(fm[e],{opacity:1,y:0,duration:.45,ease:"power3.out"},t+.35)}r.to({},{duration:.3})}else dm[0]&&dm[0].classList.add("is-on");_n("[data-count]").forEach(r=>{let e=+r.dataset.count,t=n=>Math.round(n).toLocaleString("de-DE");if(Qt){r.textContent=t(e);return}let i={v:0};_t.to(i,{v:e,duration:2.2,ease:"expo.out",onUpdate:()=>r.textContent=t(i.v),scrollTrigger:{trigger:r,start:"top 90%"}})});var vv=document.querySelectorAll(".story__steps li");vv.length&&!Qt&&(_t.from(".story__img",{clipPath:"inset(8% 8% 8% 8%)",ease:"none",scrollTrigger:{trigger:".story__img",start:"top 90%",end:"top 40%",scrub:.6}}),vv.forEach(r=>_t.from(r,{opacity:0,y:22,duration:1,ease:"expo.out",scrollTrigger:{trigger:r,start:"top 90%"}})));Qt||document.querySelectorAll(".voice blockquote p").forEach(r=>{let e=Dr.create(r,{type:"words",wordsClass:"w"});_t.from(e.words,{opacity:.14,stagger:.04,ease:"none",scrollTrigger:{trigger:r,start:"top 85%",end:"bottom 55%",scrub:!0}})});!Qt&&CSS.supports("animation-timeline: view()");var Wn=pi("#bookingForm");if(Wn){let r=Wn.anreise,e=Wn.abreise,t=pi("#nights"),i=c=>new Date(c.getTime()-c.getTimezoneOffset()*6e4).toISOString().slice(0,10),n=new Date;r.min=i(n);let s=()=>{if(r.value){let h=new Date(r.value);h.setDate(h.getDate()+1),e.min=i(h),e.value&&e.value<=r.value&&(e.value=i(h))}let c=r.value&&e.value?Math.round((new Date(e.value)-new Date(r.value))/864e5):0;t.textContent=c>0?`${c} ${c===1?"Nacht":"N\xE4chte"} am See`:""};r.addEventListener("change",s),e.addEventListener("change",s);let o=Wn.querySelector(".lbl-a"),a=Wn.querySelector(".f-ab"),l=c=>{let h=c==="Aufenthalt";o.textContent=h?"Anreise":"Wunschtermin",a.hidden=!h,e.required=h,h?s():t.textContent=""};_n("input[name=anliegen]",Wn).forEach(c=>c.addEventListener("change",()=>l(c.value))),_n("[data-topic]").forEach(c=>c.addEventListener("click",()=>{let h=Wn.querySelector(`input[name=anliegen][value=${c.dataset.topic}]`);h&&(h.checked=!0,l(h.value))})),_n(".nav__cta, .menu__cta").forEach(c=>c.addEventListener("click",()=>{Wn.querySelector("input[value=Termin]").checked=!0,l("Termin")})),Wn.addEventListener("submit",c=>{c.preventDefault();let h=Wn.querySelector(".form__note");if(!Wn.checkValidity()){h.textContent="Bitte Datum, Name, eine g\xFCltige E-Mail-Adresse und die Zustimmung zur Datenschutzerkl\xE4rung angeben.",h.classList.add("is-error");return}h.classList.remove("is-error"),h.textContent=`Danke, ${Wn.name.value.split(" ")[0]}. Dies ist eine Demo-Website \u2014 es wurden keine Daten gesendet oder gespeichert.`})}if(Bt&&!Qt){let r=pi("#stage"),e=0,t=0,i=0,n=s=>{let o=pm.getBoundingClientRect();return[(s.clientX-o.left)/o.width,1-(s.clientY-o.top)/o.height]};r.addEventListener("pointerdown",s=>{let[o,a]=n(s);Bt.drop(o,a,1)},{passive:!0}),r.addEventListener("pointermove",s=>{if(s.pointerType!=="mouse")return;let o=performance.now(),a=Math.hypot(s.clientX-t,s.clientY-i);if(t=s.clientX,i=s.clientY,o-e<60||a<5)return;e=o;let[l,c]=n(s);Bt.drop(l,c,Math.min(1,a/60)*.45)},{passive:!0})}uv('.btn--primary, .btn--ghost, .form__foot .btn, .btn--glass:not([href^="tel"])');{let r=pi(".fin"),e=pi(".sunfin");if(r&&e){let t=dv(r,{mode:"iris",reduced:Qt}),i=null;if(window.__SW_SUNRISE&&!Qt)try{let s=new Image;s.decoding="async",s.src=window.__SW_SUNRISE,i=tv(e.querySelector("canvas"),{source:s,host:r,interactive:!1,autoVisible:!1,horizon:.5,focus:[innerWidth<700?.8:.68,.5],amp:.03,spec:.7,autoDrops:2.2}),i&&e.classList.add("has-water")}catch(s){console.info("[STILLWASSER] Footer-Wasser ohne WebGL:",s.message),i=null}let n=!1;if(t.onProgress(s=>{let o=s>.001;e.style.setProperty("--p",s.toFixed(3)),r.style.setProperty("--p",s.toFixed(3)),o!==n&&(n=o,e.classList.toggle("is-on",o),i&&i.setVisible(o),o&&i&&i.resize())}),i){let s=c=>[c.clientX/innerWidth,1-c.clientY/innerHeight],o=0,a=0,l=0;r.addEventListener("pointerdown",c=>{if(c.target.closest("a,button"))return;let[h,d]=s(c);i.drop(h,d,1)},{passive:!0}),r.addEventListener("pointermove",c=>{let h=performance.now(),d=Math.hypot(c.clientX-a,c.clientY-l);if(a=c.clientX,l=c.clientY,h-o<55||d<4)return;o=h;let[f,u]=s(c);i.drop(f,u,Math.min(1,d/60)*.4)},{passive:!0})}_n("[data-year]").forEach(s=>{s.textContent=new Date().getFullYear()})}}F0();U0();O0();B0();window.addEventListener("load",()=>Qe.refresh())});$E();})();
