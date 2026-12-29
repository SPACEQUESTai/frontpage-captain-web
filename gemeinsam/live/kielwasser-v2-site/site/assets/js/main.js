(()=>{var gy=Object.create;var Zf=Object.defineProperty;var _y=Object.getOwnPropertyDescriptor;var xy=Object.getOwnPropertyNames;var vy=Object.getPrototypeOf,yy=Object.prototype.hasOwnProperty;var Sy=(s,e,t)=>e in s?Zf(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var Jt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var jm=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var My=(s,e,t,n)=>{if(e&&typeof e=="object"||typeof e=="function")for(let i of xy(e))!yy.call(s,i)&&i!==t&&Zf(s,i,{get:()=>e[i],enumerable:!(n=_y(e,i))||n.enumerable});return s};var by=(s,e,t)=>(t=s!=null?gy(vy(s)):{},My(e||!s||!s.__esModule?Zf(t,"default",{value:s,enumerable:!0}):t,s));var We=(s,e,t)=>Sy(s,typeof e!="symbol"?e+"":e,t);function Cs(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function l0(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var Si,$a,hd,kn,nn,Yi,Ht,nd,Ty,wy,c0,Ey,Ay,Pn,mn,Is,$c,_s,yi,ud,zc,h0,Zn,Ry,Cy,e0,fd,Vr,Jf,dd,Py,Iy,cn,ms,id,pd,Pi,Gc,u0,f0,Kc,Ka,d0,Qa,Dy,kc,Ly,md,ar,sd,p0,xi,$f,t0,Hc,gd,_d,lr,xd,ri,gn,ln,Gr,Ny,Wc,vd,m0,g0,_0,Ii,Fy,Po,n0,Xc,Ya,Uy,x0,Qc,cr,zr,Oy,rd,By,i0,Io,qc,jc,eh,v0,gs,y0,S0,zy,Yc,ky,Hy,Do,s0,Vy,qi,Za,hr,nl,Hn,Gy,od,M0,Wy,Zi,ad,b0,T0,ld,w0,E0,Xy,qy,Yy,A0,Zy,Jy,No,R0,$y,r0,Ci,Xa,Co,C0,P0,Gt,qa,Kf,I0,D0,o0,Ps,Ky,yd,ja,vi,Lo,Dt,Qy,jy,eS,tS,nS,iS,kr,Wr,L0,Qf,jf,Sd,el,Yn,sS,Md,rS,bd,or,cd,Td,oS,aS,lS,Ja,Zc,N0,yn,wd,F0,cS,hS,th,U0,uS,Ed,Ad,fS,dS,pS,Rd,oi,Hr,Vc,mS,a0,gS,ed,tl,O0,_S,Jc,xS,vS,td,Jn,yS,SS,MS,bS,TS,wS,ES,AS,RS,CS,PS,IS,DS,LS,NS,FS,US,OS,Cd=Jt(()=>{Si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},$a={duration:.5,overwrite:!1,delay:0},Yi=1e8,Ht=1/Yi,nd=Math.PI*2,Ty=nd/4,wy=0,c0=Math.sqrt,Ey=Math.cos,Ay=Math.sin,Pn=function(e){return typeof e=="string"},mn=function(e){return typeof e=="function"},Is=function(e){return typeof e=="number"},$c=function(e){return typeof e>"u"},_s=function(e){return typeof e=="object"},yi=function(e){return e!==!1},ud=function(){return typeof window<"u"},zc=function(e){return mn(e)||Pn(e)},h0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Zn=Array.isArray,Ry=/random\([^)]+\)/g,Cy=/,\s*/g,e0=/(?:-?\.?\d|\.)+/gi,fd=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,Vr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,Jf=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,dd=/[+-]=-?[.\d]+/,Py=/[^,'"\[\]\s]+/gi,Iy=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,Pi={},Gc={},f0=function(e){return(Gc=Po(e,Pi))&&Jn},Kc=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ka=function(e,t){return!t&&console.warn(e)},d0=function(e,t){return e&&(Pi[e]=t)&&Gc&&(Gc[e]=t)||Pi},Qa=function(){return 0},Dy={suppressEvents:!0,isStart:!0,kill:!1},kc={suppressEvents:!0,kill:!1},Ly={suppressEvents:!0},md={},ar=[],sd={},xi={},$f={},t0=30,Hc=[],gd="",_d=function(e){var t=e[0],n,i;if(_s(t)||mn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Hc.length;i--&&!Hc[i].targetTest(t););n=Hc[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Sd(e[i],n)))||e.splice(i,1);return e},lr=function(e){return e._gsap||_d(Zi(e))[0]._gsap},xd=function(e,t,n){return(n=e[t])&&mn(n)?e[t]():$c(n)&&e.getAttribute&&e.getAttribute(t)||n},ri=function(e,t){return(e=e.split(",")).forEach(t)||e},gn=function(e){return Math.round(e*1e5)/1e5||0},ln=function(e){return Math.round(e*1e7)/1e7||0},Gr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},Ny=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Wc=function(){var e=ar.length,t=ar.slice(0),n,i;for(sd={},ar.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},vd=function(e){return!!(e._initted||e._startAt||e.add)},m0=function(e,t,n,i){ar.length&&!kn&&Wc(),e.render(t,n,i||!!(kn&&t<0&&vd(e))),ar.length&&!kn&&Wc()},g0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(Py).length<2?t:Pn(e)?e.trim():e},_0=function(e){return e},Ii=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Fy=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Po=function(e,t){for(var n in t)e[n]=t[n];return e},n0=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=_s(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Xc=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Ya=function(e){var t=e.parent||cn,n=e.keyframes?Fy(Zn(e.keyframes)):Ii;if(yi(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},Uy=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},x0=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Qc=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},cr=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},zr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},Oy=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},rd=function(e,t,n,i){return e._startAt&&(kn?e._startAt.revert(kc):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},By=function s(e){return!e||e._ts&&s(e.parent)},i0=function(e){return e._repeat?Io(e._tTime,e=e.duration()+e._rDelay)*e:0},Io=function(e,t){var n=Math.floor(e=ln(e/t));return e&&n===e?n-1:n},qc=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},jc=function(e){return e._end=ln(e._start+(e._tDur/Math.abs(e._ts||e._rts||Ht)||0))},eh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=ln(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),jc(e),n._dirty||zr(n,e)),e},v0=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=qc(e.rawTime(),t),(!t._dur||nl(0,t.totalDuration(),n)-t._tTime>Ht)&&t.render(n,!0)),zr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Ht}},gs=function(e,t,n,i){return t.parent&&cr(t),t._start=ln((Is(n)?n:!n&&Yc(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==cn?qi(e,n,t):e._time)+t._delay),t._end=ln(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),x0(e,t,"_first","_last",e._sort?"_start":0),Yc(t)||(e._recent=t),i||v0(e,t),e._ts<0&&eh(e,e._tTime),e},y0=function(e,t){return(Pi.ScrollTrigger||Kc("scrollTrigger",t))&&Pi.ScrollTrigger.create(t,e)},S0=function(e,t,n,i,r){if(Td(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!kn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&p0!==vi.frame)return ar.push(e),e._lazy=[r,i],1},zy=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Yc=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},ky=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&zy(e)&&!(!e._initted&&Yc(e))||(e._ts<0||e._dp._ts<0)&&!Yc(e))?0:1,a=e._rDelay,l=0,c,h,d;if(a&&e._repeat&&(l=nl(0,e._tDur,t),h=Io(l,a),e._yoyo&&h&1&&(o=1-o),h!==Io(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||kn||i||e._zTime===Ht||!t&&e._zTime){if(!e._initted&&S0(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Ht:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&rd(e,t,n,!0),e._onUpdate&&!n&&Ci(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&Ci(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&cr(e,1),!n&&!kn&&(Ci(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Hy=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Do=function(e,t,n,i){var r=e._repeat,o=ln(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:ln(o*(r+1)+e._rDelay*r):o,a>0&&!i&&eh(e,e._tTime=e._tDur*a),e.parent&&jc(e),n||zr(e.parent,e),e},s0=function(e){return e instanceof Yn?zr(e):Do(e,e._dur)},Vy={_start:0,endTime:Qa,totalDuration:Qa},qi=function s(e,t,n){var i=e.labels,r=e._recent||Vy,o=e.duration()>=Yi?r.endTime(!1):e._dur,a,l,c;return Pn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Zn(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},Za=function(e,t,n){var i=Is(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=yi(l.vars.inherit)&&l.parent;o.immediateRender=yi(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new yn(t[0],o,t[r+1])},hr=function(e,t){return e||e===0?t(e):t},nl=function(e,t,n){return n<e?e:n>t?t:n},Hn=function(e,t){return!Pn(e)||!(t=Iy.exec(e))?"":t[1]},Gy=function(e,t,n){return hr(n,function(i){return nl(e,t,i)})},od=[].slice,M0=function(e,t){return e&&_s(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&_s(e[0]))&&!e.nodeType&&e!==ms},Wy=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return Pn(i)&&!t||M0(i,1)?(r=n).push.apply(r,Zi(i)):n.push(i)})||n},Zi=function(e,t,n){return nn&&!t&&nn.selector?nn.selector(e):Pn(e)&&!n&&(id||!Lo())?od.call((t||pd).querySelectorAll(e),0):Zn(e)?Wy(e,n):M0(e)?od.call(e,0):e?[e]:[]},ad=function(e){return e=Zi(e)[0]||Ka("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Zi(t,n.querySelectorAll?n:n===e?Ka("Invalid scope")||pd.createElement("div"):e)}},b0=function(e){return e.sort(function(){return .5-Math.random()})},T0=function(e){if(mn(e))return e;var t=_s(e)?e:{each:e},n=kr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,h=i,d=i;return Pn(i)?h=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(h=i[0],d=i[1]),function(f,u,p){var g=(p||t).length,m=o[g],_,v,S,y,T,w,x,M,A;if(!m){if(A=t.grid==="auto"?0:(t.grid||[1,Yi])[1],!A){for(x=-Yi;x<(x=p[A++].getBoundingClientRect().left)&&A<g;);A<g&&A--}for(m=o[g]=[],_=l?Math.min(A,g)*h-.5:i%A,v=A===Yi?0:l?g*d/A-.5:i/A|0,x=0,M=Yi,w=0;w<g;w++)S=w%A-_,y=v-(w/A|0),m[w]=T=c?Math.abs(c==="y"?y:S):c0(S*S+y*y),T>x&&(x=T),T<M&&(M=T);i==="random"&&b0(m),m.max=x-M,m.min=M,m.v=g=(parseFloat(t.amount)||parseFloat(t.each)*(A>g?g-1:c?c==="y"?g/A:A:Math.max(A,g/A))||0)*(i==="edges"?-1:1),m.b=g<0?r-g:r,m.u=Hn(t.amount||t.each)||0,n=n&&g<0?iS(n):n}return g=(m[f]-m.min)/m.max||0,ln(m.b+(n?n(g):g)*m.v)+m.u}},ld=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=ln(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(Is(n)?0:Hn(n))}},w0=function(e,t){var n=Zn(e),i,r;return!n&&_s(e)&&(i=n=e.radius||Yi,e.values?(e=Zi(e.values),(r=!Is(e[0]))&&(i*=i)):e=ld(e.increment)),hr(t,n?mn(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Yi,h=0,d=e.length,f,u;d--;)r?(f=e[d].x-a,u=e[d].y-l,f=f*f+u*u):f=Math.abs(e[d]-a),f<c&&(c=f,h=d);return h=!i||c<=i?e[h]:o,r||h===o||Is(o)?h:h+Hn(o)}:ld(e))},E0=function(e,t,n,i){return hr(Zn(e)?!t:n===!0?!!(n=0):!i,function(){return Zn(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Xy=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},qy=function(e,t){return function(n){return e(parseFloat(n))+(t||Hn(n))}},Yy=function(e,t,n){return R0(e,t,0,1,n)},A0=function(e,t,n){return hr(n,function(i){return e[~~t(i)]})},Zy=function s(e,t,n){var i=t-e;return Zn(e)?A0(e,s(0,e.length),t):hr(n,function(r){return(i+(r-e)%i)%i+e})},Jy=function s(e,t,n){var i=t-e,r=i*2;return Zn(e)?A0(e,s(0,e.length-1),t):hr(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},No=function(e){return e.replace(Ry,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(Cy);return E0(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},R0=function(e,t,n,i,r){var o=t-e,a=i-n;return hr(r,function(l){return n+((l-e)/o*a||0)})},$y=function s(e,t,n,i){var r=isNaN(e+t)?0:function(u){return(1-u)*e+u*t};if(!r){var o=Pn(e),a={},l,c,h,d,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Zn(e)&&!Zn(t)){for(h=[],d=e.length,f=d-2,c=1;c<d;c++)h.push(s(e[c-1],e[c]));d--,r=function(p){p*=d;var g=Math.min(f,~~p);return h[g](p-g)},n=t}else i||(e=Po(Zn(e)?[]:{},e));if(!h){for(l in t)Md.call(a,e,l,"get",t[l]);r=function(p){return Ad(p,a)||(o?e.p:e)}}}return hr(n,r)},r0=function(e,t,n){var i=e.labels,r=Yi,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},Ci=function(e,t,n){var i=e.vars,r=i[t],o=nn,a=e._ctx,l,c,h;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&ar.length&&Wc(),a&&(nn=a),h=l?r.apply(c,l):r.call(c),nn=o,h},Xa=function(e){return cr(e),e.scrollTrigger&&e.scrollTrigger.kill(!!kn),e.progress()<1&&Ci(e,"onInterrupt"),e},C0=[],P0=function(e){if(e)if(e=!e.name&&e.default||e,ud()||e.headless){var t=e.name,n=mn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:Qa,render:Ad,add:Md,kill:dS,modifier:fS,rawVars:0},o={targetTest:0,get:0,getSetter:th,aliases:{},register:0};if(Lo(),e!==i){if(xi[t])return;Ii(i,Ii(Xc(e,r),o)),Po(i.prototype,Po(r,Xc(e,o))),xi[i.prop=t]=i,e.targetTest&&(Hc.push(i),md[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}d0(t,i),e.register&&e.register(Jn,i,oi)}else C0.push(e)},Gt=255,qa={aqua:[0,Gt,Gt],lime:[0,Gt,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Gt],navy:[0,0,128],white:[Gt,Gt,Gt],olive:[128,128,0],yellow:[Gt,Gt,0],orange:[Gt,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Gt,0,0],pink:[Gt,192,203],cyan:[0,Gt,Gt],transparent:[Gt,Gt,Gt,0]},Kf=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Gt+.5|0},I0=function(e,t,n){var i=e?Is(e)?[e>>16,e>>8&Gt,e&Gt]:0:qa.black,r,o,a,l,c,h,d,f,u,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),qa[e])i=qa[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Gt,i&Gt,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Gt,e&Gt]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(e0),!t)l=+i[0]%360/360,c=+i[1]/100,h=+i[2]/100,o=h<=.5?h*(c+1):h+c-h*c,r=h*2-o,i.length>3&&(i[3]*=1),i[0]=Kf(l+1/3,r,o),i[1]=Kf(l,r,o),i[2]=Kf(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(fd),n&&i.length<4&&(i[3]=1),i}else i=e.match(e0)||qa.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Gt,o=i[1]/Gt,a=i[2]/Gt,d=Math.max(r,o,a),f=Math.min(r,o,a),h=(d+f)/2,d===f?l=c=0:(u=d-f,c=h>.5?u/(2-d-f):u/(d+f),l=d===r?(o-a)/u+(o<a?6:0):d===o?(a-r)/u+2:(r-o)/u+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(h*100+.5)),n&&i.length<4&&(i[3]=1),i},D0=function(e){var t=[],n=[],i=-1;return e.split(Ps).forEach(function(r){var o=r.match(Vr)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},o0=function(e,t,n){var i="",r=(e+i).match(Ps),o=t?"hsla(":"rgba(",a=0,l,c,h,d;if(!r)return e;if(r=r.map(function(f){return(f=I0(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(h=D0(e),l=n.c,l.join(i)!==h.c.join(i)))for(c=e.replace(Ps,"1").split(Vr),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(h.length?h:r.length?r:n).shift());if(!c)for(c=e.split(Ps),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},Ps=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in qa)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),Ky=/hsl[a]?\(/,yd=function(e){var t=e.join(" "),n;if(Ps.lastIndex=0,Ps.test(t))return n=Ky.test(t),e[1]=o0(e[1],n),e[0]=o0(e[0],n,D0(e[1])),!0},vi=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,h,d,f,u,p=function g(m){var _=s()-i,v=m===!0,S,y,T,w;if((_>e||_<0)&&(n+=_-t),i+=_,T=i-n,S=T-o,(S>0||v)&&(w=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,o+=S+(S>=r?0:r-S),y=1),v||(l=c(g)),y)for(u=0;u<a.length;u++)a[u](T,f,w,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){u0&&(!id&&ud()&&(ms=id=window,pd=ms.document||{},Pi.gsap=Jn,(ms.gsapVersions||(ms.gsapVersions=[])).push(Jn.version),f0(Gc||ms.GreenSockGlobals||!ms.gsap&&ms||{}),C0.forEach(P0)),h=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=h||function(m){return setTimeout(m,o-d.time*1e3+1|0)},ja=1,p(2))},sleep:function(){(h?cancelAnimationFrame:clearTimeout)(l),ja=0,c=Qa},lagSmoothing:function(m,_){e=m||1/0,t=Math.min(_||33,e)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,_,v){var S=_?function(y,T,w,x){m(y,T,w,x),d.remove(S)}:m;return d.remove(m),a[v?"unshift":"push"](S),Lo(),S},remove:function(m,_){~(_=a.indexOf(m))&&a.splice(_,1)&&u>=_&&u--},_listeners:a},d})(),Lo=function(){return!ja&&vi.wake()},Dt={},Qy=/^[\d.\-M][\d.\-,\s]/,jy=/["']/g,eS=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(jy,"").trim():+c,i=l.substr(a+1).trim();return t},tS=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},nS=function(e){var t=(e+"").split("("),n=Dt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[eS(t[1])]:tS(e).split(",").map(g0)):Dt._CE&&Qy.test(e)?Dt._CE("",e):n},iS=function(e){return function(t){return 1-e(1-t)}},kr=function(e,t){return e&&(mn(e)?e:Dt[e]||nS(e))||t},Wr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return ri(e,function(a){Dt[a]=Pi[a]=r,Dt[o=a.toLowerCase()]=n;for(var l in r)Dt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Dt[a+"."+l]=r[l]}),r},L0=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},Qf=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/nd*(Math.asin(1/i)||0),a=function(h){return h===1?1:i*Math.pow(2,-10*h)*Ay((h-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:L0(a);return r=nd/r,l.config=function(c,h){return s(e,c,h)},l},jf=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:L0(n);return i.config=function(r){return s(e,r)},i};ri("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;Wr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Dt.Linear.easeNone=Dt.none=Dt.Linear.easeIn;Wr("Elastic",Qf("in"),Qf("out"),Qf());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};Wr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);Wr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});Wr("Circ",function(s){return-(c0(1-s*s)-1)});Wr("Sine",function(s){return s===1?1:-Ey(s*Ty)+1});Wr("Back",jf("in"),jf("out"),jf());Dt.SteppedEase=Dt.steps=Pi.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Ht;return function(a){return((i*nl(0,o,a)|0)+r)*n}}};$a.ease=Dt["quad.out"];ri("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return gd+=s+","+s+"Params,"});Sd=function(e,t){this.id=wy++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:xd,this.set=t?t.getSetter:th},el=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Do(this,+t.duration,1,1),this.data=t.data,nn&&(this._ctx=nn,nn.data.push(this)),ja||vi.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Do(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Lo(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(eh(this,n),!r._dp||r.parent||v0(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&gs(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Ht||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),m0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+i0(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+i0(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?Io(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Ht?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?qc(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Ht?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(nl(-Math.abs(this._delay),a,r),i!==!1),jc(this),Oy(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Lo(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Ht,o;if(r)for(this._tTime-=Ht,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Ht){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=ln(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&gs(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(yi(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?qc(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=Ly);var i=kn;return kn=n,vd(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),kn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,s0(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,s0(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(qi(this,n),yi(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,yi(i)),this._dur||(this._zTime=-Ht),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Ht:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Ht,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Ht)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=mn(n)?n:_0,l=function(){var h=i.then;i.then=null,r&&r(),mn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=h),o(a),i.then=h};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){Xa(this)},s})();Ii(el.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Ht,_prom:0,_ps:!1,_rts:1});Yn=(function(s){l0(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=yi(n.sortChildren),cn&&gs(n.parent||cn,Cs(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&y0(Cs(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return Za(0,arguments,this),this},t.from=function(i,r,o){return Za(1,arguments,this),this},t.fromTo=function(i,r,o,a){return Za(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,Ya(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new yn(i,r,qi(this,o),1),this},t.call=function(i,r,o){return gs(this,yn.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,h){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=h,o.parent=this,new yn(i,o,qi(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,h){return o.runBackwards=1,Ya(o).immediateRender=yi(o.immediateRender),this.staggerTo(i,r,o,a,l,c,h)},t.staggerFromTo=function(i,r,o,a,l,c,h,d){return a.startAt=o,Ya(a).immediateRender=yi(a.immediateRender),this.staggerTo(i,r,a,l,c,h,d)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,h=i<=0?0:ln(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,u,p,g,m,_,v,S,y,T,w,x;if(this!==cn&&h>l&&i>=0&&(h=l),h!==this._tTime||o||d){if(a!==this._time&&c&&(h+=this._time-a,i+=this._time-a),f=h,y=this._start,S=this._ts,_=!S,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=ln(h%m),h===l?(g=this._repeat,f=c):(T=ln(h/m),g=~~T,g&&g===T&&(f=c,g--),f>c&&(f=c)),T=Io(this._tTime,m),!a&&this._tTime&&T!==g&&this._tTime-T*m-this._dur<=0&&(T=g),w&&g&1&&(f=c-f,x=1),g!==T&&!this._lock){var M=w&&T&1,A=M===(w&&g&1);if(g<T&&(M=!M),a=M?0:h%c?c:h,this._lock=1,this.render(a||(x?0:ln(g*m)),r,!c)._lock=0,this._tTime=h,!r&&this.parent&&Ci(this,"onRepeat"),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,T=g),a&&a!==this._time||_!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,A&&(this._lock=2,a=M?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!_)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(v=Hy(this,ln(a),ln(f)),v&&(h-=f-(f=v._start))),this._tTime=h,this._time=f,this._act=!!S,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&h&&c&&!r&&!T&&(Ci(this,"onStart"),this._tTime!==h))return this;if(f>=a&&i>=0)for(u=this._first;u;){if(p=u._next,(u._act||f>=u._start)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(f-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(f-u._start)*u._ts,r,o),f!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=-Ht);break}}u=p}else{u=this._last;for(var b=i<0?i:f;u;){if(p=u._prev,(u._act||b<=u._end)&&u._ts&&v!==u){if(u.parent!==this)return this.render(i,r,o);if(u.render(u._ts>0?(b-u._start)*u._ts:(u._dirty?u.totalDuration():u._tDur)+(b-u._start)*u._ts,r,o||kn&&vd(u)),f!==this._time||!this._ts&&!_){v=0,p&&(h+=this._zTime=b?-Ht:Ht);break}}u=p}}if(v&&!r&&(this.pause(),v.render(f>=a?0:-Ht)._zTime=f>=a?1:-1,this._ts))return this._start=y,jc(this),this.render(i,r,o);this._onUpdate&&!r&&Ci(this,"onUpdate",!0),(h===l&&this._tTime>=this.totalDuration()||!h&&a)&&(y===this._start||Math.abs(S)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(h===l&&this._ts>0||!h&&this._ts<0)&&cr(this,1),!r&&!(i<0&&!a)&&(h||a||!l)&&(Ci(this,h===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(Is(r)||(r=qi(this,r,i)),!(i instanceof el)){if(Zn(i))return i.forEach(function(a){return o.add(a,r)}),this;if(Pn(i))return this.addLabel(i,r);if(mn(i))i=yn.delayedCall(0,i);else return this}return this!==i?gs(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Yi);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof yn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return Pn(i)?this.removeLabel(i):mn(i)?this.killTweensOf(i):(i.parent===this&&Qc(this,i),i===this._recent&&(this._recent=this._last),zr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=ln(vi.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=qi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=yn.delayedCall(0,r||Qa,o);return a.data="isPause",this._hasPause=1,gs(this,a,qi(this,i))},t.removePause=function(i){var r=this._first;for(i=qi(this,i);r;)r._start===i&&r.data==="isPause"&&cr(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)or!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Zi(i),l=this._first,c=Is(r),h;l;)l instanceof yn?Ny(l._targets,a)&&(c?(!or||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(h=l.getTweensOf(a,r)).length&&o.push.apply(o,h),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=qi(o,i),l=r,c=l.startAt,h=l.onStart,d=l.onStartParams,f=l.immediateRender,u,p=yn.to(o,Ii({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Ht,onStart:function(){if(o.pause(),!u){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Do(p,m,0,1).render(p._time,!0,!0),u=1}h&&h.apply(p,d||[])}},r));return f?p.render(0):p},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,Ii({startAt:{time:qi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),r0(this,qi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),r0(this,qi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Ht)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=ln(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return zr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),zr(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Yi,c,h,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),h=a._start,h>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,gs(o,a,h-a._delay,1)._lock=0):l=h,h<0&&a._ts&&(r-=h,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=ln(h/o._ts),o._time-=h,o._tTime-=h),o.shiftChildren(-h,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Do(o,o===cn&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(cn._ts&&(m0(cn,qc(i,cn)),p0=vi.frame),vi.frame>=t0){t0+=Si.autoSleep||120;var r=cn._first;if((!r||!r._ts)&&Si.autoSleep&&vi._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||vi.sleep()}}},e})(el);Ii(Yn.prototype,{_lock:0,_hasPause:0,_forcing:0});sS=function(e,t,n,i,r,o,a){var l=new oi(this._pt,e,t,0,1,Ed,null,r),c=0,h=0,d,f,u,p,g,m,_,v;for(l.b=n,l.e=i,n+="",i+="",(_=~i.indexOf("random("))&&(i=No(i)),o&&(v=[n,i],o(v,e,t),n=v[0],i=v[1]),f=n.match(Jf)||[];d=Jf.exec(i);)p=d[0],g=i.substring(c,d.index),u?u=(u+1)%5:g.substr(-5)==="rgba("&&(u=1),p!==f[h++]&&(m=parseFloat(f[h-1])||0,l._pt={_next:l._pt,p:g||h===1?g:",",s:m,c:p.charAt(1)==="="?Gr(m,p)-m:parseFloat(p)-m,m:u&&u<4?Math.round:0},c=Jf.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(dd.test(i)||_)&&(l.e=0),this._pt=l,l},Md=function(e,t,n,i,r,o,a,l,c,h){mn(i)&&(i=i(r||0,e,o));var d=e[t],f=n!=="get"?n:mn(d)?c?e[t.indexOf("set")||!mn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,u=mn(d)?c?cS:F0:wd,p;if(Pn(i)&&(~i.indexOf("random(")&&(i=No(i)),i.charAt(1)==="="&&(p=Gr(f,i)+(Hn(f)||0),(p||p===0)&&(i=p))),!h||f!==i||cd)return!isNaN(f*i)&&i!==""?(p=new oi(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?uS:U0,0,u),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&Kc(t,i),sS.call(this,e,t,f,i,u,l||Si.stringFilter,c))},rS=function(e,t,n,i,r){if(mn(e)&&(e=Ja(e,r,t,n,i)),!_s(e)||e.style&&e.nodeType||Zn(e)||h0(e))return Pn(e)?Ja(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=Ja(e[a],r,t,n,i);return o},bd=function(e,t,n,i,r,o){var a,l,c,h;if(xi[e]&&(a=new xi[e]).init(r,a.rawVars?t[e]:rS(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new oi(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==Co))for(c=n._ptLookup[n._targets.indexOf(r)],h=a._props.length;h--;)c[a._props[h]]=l;return a},Td=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,h=i.runBackwards,d=i.yoyoEase,f=i.keyframes,u=i.autoRevert,p=e._dur,g=e._startAt,m=e._targets,_=e.parent,v=_&&_.data==="nested"?_.vars.targets:m,S=e._overwrite==="auto"&&!hd,y=e.timeline,T=i.easeReverse||d,w,x,M,A,b,P,L,O,I,z,W,k,K;if(y&&(!f||!r)&&(r="none"),e._ease=kr(r,$a.ease),e._rEase=T&&(kr(T)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||f&&!i.stagger){if(O=m[0]?lr(m[0]).harness:0,k=O&&i[O.prop],w=Xc(i,md),g&&(g._zTime<0&&g.progress(1),t<0&&h&&a&&!u?g.render(-1,!0):g.revert(h&&p?kc:Dy),g._lazy=0),o){if(cr(e._startAt=yn.set(m,Ii({data:"isStart",overwrite:!1,parent:_,immediateRender:!0,lazy:!g&&yi(l),startAt:null,delay:0,onUpdate:c&&function(){return Ci(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(kn||!a&&!u)&&e._startAt.revert(kc),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(h&&p&&!g){if(t&&(a=!1),M=Ii({overwrite:!1,data:"isFromStart",lazy:a&&!g&&yi(l),immediateRender:a,stagger:0,parent:_},w),k&&(M[O.prop]=k),cr(e._startAt=yn.set(m,M)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(kn?e._startAt.revert(kc):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Ht,Ht);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&yi(l)||l&&!p,x=0;x<m.length;x++){if(b=m[x],L=b._gsap||_d(m)[x]._gsap,e._ptLookup[x]=z={},sd[L.id]&&ar.length&&Wc(),W=v===m?x:v.indexOf(b),O&&(I=new O).init(b,k||w,e,W,v)!==!1&&(e._pt=A=new oi(e._pt,b,I.name,0,1,I.render,I,0,I.priority),I._props.forEach(function(G){z[G]=A}),I.priority&&(P=1)),!O||k)for(M in w)xi[M]&&(I=bd(M,w,e,W,b,v))?I.priority&&(P=1):z[M]=A=Md.call(e,b,M,"get",w[M],W,v,0,i.stringFilter);e._op&&e._op[x]&&e.kill(b,e._op[x]),S&&e._pt&&(or=e,cn.killTweensOf(b,z,e.globalTime(t)),K=!e.parent,or=0),e._pt&&l&&(sd[L.id]=1)}P&&Rd(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!K,f&&t<=0&&y.render(Yi,!0,!0)},oS=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],h,d,f,u;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,u=e._targets.length;u--;){if(h=f[u][t],h&&h.d&&h.d._pt)for(h=h.d._pt;h&&h.p!==t&&h.fp!==t;)h=h._next;if(!h)return cd=1,e.vars[t]="+=0",Td(e,a),cd=0,l?Ka(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(h)}for(u=c.length;u--;)d=c[u],h=d._pt||d,h.s=(i||i===0)&&!r?i:h.s+(i||0)+o*h.c,h.c=n-h.s,d.e&&(d.e=gn(n)+Hn(d.e)),d.b&&(d.b=h.s+Hn(d.b))},aS=function(e,t){var n=e[0]?lr(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=Po({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},lS=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Zn(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},Ja=function(e,t,n,i,r){return mn(e)?e.call(t,n,i,r):Pn(e)&&~e.indexOf("random(")?No(e):e},Zc=gd+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",N0={};ri(Zc+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return N0[s]=1});Zc=Zc.split(",");yn=(function(s){l0(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:Ya(i))||this;var l=a.vars,c=l.duration,h=l.delay,d=l.immediateRender,f=l.stagger,u=l.overwrite,p=l.keyframes,g=l.defaults,m=l.scrollTrigger,_=i.parent||cn,v=(Zn(n)||h0(n)?Is(n[0]):"length"in i)?[n]:Zi(n),S,y,T,w,x,M,A,b;if(a._targets=v.length?_d(v):Ka("GSAP target "+n+" not found. https://gsap.com",!Si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=u,p||f||zc(c)||zc(h)){i=a.vars;var P=i.easeReverse||i.yoyoEase;if(S=a.timeline=new Yn({data:"nested",defaults:g||{},targets:_&&_.data==="nested"?_.vars.targets:v}),S.kill(),S.parent=S._dp=Cs(a),S._start=0,f||zc(c)||zc(h)){if(w=v.length,A=f&&T0(f),_s(f))for(x in f)~Zc.indexOf(x)&&(b||(b={}),b[x]=f[x]);for(y=0;y<w;y++)T=Xc(i,N0),T.stagger=0,P&&(T.easeReverse=P),b&&Po(T,b),M=v[y],T.duration=+Ja(c,Cs(a),y,M,v),T.delay=(+Ja(h,Cs(a),y,M,v)||0)-a._delay,!f&&w===1&&T.delay&&(a._delay=h=T.delay,a._start+=h,T.delay=0),S.to(M,T,A?A(y,M,v):0),S._ease=Dt.none;S.duration()?c=h=0:a.timeline=0}else if(p){Ya(Ii(S.vars.defaults,{ease:"none"})),S._ease=kr(p.ease||i.ease||"none");var L=0,O,I,z;if(Zn(p))p.forEach(function(W){return S.to(v,W,">")}),S.duration();else{T={};for(x in p)x==="ease"||x==="easeEach"||lS(x,p[x],T,p.easeEach);for(x in T)for(O=T[x].sort(function(W,k){return W.t-k.t}),L=0,y=0;y<O.length;y++)I=O[y],z={ease:I.e,duration:(I.t-(y?O[y-1].t:0))/100*c},z[x]=I.v,S.to(v,z,L),L+=z.duration;S.duration()<c&&S.to({},{duration:c-S.duration()})}}c||a.duration(c=S.duration())}else a.timeline=0;return u===!0&&!hd&&(or=Cs(a),cn.killTweensOf(v),or=0),gs(_,Cs(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===ln(_._time)&&yi(d)&&By(Cs(a))&&_.data!=="nested")&&(a._tTime=-Ht,a.render(Math.max(0,-h)||0)),m&&y0(Cs(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,h=i<0,d=i>l-Ht&&!h?l:i<Ht?0:i,f,u,p,g,m,_,v,S;if(!c)ky(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==h||this._lazy){if(f=d,S=this.timeline,this._repeat){if(g=c+this._rDelay,this._repeat<-1&&h)return this.totalTime(g*100+i,r,o);if(f=ln(d%g),d===l?(p=this._repeat,f=c):(m=ln(d/g),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),_=this._yoyo&&p&1,_&&(f=c-f),m=Io(this._tTime,g),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!_&&!this._lock&&f!==g&&this._initted&&(this._lock=o=1,this.render(ln(g*p),!0).invalidate()._lock=0)}if(!this._initted){if(S0(this,h?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var T=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=v=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=v=this._ease(f/c);if(this._from&&(this.ratio=v=1-v),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(Ci(this,"onStart"),this._tTime!==d))return this;for(u=this._pt;u;)u.r(v,u.d),u=u._next;S&&S.render(i<0?i:S._dur*S._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(h&&rd(this,i,r,o),Ci(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&Ci(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(h&&!this._onUpdate&&rd(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&cr(this,1),!r&&!(h&&!a)&&(d||a||_)&&(Ci(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){ja||vi.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),h;return this._initted||Td(this,c),h=this._ease(c/this._dur),oS(this,i,r,o,a,h,c,l)?this.resetTo(i,r,o,a,1):(eh(this,0),this.parent||x0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?Xa(this):this.scrollTrigger&&this.scrollTrigger.kill(!!kn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,or&&or.vars.overwrite!==!0)._first||Xa(this),this.parent&&o!==this.timeline.totalDuration()&&Do(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Zi(i):a,c=this._ptLookup,h=this._pt,d,f,u,p,g,m,_;if((!r||r==="all")&&Uy(a,l))return r==="all"&&(this._pt=0),Xa(this);for(d=this._op=this._op||[],r!=="all"&&(Pn(r)&&(g={},ri(r,function(v){return g[v]=1}),r=g),r=aS(a,r)),_=a.length;_--;)if(~l.indexOf(a[_])){f=c[_],r==="all"?(d[_]=r,p=f,u={}):(u=d[_]=d[_]||{},p=r);for(g in p)m=f&&f[g],m&&((!("kill"in m.d)||m.d.kill(g)===!0)&&Qc(this,m,"_pt"),delete f[g]),u!=="all"&&(u[g]=1)}return this._initted&&!this._pt&&h&&Xa(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return Za(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return Za(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return cn.killTweensOf(i,r,o)},e})(el);Ii(yn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});ri("staggerTo,staggerFrom,staggerFromTo",function(s){yn[s]=function(){var e=new Yn,t=od.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});wd=function(e,t,n){return e[t]=n},F0=function(e,t,n){return e[t](n)},cS=function(e,t,n,i){return e[t](i.fp,n)},hS=function(e,t,n){return e.setAttribute(t,n)},th=function(e,t){return mn(e[t])?F0:$c(e[t])&&e.setAttribute?hS:wd},U0=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},uS=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Ed=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Ad=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},fS=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},dS=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Qc(this,t,"_pt"):t.dep||(n=1),t=i;return!n},pS=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Rd=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},oi=(function(){function s(t,n,i,r,o,a,l,c,h){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||U0,this.d=l||this,this.set=c||wd,this.pr=h||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=pS,this.m=n,this.mt=r,this.tween=i},s})();ri(gd+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return md[s]=1});Pi.TweenMax=Pi.TweenLite=yn;Pi.TimelineLite=Pi.TimelineMax=Yn;cn=new Yn({sortChildren:!1,defaults:$a,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});Si.stringFilter=yd;Hr=[],Vc={},mS=[],a0=0,gS=0,ed=function(e){return(Vc[e]||mS).map(function(t){return t()})},tl=function(){var e=Date.now(),t=[];e-a0>2&&(ed("matchMediaInit"),Hr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=ms.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),ed("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),a0=e,ed("matchMedia"))},O0=(function(){function s(t,n){this.selector=n&&ad(n),this.data=[],this._r=[],this.isReverted=!1,this.id=gS++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){mn(n)&&(r=i,i=n,n=mn);var o=this,a=function(){var c=nn,h=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=ad(r)),nn=o,d=i.apply(o,arguments),mn(d)&&o._r.push(d),nn=c,o.selector=h,o.isReverted=!1,d};return o.last=a,n===mn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=nn;nn=null,n(this),nn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof yn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(h){return a.splice(a.indexOf(h),1)}));for(a.map(function(h){return{g:h._dur||h._delay||h._sat&&!h._sat.vars.immediateRender?h.globalTime(0):-1/0,t:h}}).sort(function(h,d){return d.g-h.g||-1/0}).forEach(function(h){return h.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof Yn?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof yn)&&c.revert&&c.revert(n);r._r.forEach(function(h){return h(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=Hr.length;o--;)Hr[o].id===this.id&&Hr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(tl):a.removeEventListener("change",tl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),_S=(function(){function s(t){this.contexts=[],this.scope=t,nn&&nn.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){_s(n)||(n={matches:n});var o=new O0(0,r||this.scope),a=o.conditions={},l,c,h;nn&&!o.selector&&(o.selector=nn.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?h=1:(l=ms.matchMedia(n[c]),l&&(Hr.indexOf(o)<0&&Hr.push(o),(a[c]=l.matches)&&(h=1),l.addListener?l.addListener(tl):l.addEventListener("change",tl),(o._mqs||(o._mqs=[])).push(l)));return h&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Jc={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return P0(i)})},timeline:function(e){return new Yn(e)},getTweensOf:function(e,t){return cn.getTweensOf(e,t)},getProperty:function(e,t,n,i){Pn(e)&&(e=Zi(e)[0]);var r=lr(e||{}).get,o=n?_0:g0;return n==="native"&&(n=""),e&&(t?o((xi[t]&&xi[t].get||r)(e,t,n,i)):function(a,l,c){return o((xi[a]&&xi[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Zi(e),e.length>1){var i=e.map(function(h){return Jn.quickSetter(h,t,n)}),r=i.length;return function(h){for(var d=r;d--;)i[d](h)}}e=e[0]||{};var o=xi[t],a=lr(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(h){var d=new o;Co._pt=0,d.init(e,n?h+n:h,Co,0,[e]),d.render(1,d),Co._pt&&Ad(1,Co)}:a.set(e,l);return o?c:function(h){return c(e,l,n?h+n:h,a,1)}},quickTo:function(e,t,n){var i,r=Jn.to(e,Ii((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,h){return r.resetTo(t,l,c,h)};return o.tween=r,o},isTweening:function(e){return cn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=kr(e.ease,$a.ease)),n0($a,e||{})},config:function(e){return n0(Si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!xi[a]&&!Pi[a]&&Ka(t+" effect requires "+a+" plugin.")}),$f[t]=function(a,l,c){return n(Zi(a),Ii(l||{},r),c)},o&&(Yn.prototype[t]=function(a,l,c){return this.add($f[t](a,_s(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Dt[e]=kr(t)},parseEase:function(e,t){return arguments.length?kr(e,t):Dt},getById:function(e){return cn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Yn(e),i,r;for(n.smoothChildTiming=yi(e.smoothChildTiming),cn.remove(n),n._dp=0,n._time=n._tTime=cn._time,i=cn._first;i;)r=i._next,(t||!(!i._dur&&i instanceof yn&&i.vars.onComplete===i._targets[0]))&&gs(n,i,i._start-i._delay),i=r;return gs(cn,n,0),n},context:function(e,t){return e?new O0(e,t):nn},matchMedia:function(e){return new _S(e)},matchMediaRefresh:function(){return Hr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||tl()},addEventListener:function(e,t){var n=Vc[e]||(Vc[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Vc[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Zy,wrapYoyo:Jy,distribute:T0,random:E0,snap:w0,normalize:Yy,getUnit:Hn,clamp:Gy,splitColor:I0,toArray:Zi,selector:ad,mapRange:R0,pipe:Xy,unitize:qy,interpolate:$y,shuffle:b0},install:f0,effects:$f,ticker:vi,updateRoot:Yn.updateRoot,plugins:xi,globalTimeline:cn,core:{PropTween:oi,globals:d0,Tween:yn,Timeline:Yn,Animation:el,getCache:lr,_removeLinkedListItem:Qc,reverting:function(){return kn},context:function(e){return e&&nn&&(nn.data.push(e),e._ctx=nn),nn},suppressOverwrites:function(e){return hd=e}}};ri("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Jc[s]=yn[s]});vi.add(Yn.updateRoot);Co=Jc.to({},{duration:0});xS=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},vS=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=xS(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},td=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(Pn(r)&&(l={},ri(r,function(h){return l[h]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}vS(a,r)}}}},Jn=Jc.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)kn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},td("roundProps",ld),td("modifiers"),td("snap",w0))||Jc;yn.version=Yn.version=Jn.version="3.15.1";u0=1;ud()&&Lo();yS=Dt.Power0,SS=Dt.Power1,MS=Dt.Power2,bS=Dt.Power3,TS=Dt.Power4,wS=Dt.Linear,ES=Dt.Quad,AS=Dt.Cubic,RS=Dt.Quart,CS=Dt.Quint,PS=Dt.Strong,IS=Dt.Elastic,DS=Dt.Back,LS=Dt.SteppedEase,NS=Dt.Bounce,FS=Dt.Sine,US=Dt.Expo,OS=Dt.Circ});var B0,ur,Uo,Fd,Zr,BS,z0,Ud,zS,Ls,Yr,Oo,Fo,k0,Od,kS,HS,xs,Id,VS,GS,WS,XS,Z0,J0,qS,YS,ZS,JS,$S,KS,hn,Mi,QS,$0,jS,K0,Q0,Dd,Di,H0,Bo,Ld,V0,G0,j0,eg,dr,fr,W0,eM,pr,Ds,tM,X0,nM,iM,nh,sl,tg,ng,q0,Bd,Nd,rl,ih,Pd,sM,Xr,il,qr,ig,rM,oM,Y0,aM,zd,sg=Jt(()=>{Cd();zS=function(){return typeof window<"u"},Ls={},Yr=180/Math.PI,Oo=Math.PI/180,Fo=Math.atan2,k0=1e8,Od=/([A-Z])/g,kS=/(left|right|width|margin|padding|x)/i,HS=/[\s,\(]\S/,xs={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},Id=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},VS=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},GS=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},WS=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},XS=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},Z0=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},J0=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},qS=function(e,t,n){return e.style[t]=n},YS=function(e,t,n){return e.style.setProperty(t,n)},ZS=function(e,t,n){return e._gsap[t]=n},JS=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},$S=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},KS=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},hn="transform",Mi=hn+"Origin",QS=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in Ls&&r){if(this.tfm=this.tfm||{},e!=="transform")e=xs[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=Ds(i,a)}):this.tfm[e]=o.x?o[e]:Ds(i,e),e===Mi&&(this.tfm.zOrigin=o.zOrigin);else return xs.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf(hn)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Mi,t,"")),e=hn}(r||t)&&this.props.push(e,t,r[e])},$0=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},jS=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(Od,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=Ud(),(!r||!r.isStart)&&!n[hn]&&($0(n),i.zOrigin&&n[Mi]&&(n[Mi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},K0=function(e,t){var n={target:e,props:[],revert:jS,save:QS};return e._gsap||Jn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Dd=function(e,t){var n=ur.createElementNS?ur.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):ur.createElement(e);return n&&n.style?n:ur.createElement(e)},Di=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Od,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,Bo(t)||t,1)||""},H0="O,Moz,ms,Ms,Webkit".split(","),Bo=function(e,t,n){var i=t||Zr,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(H0[o]+e in r););return o<0?null:(o===3?"ms":o>=0?H0[o]:"")+e},Ld=function(){zS()&&window.document&&(B0=window,ur=B0.document,Uo=ur.documentElement,Zr=Dd("div")||{style:{}},BS=Dd("div"),hn=Bo(hn),Mi=hn+"Origin",Zr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Q0=!!Bo("perspective"),Ud=Jn.core.reverting,Fd=1)},V0=function(e){var t=e.ownerSVGElement,n=Dd("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),Uo.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),Uo.removeChild(n),r},G0=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},j0=function(e){var t,n;try{t=e.getBBox()}catch{t=V0(e),n=1}return t&&(t.width||t.height)||n||(t=V0(e)),t&&!t.width&&!t.x&&!t.y?{x:+G0(e,["x","cx","x1"])||0,y:+G0(e,["y","cy","y1"])||0,width:0,height:0}:t},eg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&j0(e))},dr=function(e,t){if(t){var n=e.style,i;t in Ls&&t!==Mi&&(t=hn),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Od,"-$1").toLowerCase())):n.removeAttribute(t)}},fr=function(e,t,n,i,r,o){var a=new oi(e._pt,t,n,0,1,o?J0:Z0);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},W0={deg:1,rad:1,turn:1},eM={grid:1,flex:1},pr=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=Zr.style,l=kS.test(t),c=e.tagName.toLowerCase()==="svg",h=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",u=i==="%",p,g,m,_;if(i===o||!r||W0[i]||W0[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),_=e.getCTM&&eg(e),(u||o==="%")&&(Ls[t]||~t.indexOf("adius")))return p=_?e.getBBox()[l?"width":"height"]:e[h],gn(u?r/p*d:r/100*p);if(a[l?"width":"height"]=d+(f?o:i),g=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,_&&(g=(e.ownerSVGElement||{}).parentNode),(!g||g===ur||!g.appendChild)&&(g=ur.body),m=g._gsap,m&&u&&m.width&&l&&m.time===vi.time&&!m.uncache)return gn(r/m.width*d);if(u&&(t==="height"||t==="width")){var v=e.style[t];e.style[t]=d+i,p=e[h],v?e.style[t]=v:dr(e,t)}else(u||o==="%")&&!eM[Di(g,"display")]&&(a.position=Di(e,"position")),g===e&&(a.position="static"),g.appendChild(Zr),p=Zr[h],g.removeChild(Zr),a.position="absolute";return l&&u&&(m=lr(g),m.time=vi.time,m.width=g[h]),gn(f?p*r/d:p&&r?d/p*r:0)},Ds=function(e,t,n,i){var r;return Fd||Ld(),t in xs&&t!=="transform"&&(t=xs[t],~t.indexOf(",")&&(t=t.split(",")[0])),Ls[t]&&t!=="transform"?(r=rl(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ih(Di(e,Mi))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=nh[t]&&nh[t](e,t,n)||Di(e,t)||xd(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?pr(e,t,r,n)+n:r},tM=function(e,t,n,i){if(!n||n==="none"){var r=Bo(t,e,1),o=r&&Di(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=Di(e,"borderTopColor"))}var a=new oi(this._pt,e.style,t,0,1,Ed),l=0,c=0,h,d,f,u,p,g,m,_,v,S,y,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=Di(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(g=e.style[t],e.style[t]=i,i=Di(e,t)||i,g?e.style[t]=g:dr(e,t)),h=[n,i],yd(h),n=h[0],i=h[1],f=n.match(Vr)||[],T=i.match(Vr)||[],T.length){for(;d=Vr.exec(i);)m=d[0],v=i.substring(l,d.index),p?p=(p+1)%5:(v.substr(-5)==="rgba("||v.substr(-5)==="hsla(")&&(p=1),m!==(g=f[c++]||"")&&(u=parseFloat(g)||0,y=g.substr((u+"").length),m.charAt(1)==="="&&(m=Gr(u,m)+y),_=parseFloat(m),S=m.substr((_+"").length),l=Vr.lastIndex-S.length,S||(S=S||Si.units[t]||y,l===i.length&&(i+=S,a.e+=S)),y!==S&&(u=pr(e,t,g,S)||0),a._pt={_next:a._pt,p:v||c===1?v:",",s:u,c:_-u,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?J0:Z0;return dd.test(i)&&(a.e=0),this._pt=a,a},X0={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},nM=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=X0[n]||n,t[1]=X0[i]||i,t.join(" ")},iM=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],Ls[a]&&(l=1,a=a==="transformOrigin"?Mi:hn),dr(n,a);l&&(dr(n,hn),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",rl(n,1),o.uncache=1,$0(i)))}},nh={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new oi(e._pt,t,n,0,0,iM);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},sl=[1,0,0,1,0,0],tg={},ng=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},q0=function(e){var t=Di(e,hn);return ng(t)?sl:t.substr(7).match(fd).map(gn)},Bd=function(e,t){var n=e._gsap||lr(e),i=e.style,r=q0(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?sl:r):(r===sl&&!e.offsetParent&&e!==Uo&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,Uo.appendChild(e)),r=q0(e),l?i.display=l:dr(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):Uo.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},Nd=function(e,t,n,i,r,o){var a=e._gsap,l=r||Bd(e,!0),c=a.xOrigin||0,h=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,u=l[0],p=l[1],g=l[2],m=l[3],_=l[4],v=l[5],S=t.split(" "),y=parseFloat(S[0])||0,T=parseFloat(S[1])||0,w,x,M,A;n?l!==sl&&(x=u*m-p*g)&&(M=y*(m/x)+T*(-g/x)+(g*v-m*_)/x,A=y*(-p/x)+T*(u/x)-(u*v-p*_)/x,y=M,T=A):(w=j0(e),y=w.x+(~S[0].indexOf("%")?y/100*w.width:y),T=w.y+(~(S[1]||S[0]).indexOf("%")?T/100*w.height:T)),i||i!==!1&&a.smooth?(_=y-c,v=T-h,a.xOffset=d+(_*u+v*g)-_,a.yOffset=f+(_*p+v*m)-v):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=T,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Mi]="0px 0px",o&&(fr(o,a,"xOrigin",c,y),fr(o,a,"yOrigin",h,T),fr(o,a,"xOffset",d,a.xOffset),fr(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},rl=function(e,t){var n=e._gsap||new Sd(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=Di(e,Mi)||"0",h,d,f,u,p,g,m,_,v,S,y,T,w,x,M,A,b,P,L,O,I,z,W,k,K,G,C,J,de,Pe,N,Q;return h=d=f=g=m=_=v=S=y=0,u=p=1,n.svg=!!(e.getCTM&&eg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[hn]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[hn]!=="none"?l[hn]:"")),i.scale=i.rotate=i.translate="none"),x=Bd(e,n.svg),n.svg&&(n.uncache?(K=e.getBBox(),c=n.xOrigin-K.x+"px "+(n.yOrigin-K.y)+"px",k=""):k=!t&&e.getAttribute("data-svg-origin"),Nd(e,k||c,!!k||n.originIsAbsolute,n.smooth!==!1,x)),T=n.xOrigin||0,w=n.yOrigin||0,x!==sl&&(P=x[0],L=x[1],O=x[2],I=x[3],h=z=x[4],d=W=x[5],x.length===6?(u=Math.sqrt(P*P+L*L),p=Math.sqrt(I*I+O*O),g=P||L?Fo(L,P)*Yr:0,v=O||I?Fo(O,I)*Yr+g:0,v&&(p*=Math.abs(Math.cos(v*Oo))),n.svg&&(h-=T-(T*P+w*O),d-=w-(T*L+w*I))):(Q=x[6],Pe=x[7],C=x[8],J=x[9],de=x[10],N=x[11],h=x[12],d=x[13],f=x[14],M=Fo(Q,de),m=M*Yr,M&&(A=Math.cos(-M),b=Math.sin(-M),k=z*A+C*b,K=W*A+J*b,G=Q*A+de*b,C=z*-b+C*A,J=W*-b+J*A,de=Q*-b+de*A,N=Pe*-b+N*A,z=k,W=K,Q=G),M=Fo(-O,de),_=M*Yr,M&&(A=Math.cos(-M),b=Math.sin(-M),k=P*A-C*b,K=L*A-J*b,G=O*A-de*b,N=I*b+N*A,P=k,L=K,O=G),M=Fo(L,P),g=M*Yr,M&&(A=Math.cos(M),b=Math.sin(M),k=P*A+L*b,K=z*A+W*b,L=L*A-P*b,W=W*A-z*b,P=k,z=K),m&&Math.abs(m)+Math.abs(g)>359.9&&(m=g=0,_=180-_),u=gn(Math.sqrt(P*P+L*L+O*O)),p=gn(Math.sqrt(W*W+Q*Q)),M=Fo(z,W),v=Math.abs(M)>2e-4?M*Yr:0,y=N?1/(N<0?-N:N):0),n.svg&&(k=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!ng(Di(e,hn)),k&&e.setAttribute("transform",k))),Math.abs(v)>90&&Math.abs(v)<270&&(r?(u*=-1,v+=g<=0?180:-180,g+=g<=0?180:-180):(p*=-1,v+=v<=0?180:-180)),t=t||n.uncache,n.x=h-((n.xPercent=h&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-h)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=gn(u),n.scaleY=gn(p),n.rotation=gn(g)+a,n.rotationX=gn(m)+a,n.rotationY=gn(_)+a,n.skewX=v+a,n.skewY=S+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Mi]=ih(c)),n.xOffset=n.yOffset=0,n.force3D=Si.force3D,n.renderTransform=n.svg?rM:Q0?ig:sM,n.uncache=0,n},ih=function(e){return(e=e.split(" "))[0]+" "+e[1]},Pd=function(e,t,n){var i=Hn(t);return gn(parseFloat(t)+parseFloat(pr(e,"x",n+"px",i)))+i},sM=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,ig(e,t)},Xr="0deg",il="0px",qr=") ",ig=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,h=n.rotationY,d=n.rotationX,f=n.skewX,u=n.skewY,p=n.scaleX,g=n.scaleY,m=n.transformPerspective,_=n.force3D,v=n.target,S=n.zOrigin,y="",T=_==="auto"&&e&&e!==1||_===!0;if(S&&(d!==Xr||h!==Xr)){var w=parseFloat(h)*Oo,x=Math.sin(w),M=Math.cos(w),A;w=parseFloat(d)*Oo,A=Math.cos(w),o=Pd(v,o,x*A*-S),a=Pd(v,a,-Math.sin(w)*-S),l=Pd(v,l,M*A*-S+S)}m!==il&&(y+="perspective("+m+qr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(T||o!==il||a!==il||l!==il)&&(y+=l!==il||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+qr),c!==Xr&&(y+="rotate("+c+qr),h!==Xr&&(y+="rotateY("+h+qr),d!==Xr&&(y+="rotateX("+d+qr),(f!==Xr||u!==Xr)&&(y+="skew("+f+", "+u+qr),(p!==1||g!==1)&&(y+="scale("+p+", "+g+qr),v.style[hn]=y||"translate(0, 0)"},rM=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,h=n.skewY,d=n.scaleX,f=n.scaleY,u=n.target,p=n.xOrigin,g=n.yOrigin,m=n.xOffset,_=n.yOffset,v=n.forceCSS,S=parseFloat(o),y=parseFloat(a),T,w,x,M,A;l=parseFloat(l),c=parseFloat(c),h=parseFloat(h),h&&(h=parseFloat(h),c+=h,l+=h),l||c?(l*=Oo,c*=Oo,T=Math.cos(l)*d,w=Math.sin(l)*d,x=Math.sin(l-c)*-f,M=Math.cos(l-c)*f,c&&(h*=Oo,A=Math.tan(c-h),A=Math.sqrt(1+A*A),x*=A,M*=A,h&&(A=Math.tan(h),A=Math.sqrt(1+A*A),T*=A,w*=A)),T=gn(T),w=gn(w),x=gn(x),M=gn(M)):(T=d,M=f,w=x=0),(S&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(S=pr(u,"x",o,"px"),y=pr(u,"y",a,"px")),(p||g||m||_)&&(S=gn(S+p-(p*T+g*x)+m),y=gn(y+g-(p*w+g*M)+_)),(i||r)&&(A=u.getBBox(),S=gn(S+i/100*A.width),y=gn(y+r/100*A.height)),A="matrix("+T+","+w+","+x+","+M+","+S+","+y+")",u.setAttribute("transform",A),v&&(u.style[hn]=A)},oM=function(e,t,n,i,r){var o=360,a=Pn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?Yr:1),c=l-i,h=i+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*k0)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*k0)%o-~~(c/o)*o)),e._pt=f=new oi(e._pt,t,n,i,c,VS),f.e=h,f.u="deg",e._props.push(n),f},Y0=function(e,t){for(var n in t)e[n]=t[n];return e},aM=function(e,t,n){var i=Y0({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,h,d,f,u,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[hn]=t,a=rl(n,1),dr(n,hn),n.setAttribute("transform",c)):(c=getComputedStyle(n)[hn],o[hn]=t,a=rl(n,1),o[hn]=c);for(l in Ls)c=i[l],h=a[l],c!==h&&r.indexOf(l)<0&&(u=Hn(c),p=Hn(h),d=u!==p?pr(n,l,c,p):parseFloat(c),f=parseFloat(h),e._pt=new oi(e._pt,a,l,d,f-d,Id),e._pt.u=p||0,e._props.push(l));Y0(a,i)};ri("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});nh[e>1?"border"+s:s]=function(a,l,c,h,d){var f,u;if(arguments.length<4)return f=o.map(function(p){return Ds(a,p,c)}),u=f.join(" "),u.split(f[0]).length===5?f[0]:u;f=(h+"").split(" "),u={},o.forEach(function(p,g){return u[p]=f[g]=f[g]||f[(g-1)/2|0]}),a.init(l,u,d)}});zd={name:"css",register:Ld,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,h,d,f,u,p,g,m,_,v,S,y,T,w,x,M,A;Fd||Ld(),this.styles=this.styles||K0(e),M=this.styles.props,this.tween=n;for(g in t)if(g!=="autoRound"&&(h=t[g],!(xi[g]&&bd(g,t,n,i,e,r)))){if(u=typeof h,p=nh[g],u==="function"&&(h=h.call(n,i,e,r),u=typeof h),u==="string"&&~h.indexOf("random(")&&(h=No(h)),p)p(this,e,g,h,n)&&(x=1);else if(g.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(g)+"").trim(),h+="",Ps.lastIndex=0,Ps.test(c)||(m=Hn(c),_=Hn(h),_?m!==_&&(c=pr(e,g,c,_)+_):m&&(h+=m)),this.add(a,"setProperty",c,h,i,r,0,0,g),o.push(g),M.push(g,0,a[g]);else if(u!=="undefined"){if(l&&g in l?(c=typeof l[g]=="function"?l[g].call(n,i,e,r):l[g],Pn(c)&&~c.indexOf("random(")&&(c=No(c)),Hn(c+"")||c==="auto"||(c+=Si.units[g]||Hn(Ds(e,g))||""),(c+"").charAt(1)==="="&&(c=Ds(e,g))):c=Ds(e,g),f=parseFloat(c),v=u==="string"&&h.charAt(1)==="="&&h.substr(0,2),v&&(h=h.substr(2)),d=parseFloat(h),g in xs&&(g==="autoAlpha"&&(f===1&&Ds(e,"visibility")==="hidden"&&d&&(f=0),M.push("visibility",0,a.visibility),fr(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),g!=="scale"&&g!=="transform"&&(g=xs[g],~g.indexOf(",")&&(g=g.split(",")[0]))),S=g in Ls,S){if(this.styles.save(g),A=h,u==="string"&&h.substring(0,6)==="var(--"){if(h=Di(e,h.substring(4,h.indexOf(")"))),h.substring(0,5)==="calc("){var b=e.style.perspective;e.style.perspective=h,h=Di(e,"perspective"),b?e.style.perspective=b:dr(e,"perspective")}d=parseFloat(h)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||rl(e,t.parseTransform),w=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new oi(this._pt,a,hn,0,1,T.renderTransform,T,0,-1),y.dep=1),g==="scale")this._pt=new oi(this._pt,T,"scaleY",T.scaleY,(v?Gr(T.scaleY,v+d):d)-T.scaleY||0,Id),this._pt.u=0,o.push("scaleY",g),g+="X";else if(g==="transformOrigin"){M.push(Mi,0,a[Mi]),h=nM(h),T.svg?Nd(e,h,0,w,0,this):(_=parseFloat(h.split(" ")[2])||0,_!==T.zOrigin&&fr(this,T,"zOrigin",T.zOrigin,_),fr(this,a,g,ih(c),ih(h)));continue}else if(g==="svgOrigin"){Nd(e,h,1,w,0,this);continue}else if(g in tg){oM(this,T,g,f,v?Gr(f,v+h):h);continue}else if(g==="smoothOrigin"){fr(this,T,"smooth",T.smooth,h);continue}else if(g==="force3D"){T[g]=h;continue}else if(g==="transform"){aM(this,h,e);continue}}else g in a||(g=Bo(g)||g);if(S||(d||d===0)&&(f||f===0)&&!HS.test(h)&&g in a)m=(c+"").substr((f+"").length),d||(d=0),_=Hn(h)||(g in Si.units?Si.units[g]:m),m!==_&&(f=pr(e,g,c,_)),this._pt=new oi(this._pt,S?T:a,g,f,(v?Gr(f,v+d):d)-f,!S&&(_==="px"||g==="zIndex")&&t.autoRound!==!1?XS:Id),this._pt.u=_||0,S&&A!==h?(this._pt.b=c,this._pt.e=A,this._pt.r=WS):m!==_&&_!=="%"&&(this._pt.b=c,this._pt.r=GS);else if(g in a)tM.call(this,e,g,c,v?v+h:h);else if(g in e)this.add(e,g,c||e[g],v?v+h:h,i,r);else if(g!=="parseTransform"){Kc(g,h);continue}S||(g in a?M.push(g,0,a[g]):typeof e[g]=="function"?M.push(g,2,e[g]()):M.push(g,1,c||e[g])),o.push(g)}}x&&Rd(this)},render:function(e,t){if(t.tween._time||!Ud())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:Ds,aliases:xs,getSetter:function(e,t,n){var i=xs[t];return i&&i.indexOf(",")<0&&(t=i),t in Ls&&t!==Mi&&(e._gsap.x||Ds(e,"x"))?n&&z0===n?t==="scale"?JS:ZS:(z0=n||{})&&(t==="scale"?$S:KS):e.style&&!$c(e.style[t])?qS:~t.indexOf("-")?YS:th(e,t)},core:{_removeProperty:dr,_getMatrix:Bd}};Jn.utils.checkPrefix=Bo;Jn.core.getStyleSaver=K0;(function(s,e,t,n){var i=ri(s+","+e+","+t,function(r){Ls[r]=1});ri(e,function(r){Si.units[r]="deg",tg[r]=1}),xs[i[13]]=s+","+e,ri(n,function(r){var o=r.split(":");xs[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");ri("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){Si.units[s]="px"});Jn.registerPlugin(zd)});var Wt,CR,sh=Jt(()=>{Cd();sg();Wt=Jn.registerPlugin(zd)||Jn,CR=Wt.core.Tween});function rg(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function lM(s,e,t){return e&&rg(s.prototype,e),t&&rg(s,t),s}var Vn,ah,cM,bi,mr,gr,ko,ag,Jr,Ho,lg,Ns,is,cg,hg,ug,zo,vt,ss,al,kd,hM,Us,ll,li,ai,rh,oh,Hd,lh,$n,Tn,ci,uM,Fs,ch,ol,og,fg,dg,_n,pg=Jt(()=>{hg=function(){return Vn||typeof window<"u"&&(Vn=window.gsap)&&Vn.registerPlugin&&Vn},ug=1,zo=[],vt=[],ss=[],al=Date.now,kd=function(e,t){return t},hM=function(){var e=Ho.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,vt),i.push.apply(i,ss),vt=n,ss=i,kd=function(o,a){return t[o](a)}},Us=function(e,t){return~ss.indexOf(e)&&ss[ss.indexOf(e)+1][t]},ll=function(e){return!!~lg.indexOf(e)},li=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},ai=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},rh="scrollLeft",oh="scrollTop",Hd=function(){return Ns&&Ns.isPressed||vt.cache++},lh=function(e,t){var n=function i(r){if(r||r===0){ug&&bi.history.scrollRestoration!=="manual"&&(bi.history.scrollRestoration="manual");var o=Ns&&Ns.isPressed;r=i.v=Math.round(r)||(Ns&&Ns.iOS?1:0),e(r),i.cacheID=vt.cache,o&&kd("ss",r)}else(t||vt.cache!==i.cacheID||kd("ref"))&&(i.cacheID=vt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},$n={s:rh,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:lh(function(s){return arguments.length?bi.scrollTo(s,Tn.sc()):bi.pageXOffset||mr[rh]||gr[rh]||ko[rh]||0})},Tn={s:oh,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:$n,sc:lh(function(s){return arguments.length?bi.scrollTo($n.sc(),s):bi.pageYOffset||mr[oh]||gr[oh]||ko[oh]||0})},ci=function(e,t){return(t&&t._ctx&&t._ctx.selector||Vn.utils.toArray)(e)[0]||(typeof e=="string"&&Vn.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},uM=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Fs=function(e,t){var n=t.s,i=t.sc;ll(e)&&(e=mr.scrollingElement||gr);var r=vt.indexOf(e),o=i===Tn.sc?1:2;!~r&&(r=vt.push(e)-1),vt[r+o]||li(e,"scroll",Hd);var a=vt[r+o],l=a||(vt[r+o]=lh(Us(e,n),!0)||(ll(e)?i:lh(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=Vn.getProperty(e,"scrollBehavior")==="smooth"),l},ch=function(e,t,n){var i=e,r=e,o=al(),a=o,l=t||50,c=Math.max(500,l*3),h=function(p,g){var m=al();g||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(p){var g=a,m=r,_=al();return(p||p===0)&&p!==i&&h(p),o===a||_-a>c?0:(i+(n?m:-m))/((n?_:o)-g)*1e3};return{update:h,reset:d,getVelocity:f}},ol=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},og=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},fg=function(){Ho=Vn.core.globals().ScrollTrigger,Ho&&Ho.core&&hM()},dg=function(e){return Vn=e||hg(),!ah&&Vn&&typeof document<"u"&&document.body&&(bi=window,mr=document,gr=mr.documentElement,ko=mr.body,lg=[bi,mr,gr,ko],cM=Vn.utils.clamp,cg=Vn.core.context||function(){},Jr="onpointerenter"in ko?"pointer":"mouse",ag=_n.isTouch=bi.matchMedia&&bi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in bi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,is=_n.eventTypes=("ontouchstart"in gr?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in gr?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return ug=0},500),ah=1),Ho||fg(),ah};$n.op=Tn;vt.cache=0;_n=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){ah||dg(Vn)||console.warn("Please gsap.registerPlugin(Observer)"),Ho||fg();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,h=n.preventDefault,d=n.onStop,f=n.onStopDelay,u=n.ignore,p=n.wheelSpeed,g=n.event,m=n.onDragStart,_=n.onDragEnd,v=n.onDrag,S=n.onPress,y=n.onRelease,T=n.onRight,w=n.onLeft,x=n.onUp,M=n.onDown,A=n.onChangeX,b=n.onChangeY,P=n.onChange,L=n.onToggleX,O=n.onToggleY,I=n.onHover,z=n.onHoverEnd,W=n.onMove,k=n.ignoreCheck,K=n.isNormalizer,G=n.onGestureStart,C=n.onGestureEnd,J=n.onWheel,de=n.onEnable,Pe=n.onDisable,N=n.onClick,Q=n.scrollSpeed,se=n.capture,ce=n.allowClicks,he=n.lockAxis,Re=n.onLockAxis;this.target=a=ci(a)||gr,this.vars=n,u&&(u=Vn.utils.toArray(u)),i=i||1e-9,r=r||0,p=p||1,Q=Q||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(bi.getComputedStyle(ko).lineHeight)||22);var et,Ue,Ve,Le,j,pe,xe,V=this,Te=0,Qe=0,Oe=n.passive||!h&&n.passive!==!1,ze=Fs(a,$n),rt=Fs(a,Tn),at=ze(),H=rt(),mt=~o.indexOf("touch")&&!~o.indexOf("pointer")&&is[0]==="pointerdown",it=ll(a),Ke=a.ownerDocument||mr,ye=[0,0,0],Mt=[0,0,0],Xe=0,tt=function(){return Xe=al()},D=function(fe,ee){return(V.event=fe)&&u&&uM(fe.target,u)||ee&&mt&&fe.pointerType!=="touch"||k&&k(fe,ee)},E=function(){V._vx.reset(),V._vy.reset(),Ue.pause(),d&&d(V)},X=function(){var fe=V.deltaX=og(ye),ee=V.deltaY=og(Mt),ae=Math.abs(fe)>=i,Ie=Math.abs(ee)>=i;P&&(ae||Ie)&&P(V,fe,ee,ye,Mt),ae&&(T&&V.deltaX>0&&T(V),w&&V.deltaX<0&&w(V),A&&A(V),L&&V.deltaX<0!=Te<0&&L(V),Te=V.deltaX,ye[0]=ye[1]=ye[2]=0),Ie&&(M&&V.deltaY>0&&M(V),x&&V.deltaY<0&&x(V),b&&b(V),O&&V.deltaY<0!=Qe<0&&O(V),Qe=V.deltaY,Mt[0]=Mt[1]=Mt[2]=0),(Le||Ve)&&(W&&W(V),Ve&&(m&&Ve===1&&m(V),v&&v(V),Ve=0),Le=!1),pe&&!(pe=!1)&&Re&&Re(V),j&&(J(V),j=!1),et=0},me=function(fe,ee,ae){ye[ae]+=fe,Mt[ae]+=ee,V._vx.update(fe),V._vy.update(ee),c?et||(et=requestAnimationFrame(X)):X()},le=function(fe,ee){he&&!xe&&(V.axis=xe=Math.abs(fe)>Math.abs(ee)?"x":"y",pe=!0),xe!=="y"&&(ye[2]+=fe,V._vx.update(fe,!0)),xe!=="x"&&(Mt[2]+=ee,V._vy.update(ee,!0)),c?et||(et=requestAnimationFrame(X)):X()},be=function(fe){if(!D(fe,1)){fe=ol(fe,h);var ee=fe.clientX,ae=fe.clientY,Ie=ee-V.x,oe=ae-V.y,ke=V.isDragging;V.x=ee,V.y=ae,(ke||(Ie||oe)&&(Math.abs(V.startX-ee)>=r||Math.abs(V.startY-ae)>=r))&&(Ve||(Ve=ke?2:1),ke||(V.isDragging=!0),le(Ie,oe))}},Ee=V.onPress=function(ve){D(ve,1)||ve&&ve.button||(V.axis=xe=null,Ue.pause(),V.isPressed=!0,ve=ol(ve),Te=Qe=0,V.startX=V.x=ve.clientX,V.startY=V.y=ve.clientY,V._vx.reset(),V._vy.reset(),li(K?a:Ke,is[1],be,Oe,!0),V.deltaX=V.deltaY=0,S&&S(V))},Y=V.onRelease=function(ve){if(!D(ve,1)){ai(K?a:Ke,is[1],be,!0);var fe=!isNaN(V.y-V.startY),ee=V.isDragging,ae=ee&&(Math.abs(V.x-V.startX)>3||Math.abs(V.y-V.startY)>3),Ie=ol(ve);!ae&&fe&&(V._vx.reset(),V._vy.reset(),h&&ce&&Vn.delayedCall(.08,function(){if(al()-Xe>300&&!ve.defaultPrevented){if(ve.target.click)ve.target.click();else if(Ke.createEvent){var oe=Ke.createEvent("MouseEvents");oe.initMouseEvent("click",!0,!0,bi,1,Ie.screenX,Ie.screenY,Ie.clientX,Ie.clientY,!1,!1,!1,!1,0,null),ve.target.dispatchEvent(oe)}}})),V.isDragging=V.isGesturing=V.isPressed=!1,d&&ee&&!K&&Ue.restart(!0),Ve&&X(),_&&ee&&_(V),y&&y(V,ae)}},re=function(fe){return fe.touches&&fe.touches.length>1&&(V.isGesturing=!0)&&G(fe,V.isDragging)},Se=function(){return(V.isGesturing=!1)||C(V)},F=function(fe){if(!D(fe)){var ee=ze(),ae=rt();me((ee-at)*Q,(ae-H)*Q,1),at=ee,H=ae,d&&Ue.restart(!0)}},ie=function(fe){if(!D(fe)){fe=ol(fe,h),J&&(j=!0);var ee=(fe.deltaMode===1?l:fe.deltaMode===2?bi.innerHeight:1)*p;me(fe.deltaX*ee,fe.deltaY*ee,0),d&&!K&&Ue.restart(!0)}},te=function(fe){if(!D(fe)){var ee=fe.clientX,ae=fe.clientY,Ie=ee-V.x,oe=ae-V.y;V.x=ee,V.y=ae,Le=!0,d&&Ue.restart(!0),(Ie||oe)&&le(Ie,oe)}},Ce=function(fe){V.event=fe,I(V)},ge=function(fe){V.event=fe,z(V)},Ae=function(fe){return D(fe)||ol(fe,h)&&N(V)};Ue=V._dc=Vn.delayedCall(f||.25,E).pause(),V.deltaX=V.deltaY=0,V._vx=ch(0,50,!0),V._vy=ch(0,50,!0),V.scrollX=ze,V.scrollY=rt,V.isDragging=V.isGesturing=V.isPressed=!1,cg(this),V.enable=function(ve){return V.isEnabled||(li(it?Ke:a,"scroll",Hd),o.indexOf("scroll")>=0&&li(it?Ke:a,"scroll",F,Oe,se),o.indexOf("wheel")>=0&&li(a,"wheel",ie,Oe,se),(o.indexOf("touch")>=0&&ag||o.indexOf("pointer")>=0)&&(li(a,is[0],Ee,Oe,se),li(Ke,is[2],Y),li(Ke,is[3],Y),ce&&li(a,"click",tt,!0,!0),N&&li(a,"click",Ae),G&&li(Ke,"gesturestart",re),C&&li(Ke,"gestureend",Se),I&&li(a,Jr+"enter",Ce),z&&li(a,Jr+"leave",ge),W&&li(a,Jr+"move",te)),V.isEnabled=!0,V.isDragging=V.isGesturing=V.isPressed=Le=Ve=!1,V._vx.reset(),V._vy.reset(),at=ze(),H=rt(),ve&&ve.type&&Ee(ve),de&&de(V)),V},V.disable=function(){V.isEnabled&&(zo.filter(function(ve){return ve!==V&&ll(ve.target)}).length||ai(it?Ke:a,"scroll",Hd),V.isPressed&&(V._vx.reset(),V._vy.reset(),ai(K?a:Ke,is[1],be,!0)),ai(it?Ke:a,"scroll",F,se),ai(a,"wheel",ie,se),ai(a,is[0],Ee,se),ai(Ke,is[2],Y),ai(Ke,is[3],Y),ai(a,"click",tt,!0),ai(a,"click",Ae),ai(Ke,"gesturestart",re),ai(Ke,"gestureend",Se),ai(a,Jr+"enter",Ce),ai(a,Jr+"leave",ge),ai(a,Jr+"move",te),V.isEnabled=V.isPressed=V.isDragging=!1,Pe&&Pe(V))},V.kill=V.revert=function(){V.disable();var ve=zo.indexOf(V);ve>=0&&zo.splice(ve,1),Ns===V&&(Ns=0)},zo.push(V),K&&ll(a)&&(Ns=V),V.enable(g)},lM(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();_n.version="3.15.1";_n.create=function(s){return new _n(s)};_n.register=dg;_n.getAll=function(){return zo.slice()};_n.getById=function(s){return zo.filter(function(e){return e.vars.id===s})[0]};hg()&&Vn.registerPlugin(_n)});var Je,Xo,Tt,zt,Fi,Bt,tp,wh,Sl,ml,hl,hh,Kn,Rh,Zd,ui,mg,gg,qo,Dg,Vd,Lg,hi,Jd,Ng,Fg,_r,$d,np,Yo,ip,xr,Kd,Gd,uh,Qn,Wd,Ki,ul,_g,xg,fM,vg,yg,vs,fl,Ug,Og,to,Bg,zg,dM,pM,ys,fh,Ni,jn,dl,$r,cl,Vo,Go,kg,Hg,sp,rp,Qr,jr,gl,_l,xl,vl,wn,Ji,Jo,op,In,$i,mM,Sg,Os,Eh,Vg,gM,ap,_M,dh,Un,Fn,ph,Mg,mh,Ah,yh,gh,Sh,bt,Qd,Ml,bg,Wo,Xd,pl,no,xM,Gg,io,Li,Wg,Xg,lp,qg,fi,eo,Tg,vM,Yg,wg,Kr,jd,Mh,yl,Bs,ep,bh,yM,qd,SM,Zo,_h,MM,Th,Eg,bM,Ag,Zg,xh,Rg,ht,Cg,Yd,vh,TM,Jg,wM,Pg,Ig,EM,cp=Jt(()=>{pg();uh=1,Qn=Date.now,Wd=Qn(),Ki=0,ul=0,_g=function(e,t,n){var i=Ni(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},xg=function(e,t){return t&&(!Ni(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},fM=function s(){return ul&&requestAnimationFrame(s)},vg=function(){return Rh=1},yg=function(){return Rh=0},vs=function(e){return e},fl=function(e){return Math.round(e*1e5)/1e5||0},Ug=function(){return typeof window<"u"},Og=function(){return Je||Ug()&&(Je=window.gsap)&&Je.registerPlugin&&Je},to=function(e){return!!~tp.indexOf(e)},Bg=function(e){return(e==="Height"?ip:Tt["inner"+e])||Fi["client"+e]||Bt["client"+e]},zg=function(e){return Us(e,"getBoundingClientRect")||(to(e)?function(){return Th.width=Tt.innerWidth,Th.height=ip,Th}:function(){return Os(e)})},dM=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=Us(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?Bg(r):e["client"+r])||0}},pM=function(e,t){return!t||~ss.indexOf(e)?zg(e):function(){return Th}},ys=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Us(e,n))?o()-zg(e)()[r]:to(e)?(Fi[n]||Bt[n])-Bg(i):e[n]-e["offset"+i])},fh=function(e,t){for(var n=0;n<qo.length;n+=3)(!t||~t.indexOf(qo[n+1]))&&e(qo[n],qo[n+1],qo[n+2])},Ni=function(e){return typeof e=="string"},jn=function(e){return typeof e=="function"},dl=function(e){return typeof e=="number"},$r=function(e){return typeof e=="object"},cl=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Vo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Go=Math.abs,kg="left",Hg="top",sp="right",rp="bottom",Qr="width",jr="height",gl="Right",_l="Left",xl="Top",vl="Bottom",wn="padding",Ji="margin",Jo="Width",op="Height",In="px",$i=function(e){return Tt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},mM=function(e){var t=$i(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Sg=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},Os=function(e,t){var n=t&&$i(e)[Zd]!=="matrix(1, 0, 0, 1, 0, 0)"&&Je.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},Eh=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Vg=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},gM=function(e){return function(t){return Je.utils.snap(Vg(e),t)}},ap=function(e){var t=Je.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},_M=function(e){return function(t,n){return ap(Vg(e))(t,n.direction)}},dh=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},Un=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},Fn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},ph=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Mg={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},mh={toggleActions:"play",anticipatePin:0},Ah={top:0,left:0,center:.5,bottom:1,right:1},yh=function(e,t){if(Ni(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Ah?Ah[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},gh=function(e,t,n,i,r,o,a,l){var c=r.startColor,h=r.endColor,d=r.fontSize,f=r.indent,u=r.fontWeight,p=zt.createElement("div"),g=to(n)||Us(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,_=g?Bt:n.tagName==="IFRAME"?n.contentDocument.body:n,v=e.indexOf("start")!==-1,S=v?c:h,y="border-color:"+S+";font-size:"+d+";color:"+S+";font-weight:"+u+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&g?"fixed;":"absolute;"),(m||l||!g)&&(y+=(i===Tn?sp:rp)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=v,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,_.children[0]?_.insertBefore(p,_.children[0]):_.appendChild(p),p._offset=p["offset"+i.op.d2],Sh(p,0,i,v),p},Sh=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+Jo]=1,r["border"+a+Jo]=0,r[n.p]=t+"px",Je.set(e,r)},bt=[],Qd={},bg=function(){return Qn()-Ki>34&&(Ml||(Ml=requestAnimationFrame(Bs)))},Wo=function(){(!hi||!hi.isPressed||hi.startX>Bt.clientWidth)&&(vt.cache++,hi?Ml||(Ml=requestAnimationFrame(Bs)):Bs(),Ki||io("scrollStart"),Ki=Qn())},Xd=function(){Fg=Tt.innerWidth,Ng=Tt.innerHeight},pl=function(e){vt.cache++,(e===!0||!Kn&&!Lg&&!zt.fullscreenElement&&!zt.webkitFullscreenElement&&(!Jd||Fg!==Tt.innerWidth||Math.abs(Tt.innerHeight-Ng)>Tt.innerHeight*.25))&&wh.restart(!0)},no={},xM=[],Gg=function s(){return Fn(ht,"scrollEnd",s)||Kr(!0)},io=function(e){return no[e]&&no[e].map(function(t){return t()})||xM},Li=[],Wg=function(e){for(var t=0;t<Li.length;t+=5)(!e||Li[t+4]&&Li[t+4].query===e)&&(Li[t].style.cssText=Li[t+1],Li[t].getBBox&&Li[t].setAttribute("transform",Li[t+2]||""),Li[t+3].uncache=1)},Xg=function(){vt.cache++,vt.forEach(function(e){return jn(e)&&(e.rec=e())})},lp=function(e,t){var n;for(ui=0;ui<bt.length;ui++)n=bt[ui],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));xr=!0,t&&Wg(t),t||io("revert")},qg=function(e,t){vt.cache++,(t||!fi)&&vt.forEach(function(n){return jn(n)&&n.cacheID++&&(n.rec=0)}),Ni(e)&&(np=e,Tt.history.scrollRestoration!==e&&(Tt.history.scrollRestoration=e))},eo=0,vM=function(){if(Tg!==eo){var e=Tg=eo;requestAnimationFrame(function(){return e===eo&&Kr(!0)})}},Yg=function(){Bt.appendChild(Yo),ip=!hi&&Yo.offsetHeight||Tt.innerHeight,Bt.removeChild(Yo)},wg=function(e){return Sl(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},Kr=function(e,t){if(Fi=zt.documentElement,Bt=zt.body,tp=[Tt,zt,Fi,Bt],Ki&&!e&&!xr){Un(ht,"scrollEnd",Gg);return}Yg(),fi=ht.isRefreshing=!0,xr||Xg();var n=io("refreshInit");Dg&&ht.sort(),t||lp(),vt.forEach(function(i){jn(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),bt.slice(0).forEach(function(i){return i.refresh()}),xr=!1,bt.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),Kd=1,wg(!0),bt.forEach(function(i){var r=ys(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),wg(!1),Kd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),vt.forEach(function(i){jn(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),qg(np,1),wh.pause(),eo++,fi=2,Bs(2),bt.forEach(function(i){return jn(i.vars.onRefresh)&&i.vars.onRefresh(i)}),fi=ht.isRefreshing=!1,io("refresh")},jd=0,Mh=1,Bs=function(e){if(e===2||!fi&&!xr){ht.isUpdating=!0,yl&&yl.update(0);var t=bt.length,n=Qn(),i=n-Wd>=50,r=t&&bt[0].scroll();if(Mh=jd>r?-1:1,fi||(jd=r),i&&(Ki&&!Rh&&n-Ki>200&&(Ki=0,io("scrollEnd")),hl=Wd,Wd=n),Mh<0){for(ui=t;ui-- >0;)bt[ui]&&bt[ui].update(0,i);Mh=1}else for(ui=0;ui<t;ui++)bt[ui]&&bt[ui].update(0,i);ht.isUpdating=!1}Ml=0},ep=[kg,Hg,rp,sp,Ji+vl,Ji+gl,Ji+xl,Ji+_l,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],bh=ep.concat([Qr,jr,"boxSizing","max"+Jo,"max"+op,"position",Ji,wn,wn+xl,wn+gl,wn+vl,wn+_l]),yM=function(e,t,n){Zo(n);var i=e._gsap;if(i.spacerIsNative)Zo(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},qd=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=ep.length,o=t.style,a=e.style,l;r--;)l=ep[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[rp]=a[sp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Qr]=Eh(e,$n)+In,o[jr]=Eh(e,Tn)+In,o[wn]=a[Ji]=a[Hg]=a[kg]="0",Zo(i),a[Qr]=a["max"+Jo]=n[Qr],a[jr]=a["max"+op]=n[jr],a[wn]=n[wn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},SM=/([A-Z])/g,Zo=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||Je.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(SM,"-$1").toLowerCase())}},_h=function(e){for(var t=bh.length,n=e.style,i=[],r=0;r<t;r++)i.push(bh[r],n[bh[r]]);return i.t=e,i},MM=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},Th={left:0,top:0},Eg=function(e,t,n,i,r,o,a,l,c,h,d,f,u,p){jn(e)&&(e=e(l)),Ni(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?yh("0"+e.substr(3),n):0));var g=u?u.time():0,m,_,v;if(u&&u.seek(0),isNaN(e)||(e=+e),dl(e))u&&(e=Je.utils.mapRange(u.scrollTrigger.start,u.scrollTrigger.end,0,f,e)),a&&Sh(a,n,i,!0);else{jn(t)&&(t=t(l));var S=(e||"0").split(" "),y,T,w,x;v=ci(t,l)||Bt,y=Os(v)||{},(!y||!y.left&&!y.top)&&$i(v).display==="none"&&(x=v.style.display,v.style.display="block",y=Os(v),x?v.style.display=x:v.style.removeProperty("display")),T=yh(S[0],y[i.d]),w=yh(S[1]||"0",n),e=y[i.p]-c[i.p]-h+T+r-w,a&&Sh(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var M=e+n,A=o._isStart;m="scroll"+i.d2,Sh(o,M,i,A&&M>20||!A&&(d?Math.max(Bt[m],Fi[m]):o.parentNode[m])<=M+1),d&&(c=Os(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+In))}return u&&v&&(m=Os(v),u.seek(f),_=Os(v),u._caScrollDist=m[i.p]-_[i.p],e=e/u._caScrollDist*f),u&&u.seek(g),u?e:Math.round(e)},bM=/(webkit|moz|length|cssText|inset)/i,Ag=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===Bt){e._stOrig=r.cssText,a=$i(e);for(o in a)!+o&&!bM.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;Je.core.getCache(e).uncache=1,t.appendChild(e)}},Zg=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},xh=function(e,t,n){var i={};i[t.p]="+="+n,Je.set(e,i)},Rg=function(e,t){var n=Fs(e,t),i="_scroll"+t.p2,r=function o(a,l,c,h,d){var f=o.tween,u=l.onComplete,p={};c=c||n();var g=Zg(n,c,function(){f.kill(),o.tween=0});return d=h&&d||0,h=h||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return g(c+h*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){vt.cache++,o.tween&&Bs()},l.onComplete=function(){o.tween=0,u&&u.call(f)},f=o.tween=Je.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},Un(e,"wheel",n.wheelHandler),ht.isTouch&&Un(e,"touchmove",n.wheelHandler),r},ht=(function(){function s(t,n){Xo||s.register(Je)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),$d(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!ul){this.update=this.refresh=this.kill=vs;return}n=Sg(Ni(n)||dl(n)||n.nodeType?{trigger:n}:n,mh);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,h=r.onRefresh,d=r.scrub,f=r.trigger,u=r.pin,p=r.pinSpacing,g=r.invalidateOnRefresh,m=r.anticipatePin,_=r.onScrubComplete,v=r.onSnapComplete,S=r.once,y=r.snap,T=r.pinReparent,w=r.pinSpacer,x=r.containerAnimation,M=r.fastScrollEnd,A=r.preventOverlaps,b=n.horizontal||n.containerAnimation&&n.horizontal!==!1?$n:Tn,P=!d&&d!==0,L=ci(n.scroller||Tt),O=Je.core.getCache(L),I=to(L),z=("pinType"in n?n.pinType:Us(L,"pinType")||I&&"fixed")==="fixed",W=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],k=P&&n.toggleActions.split(" "),K="markers"in n?n.markers:mh.markers,G=I?0:parseFloat($i(L)["border"+b.p2+Jo])||0,C=this,J=n.onRefreshInit&&function(){return n.onRefreshInit(C)},de=dM(L,I,b),Pe=pM(L,I),N=0,Q=0,se=0,ce=Fs(L,b),he,Re,et,Ue,Ve,Le,j,pe,xe,V,Te,Qe,Oe,ze,rt,at,H,mt,it,Ke,ye,Mt,Xe,tt,D,E,X,me,le,be,Ee,Y,re,Se,F,ie,te,Ce,ge;if(C._startClamp=C._endClamp=!1,C._dir=b,m*=45,C.scroller=L,C.scroll=x?x.time.bind(x):ce,Ue=ce(),xr&&ce.rec==null&&(ce.rec=Ue),C.vars=n,i=i||n.animation,"refreshPriority"in n&&(Dg=1,n.refreshPriority===-9999&&(yl=C)),O.tweenScroll=O.tweenScroll||{top:Rg(L,Tn),left:Rg(L,$n)},C.tweenTo=he=O.tweenScroll[b.p],C.scrubDuration=function(ae){re=dl(ae)&&ae,re?Y?Y.duration(ae):Y=Je.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:re,paused:!0,onComplete:function(){return _&&_(C)}}):(Y&&Y.progress(1).kill(),Y=0)},i&&(i.vars.lazy=!1,i._initted&&!C.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),C.animation=i.pause(),i.scrollTrigger=C,C.scrubDuration(d),be=0,l||(l=i.vars.id)),y&&((!$r(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Bt.style&&Je.set(I?[Bt,Fi]:L,{scrollBehavior:"auto"}),vt.forEach(function(ae){return jn(ae)&&ae.target===(I?zt.scrollingElement||Fi:L)&&(ae.smooth=!1)}),et=jn(y.snapTo)?y.snapTo:y.snapTo==="labels"?gM(i):y.snapTo==="labelsDirectional"?_M(i):y.directional!==!1?function(ae,Ie){return ap(y.snapTo)(ae,Qn()-Q<500?0:Ie.direction)}:Je.utils.snap(y.snapTo),Se=y.duration||{min:.1,max:2},Se=$r(Se)?ml(Se.min,Se.max):ml(Se,Se),F=Je.delayedCall(y.delay||re/2||.1,function(){var ae=ce(),Ie=Qn()-Q<500,oe=he.tween;if((Ie||Math.abs(C.getVelocity())<10)&&!oe&&!Rh&&N!==ae){var ke=(ae-Le)/ze,gt=i&&!P?i.totalProgress():ke,nt=Ie?0:(gt-Ee)/(Qn()-hl)*1e3||0,qt=Je.utils.clamp(-ke,1-ke,Go(nt/2)*nt/.185),tn=ke+(y.inertia===!1?0:qt),Rt,Ut,Me=y,lt=Me.onStart,Ct=Me.onInterrupt,ft=Me.onComplete;if(Rt=et(tn,C),dl(Rt)||(Rt=tn),Ut=Math.max(0,Math.round(Le+Rt*ze)),ae<=j&&ae>=Le&&Ut!==ae){if(oe&&!oe._initted&&oe.data<=Go(Ut-ae))return;y.inertia===!1&&(qt=Rt-ke),he(Ut,{duration:Se(Go(Math.max(Go(tn-gt),Go(Rt-gt))*.185/nt/.05||0)),ease:y.ease||"power3",data:Go(Ut-ae),onInterrupt:function(){return F.restart(!0)&&Ct&&Vo(C,Ct)},onComplete:function(){C.update(),N=ce(),i&&!P&&(Y?Y.resetTo("totalProgress",Rt,i._tTime/i._tDur):i.progress(Rt)),be=Ee=i&&!P?i.totalProgress():C.progress,v&&v(C),ft&&Vo(C,ft)}},ae,qt*ze,Ut-ae-qt*ze),lt&&Vo(C,lt,he.tween)}}else C.isActive&&N!==ae&&F.restart(!0)}).pause()),l&&(Qd[l]=C),f=C.trigger=ci(f||u!==!0&&u),ge=f&&f._gsap&&f._gsap.stRevert,ge&&(ge=ge(C)),u=u===!0?f:ci(u),Ni(a)&&(a={targets:f,className:a}),u&&(p===!1||p===Ji||(p=!p&&u.parentNode&&u.parentNode.style&&$i(u.parentNode).display==="flex"?!1:wn),C.pin=u,Re=Je.core.getCache(u),Re.spacer?rt=Re.pinState:(w&&(w=ci(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),Re.spacerIsNative=!!w,w&&(Re.spacerState=_h(w))),Re.spacer=mt=w||zt.createElement("div"),mt.classList.add("pin-spacer"),l&&mt.classList.add("pin-spacer-"+l),Re.pinState=rt=_h(u)),n.force3D!==!1&&Je.set(u,{force3D:!0}),C.spacer=mt=Re.spacer,le=$i(u),tt=le[p+b.os2],Ke=Je.getProperty(u),ye=Je.quickSetter(u,b.a,In),qd(u,mt,le),H=_h(u)),K){Qe=$r(K)?Sg(K,Mg):Mg,V=gh("scroller-start",l,L,b,Qe,0),Te=gh("scroller-end",l,L,b,Qe,0,V),it=V["offset"+b.op.d2];var Ae=ci(Us(L,"content")||L);pe=this.markerStart=gh("start",l,Ae,b,Qe,it,0,x),xe=this.markerEnd=gh("end",l,Ae,b,Qe,it,0,x),x&&(Ce=Je.quickSetter([pe,xe],b.a,In)),!z&&!(ss.length&&Us(L,"fixedMarkers")===!0)&&(mM(I?Bt:L),Je.set([V,Te],{force3D:!0}),E=Je.quickSetter(V,b.a,In),me=Je.quickSetter(Te,b.a,In))}if(x){var ve=x.vars.onUpdate,fe=x.vars.onUpdateParams;x.eventCallback("onUpdate",function(){C.update(0,0,1),ve&&ve.apply(x,fe||[])})}if(C.previous=function(){return bt[bt.indexOf(C)-1]},C.next=function(){return bt[bt.indexOf(C)+1]},C.revert=function(ae,Ie){if(!Ie)return C.kill(!0);var oe=ae!==!1||!C.enabled,ke=Kn;oe!==C.isReverted&&(oe&&(ie=Math.max(ce(),C.scroll.rec||0),se=C.progress,te=i&&i.progress()),pe&&[pe,xe,V,Te].forEach(function(gt){return gt.style.display=oe?"none":"block"}),oe&&(Kn=C,C.update(oe)),u&&(!T||!C.isActive)&&(oe?yM(u,mt,rt):qd(u,mt,$i(u),D)),oe||C.update(oe),Kn=ke,C.isReverted=oe)},C.refresh=function(ae,Ie,oe,ke){if(!((Kn||!C.enabled)&&!Ie)){if(u&&ae&&Ki){Un(s,"scrollEnd",Gg);return}!fi&&J&&J(C),Kn=C,he.tween&&!oe&&(he.tween.kill(),he.tween=0),Y&&Y.pause(),g&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(q){return q.vars.immediateRender&&q.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),C.isReverted||C.revert(!0,!0),C._subPinOffset=!1;var gt=de(),nt=Pe(),qt=x?x.duration():ys(L,b),tn=ze<=.01||!ze,Rt=0,Ut=ke||0,Me=$r(oe)?oe.end:n.end,lt=n.endTrigger||f,Ct=$r(oe)?oe.start:n.start||(n.start===0||!f?0:u?"0 0":"0 100%"),ft=C.pinnedContainer=n.pinnedContainer&&ci(n.pinnedContainer,C),Nn=f&&Math.max(0,bt.indexOf(C))||0,Kt=Nn,Qt,Ot,Rn,Rs,dn,Yt,Ai,ds,rr,ps,R,B,$;for(K&&$r(oe)&&(B=Je.getProperty(V,b.p),$=Je.getProperty(Te,b.p));Kt-- >0;)Yt=bt[Kt],Yt.end||Yt.refresh(0,1)||(Kn=C),Ai=Yt.pin,Ai&&(Ai===f||Ai===u||Ai===ft)&&!Yt.isReverted&&(ps||(ps=[]),ps.unshift(Yt),Yt.revert(!0,!0)),Yt!==bt[Kt]&&(Nn--,Kt--);for(jn(Ct)&&(Ct=Ct(C)),Ct=_g(Ct,"start",C),Le=Eg(Ct,f,gt,b,ce(),pe,V,C,nt,G,z,qt,x,C._startClamp&&"_startClamp")||(u?-.001:0),jn(Me)&&(Me=Me(C)),Ni(Me)&&!Me.indexOf("+=")&&(~Me.indexOf(" ")?Me=(Ni(Ct)?Ct.split(" ")[0]:"")+Me:(Rt=yh(Me.substr(2),gt),Me=Ni(Ct)?Ct:(x?Je.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,Le):Le)+Rt,lt=f)),Me=_g(Me,"end",C),j=Math.max(Le,Eg(Me||(lt?"100% 0":qt),lt,gt,b,ce()+Rt,xe,Te,C,nt,G,z,qt,x,C._endClamp&&"_endClamp"))||-.001,Rt=0,Kt=Nn;Kt--;)Yt=bt[Kt]||{},Ai=Yt.pin,Ai&&Yt.start-Yt._pinPush<=Le&&!x&&Yt.end>0&&(Qt=Yt.end-(C._startClamp?Math.max(0,Yt.start):Yt.start),(Ai===f&&Yt.start-Yt._pinPush<Le||Ai===ft)&&isNaN(Ct)&&(Rt+=Qt*(1-Yt.progress)),Ai===u&&(Ut+=Qt));if(Le+=Rt,j+=Rt,C._startClamp&&(C._startClamp+=Rt),C._endClamp&&!fi&&(C._endClamp=j||-.001,j=Math.min(j,ys(L,b))),ze=j-Le||(Le-=.01)&&.001,tn&&(se=Je.utils.clamp(0,1,Je.utils.normalize(Le,j,ie))),C._pinPush=Ut,pe&&Rt&&(Qt={},Qt[b.a]="+="+Rt,ft&&(Qt[b.p]="-="+ce()),Je.set([pe,xe],Qt)),u&&!(Kd&&C.end>=ys(L,b)))Qt=$i(u),Rs=b===Tn,Rn=ce(),Mt=parseFloat(Ke(b.a))+Ut,!qt&&j>1&&(R=(I?zt.scrollingElement||Fi:L).style,R={style:R,value:R["overflow"+b.a.toUpperCase()]},I&&$i(Bt)["overflow"+b.a.toUpperCase()]!=="scroll"&&(R.style["overflow"+b.a.toUpperCase()]="scroll")),qd(u,mt,Qt),H=_h(u),Ot=Os(u,!0),ds=z&&Fs(L,Rs?$n:Tn)(),p?(D=[p+b.os2,ze+Ut+In],D.t=mt,Kt=p===wn?Eh(u,b)+ze+Ut:0,Kt&&(D.push(b.d,Kt+In),mt.style.flexBasis!=="auto"&&(mt.style.flexBasis=Kt+In)),Zo(D),ft&&bt.forEach(function(q){q.pin===ft&&q.vars.pinSpacing!==!1&&(q._subPinOffset=!0)}),z&&ce(ie)):(Kt=Eh(u,b),Kt&&mt.style.flexBasis!=="auto"&&(mt.style.flexBasis=Kt+In)),z&&(dn={top:Ot.top+(Rs?Rn-Le:ds)+In,left:Ot.left+(Rs?ds:Rn-Le)+In,boxSizing:"border-box",position:"fixed"},dn[Qr]=dn["max"+Jo]=Math.ceil(Ot.width)+In,dn[jr]=dn["max"+op]=Math.ceil(Ot.height)+In,dn[Ji]=dn[Ji+xl]=dn[Ji+gl]=dn[Ji+vl]=dn[Ji+_l]="0",dn[wn]=Qt[wn],dn[wn+xl]=Qt[wn+xl],dn[wn+gl]=Qt[wn+gl],dn[wn+vl]=Qt[wn+vl],dn[wn+_l]=Qt[wn+_l],at=MM(rt,dn,T),fi&&ce(0)),i?(rr=i._initted,Vd(1),i.render(i.duration(),!0,!0),Xe=Ke(b.a)-Mt+ze+Ut,X=Math.abs(ze-Xe)>1,z&&X&&at.splice(at.length-2,2),i.render(0,!0,!0),rr||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),Vd(0)):Xe=ze,R&&(R.value?R.style["overflow"+b.a.toUpperCase()]=R.value:R.style.removeProperty("overflow-"+b.a));else if(f&&ce()&&!x)for(Ot=f.parentNode;Ot&&Ot!==Bt;)Ot._pinOffset&&(Le-=Ot._pinOffset,j-=Ot._pinOffset),Ot=Ot.parentNode;ps&&ps.forEach(function(q){return q.revert(!1,!0)}),C.start=Le,C.end=j,Ue=Ve=fi?ie:ce(),!x&&!fi&&!xr&&(Ue<ie&&ce(ie),C.scroll.rec=0),C.revert(!1,!0),Q=Qn(),F&&(N=-1,F.restart(!0)),Kn=0,i&&P&&(i._initted||te)&&i.progress()!==te&&i.progress(te||0,!0).render(i.time(),!0,!0),(tn||se!==C.progress||x||g||i&&!i._initted)&&(i&&!P&&(i._initted||se||i.vars.immediateRender!==!1)&&i.totalProgress(x&&Le<-.001&&!se?Je.utils.normalize(Le,j,0):se,!0),C.progress=tn||(Ue-Le)/ze===se?0:se),u&&p&&(mt._pinOffset=Math.round(C.progress*Xe)),Y&&Y.invalidate(),isNaN(B)||(B-=Je.getProperty(V,b.p),$-=Je.getProperty(Te,b.p),xh(V,b,B),xh(pe,b,B-(ke||0)),xh(Te,b,$),xh(xe,b,$-(ke||0))),tn&&!fi&&C.update(),h&&!fi&&!Oe&&(Oe=!0,h(C),Oe=!1)}},C.getVelocity=function(){return(ce()-Ve)/(Qn()-hl)*1e3||0},C.endAnimation=function(){cl(C.callbackAnimation),i&&(Y?Y.progress(1):i.paused()?P||cl(i,C.direction<0,1):cl(i,i.reversed()))},C.labelToScroll=function(ae){return i&&i.labels&&(Le||C.refresh()||Le)+i.labels[ae]/i.duration()*ze||0},C.getTrailing=function(ae){var Ie=bt.indexOf(C),oe=C.direction>0?bt.slice(0,Ie).reverse():bt.slice(Ie+1);return(Ni(ae)?oe.filter(function(ke){return ke.vars.preventOverlaps===ae}):oe).filter(function(ke){return C.direction>0?ke.end<=Le:ke.start>=j})},C.update=function(ae,Ie,oe){if(!(x&&!oe&&!ae)){var ke=fi===!0?ie:C.scroll(),gt=ae?0:(ke-Le)/ze,nt=gt<0?0:gt>1?1:gt||0,qt=C.progress,tn,Rt,Ut,Me,lt,Ct,ft,Nn;if(Ie&&(Ve=Ue,Ue=x?ce():ke,y&&(Ee=be,be=i&&!P?i.totalProgress():nt)),m&&u&&!Kn&&!uh&&Ki&&(!nt&&Le<ke+(ke-Ve)/(Qn()-hl)*m?nt=1e-4:nt===1&&j>ke+(ke-Ve)/(Qn()-hl)*m&&(nt=.9999)),nt!==qt&&C.enabled){if(tn=C.isActive=!!nt&&nt<1,Rt=!!qt&&qt<1,Ct=tn!==Rt,lt=Ct||!!nt!=!!qt,C.direction=nt>qt?1:-1,C.progress=nt,lt&&!Kn&&(Ut=nt&&!qt?0:nt===1?1:qt===1?2:3,P&&(Me=!Ct&&k[Ut+1]!=="none"&&k[Ut+1]||k[Ut],Nn=i&&(Me==="complete"||Me==="reset"||Me in i))),A&&(Ct||Nn)&&(Nn||d||!i)&&(jn(A)?A(C):C.getTrailing(A).forEach(function(Rn){return Rn.endAnimation()})),P||(Y&&!Kn&&!uh?(Y._dp._time-Y._start!==Y._time&&Y.render(Y._dp._time-Y._start),Y.resetTo?Y.resetTo("totalProgress",nt,i._tTime/i._tDur):(Y.vars.totalProgress=nt,Y.invalidate().restart())):i&&i.totalProgress(nt,!!(Kn&&(Q||ae)))),u){if(ae&&p&&(mt.style[p+b.os2]=tt),!z)ye(fl(Mt+Xe*nt));else if(lt){if(ft=!ae&&nt>qt&&j+1>ke&&ke+1>=ys(L,b),T)if(!ae&&(tn||ft)){var Kt=Os(u,!0),Qt=ke-Le;Ag(u,Bt,Kt.top+(b===Tn?Qt:0)+In,Kt.left+(b===Tn?0:Qt)+In)}else Ag(u,mt);Zo(tn||ft?at:H),X&&nt<1&&tn||ye(Mt+(nt===1&&!ft?Xe:0))}}y&&!he.tween&&!Kn&&!uh&&F.restart(!0),a&&(Ct||S&&nt&&(nt<1||!Gd))&&Sl(a.targets).forEach(function(Rn){return Rn.classList[tn||S?"add":"remove"](a.className)}),o&&!P&&!ae&&o(C),lt&&!Kn?(P&&(Nn&&(Me==="complete"?i.pause().totalProgress(1):Me==="reset"?i.restart(!0).pause():Me==="restart"?i.restart(!0):i[Me]()),o&&o(C)),(Ct||!Gd)&&(c&&Ct&&Vo(C,c),W[Ut]&&Vo(C,W[Ut]),S&&(nt===1?C.kill(!1,1):W[Ut]=0),Ct||(Ut=nt===1?1:3,W[Ut]&&Vo(C,W[Ut]))),M&&!tn&&Math.abs(C.getVelocity())>(dl(M)?M:2500)&&(cl(C.callbackAnimation),Y?Y.progress(1):cl(i,Me==="reverse"?1:!nt,1))):P&&o&&!Kn&&o(C)}if(me){var Ot=x?ke/x.duration()*(x._caScrollDist||0):ke;E(Ot+(V._isFlipped?1:0)),me(Ot)}Ce&&Ce(-ke/x.duration()*(x._caScrollDist||0))}},C.enable=function(ae,Ie){C.enabled||(C.enabled=!0,Un(L,"resize",pl),I||Un(L,"scroll",Wo),J&&Un(s,"refreshInit",J),ae!==!1&&(C.progress=se=0,Ue=Ve=N=ce()),Ie!==!1&&C.refresh())},C.getTween=function(ae){return ae&&he?he.tween:Y},C.setPositions=function(ae,Ie,oe,ke){if(x){var gt=x.scrollTrigger,nt=x.duration(),qt=gt.end-gt.start;ae=gt.start+qt*ae/nt,Ie=gt.start+qt*Ie/nt}C.refresh(!1,!1,{start:xg(ae,oe&&!!C._startClamp),end:xg(Ie,oe&&!!C._endClamp)},ke),C.update()},C.adjustPinSpacing=function(ae){if(D&&ae){var Ie=D.indexOf(b.d)+1;D[Ie]=parseFloat(D[Ie])+ae+In,D[1]=parseFloat(D[1])+ae+In,Zo(D)}},C.disable=function(ae,Ie){if(ae!==!1&&C.revert(!0,!0),C.enabled&&(C.enabled=C.isActive=!1,Ie||Y&&Y.pause(),ie=0,Re&&(Re.uncache=1),J&&Fn(s,"refreshInit",J),F&&(F.pause(),he.tween&&he.tween.kill()&&(he.tween=0)),!I)){for(var oe=bt.length;oe--;)if(bt[oe].scroller===L&&bt[oe]!==C)return;Fn(L,"resize",pl),I||Fn(L,"scroll",Wo)}},C.kill=function(ae,Ie){C.disable(ae,Ie),Y&&!Ie&&Y.kill(),l&&delete Qd[l];var oe=bt.indexOf(C);oe>=0&&bt.splice(oe,1),oe===ui&&Mh>0&&ui--,oe=0,bt.forEach(function(ke){return ke.scroller===C.scroller&&(oe=1)}),oe||fi||xr||(C.scroll.rec=0),i&&(i.scrollTrigger=null,ae&&i.revert({kill:!1}),Ie||i.kill()),pe&&[pe,xe,V,Te].forEach(function(ke){return ke.parentNode&&ke.parentNode.removeChild(ke)}),yl===C&&(yl=0),u&&(Re&&(Re.uncache=1),oe=0,bt.forEach(function(ke){return ke.pin===u&&oe++}),oe||(Re.spacer=0)),n.onKill&&n.onKill(C)},bt.push(C),C.enable(!1,!1),ge&&ge(C),i&&i.add&&!ze){var ee=C.update;C.update=function(){C.update=ee,vt.cache++,Le||j||C.refresh()},Je.delayedCall(.01,C.update),ze=.01,Le=j=0}else C.refresh();u&&vM()},s.register=function(n){return Xo||(Je=n||Og(),Ug()&&window.document&&s.enable(),Xo=ul),Xo},s.defaults=function(n){if(n)for(var i in n)mh[i]=n[i];return mh},s.disable=function(n,i){ul=0,bt.forEach(function(o){return o[i?"kill":"disable"](n)}),Fn(Tt,"wheel",Wo),Fn(zt,"scroll",Wo),clearInterval(hh),Fn(zt,"touchcancel",vs),Fn(Bt,"touchstart",vs),dh(Fn,zt,"pointerdown,touchstart,mousedown",vg),dh(Fn,zt,"pointerup,touchend,mouseup",yg),wh.kill(),fh(Fn);for(var r=0;r<vt.length;r+=3)ph(Fn,vt[r],vt[r+1]),ph(Fn,vt[r],vt[r+2])},s.enable=function(){if(Tt=window,zt=document,Fi=zt.documentElement,Bt=zt.body,Je){if(Sl=Je.utils.toArray,ml=Je.utils.clamp,$d=Je.core.context||vs,Vd=Je.core.suppressOverwrites||vs,np=Tt.history.scrollRestoration||"auto",jd=Tt.pageYOffset||0,Je.core.globals("ScrollTrigger",s),Bt){ul=1,Yo=document.createElement("div"),Yo.style.height="100vh",Yo.style.position="absolute",Yg(),fM(),_n.register(Je),s.isTouch=_n.isTouch,_r=_n.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Jd=_n.isTouch===1,Un(Tt,"wheel",Wo),tp=[Tt,zt,Fi,Bt],Je.matchMedia?(s.matchMedia=function(h){var d=Je.matchMedia(),f;for(f in h)d.add(f,h[f]);return d},Je.addEventListener("matchMediaInit",function(){Xg(),lp()}),Je.addEventListener("matchMediaRevert",function(){return Wg()}),Je.addEventListener("matchMedia",function(){Kr(0,1),io("matchMedia")}),Je.matchMedia().add("(orientation: portrait)",function(){return Xd(),Xd})):console.warn("Requires GSAP 3.11.0 or later"),Xd(),Un(zt,"scroll",Wo);var n=Bt.hasAttribute("style"),i=Bt.style,r=i.borderTopStyle,o=Je.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=Os(Bt),Tn.m=Math.round(a.top+Tn.sc())||0,$n.m=Math.round(a.left+$n.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(Bt.setAttribute("style",""),Bt.removeAttribute("style")),hh=setInterval(bg,250),Je.delayedCall(.5,function(){return uh=0}),Un(zt,"touchcancel",vs),Un(Bt,"touchstart",vs),dh(Un,zt,"pointerdown,touchstart,mousedown",vg),dh(Un,zt,"pointerup,touchend,mouseup",yg),Zd=Je.utils.checkPrefix("transform"),bh.push(Zd),Xo=Qn(),wh=Je.delayedCall(.2,Kr).pause(),qo=[zt,"visibilitychange",function(){var h=Tt.innerWidth,d=Tt.innerHeight;zt.hidden?(mg=h,gg=d):(mg!==h||gg!==d)&&pl()},zt,"DOMContentLoaded",Kr,Tt,"load",Kr,Tt,"resize",pl],fh(Un),bt.forEach(function(h){return h.enable(0,1)}),l=0;l<vt.length;l+=3)ph(Fn,vt[l],vt[l+1]),ph(Fn,vt[l],vt[l+2])}else if(zt){var c=function h(){s.enable(),zt.removeEventListener("DOMContentLoaded",h)};zt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(Gd=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(hh)||(hh=i)&&setInterval(bg,i),"ignoreMobileResize"in n&&(Jd=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(fh(Fn)||fh(Un,n.autoRefreshEvents||"none"),Lg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=ci(n),o=vt.indexOf(r),a=to(r);~o&&vt.splice(o,a?6:2),i&&(a?ss.unshift(Tt,i,Bt,i,Fi,i):ss.unshift(r,i))},s.clearMatchMedia=function(n){bt.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(Ni(n)?ci(n):n).getBoundingClientRect(),a=o[r?Qr:jr]*i||0;return r?o.right-a>0&&o.left+a<Tt.innerWidth:o.bottom-a>0&&o.top+a<Tt.innerHeight},s.positionInViewport=function(n,i,r){Ni(n)&&(n=ci(n));var o=n.getBoundingClientRect(),a=o[r?Qr:jr],l=i==null?a/2:i in Ah?Ah[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/Tt.innerWidth:(o.top+l)/Tt.innerHeight},s.killAll=function(n){if(bt.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=no.killAll||[];no={},i.forEach(function(r){return r()})}},s})();ht.version="3.15.1";ht.saveStyles=function(s){return s?Sl(s).forEach(function(e){if(e&&e.style){var t=Li.indexOf(e);t>=0&&Li.splice(t,5),Li.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),Je.core.getCache(e),$d())}}):Li};ht.revert=function(s,e){return lp(!s,e)};ht.create=function(s,e){return new ht(s,e)};ht.refresh=function(s){return s?pl(!0):(Xo||ht.register())&&Kr(!0)};ht.update=function(s){return++vt.cache&&Bs(s===!0?2:0)};ht.clearScrollMemory=qg;ht.maxScroll=function(s,e){return ys(s,e?$n:Tn)};ht.getScrollFunc=function(s,e){return Fs(ci(s),e?$n:Tn)};ht.getById=function(s){return Qd[s]};ht.getAll=function(){return bt.filter(function(s){return s.vars.id!=="ScrollSmoother"})};ht.isScrolling=function(){return!!Ki};ht.snapDirectional=ap;ht.addEventListener=function(s,e){var t=no[s]||(no[s]=[]);~t.indexOf(e)||t.push(e)};ht.removeEventListener=function(s,e){var t=no[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};ht.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,h){var d=[],f=[],u=Je.delayedCall(i,function(){h(d,f),d=[],f=[]}).pause();return function(p){d.length||u.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&u.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&jn(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return jn(r)&&(r=r(),Un(ht,"refresh",function(){return r=e.batchMax()})),Sl(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(ht.create(c))}),t};Cg=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Yd=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(_n.isTouch?" pinch-zoom":""):"none",e===Fi&&s(Bt,t)},vh={auto:1,scroll:1},TM=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||Je.core.getCache(r),a=Qn(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==Bt&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(vh[(l=$i(r)).overflowY]||vh[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!to(r)&&(vh[(l=$i(r)).overflowY]||vh[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},Jg=function(e,t,n,i){return _n.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&TM,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Un(zt,_n.eventTypes[0],Ig,!1,!0)},onDisable:function(){return Fn(zt,_n.eventTypes[0],Ig,!0)}})},wM=/(input|label|select|textarea)/i,Ig=function(e){var t=wM.test(e.target.tagName);(t||Pg)&&(e._gsapAllow=!0,Pg=t)},EM=function(e){$r(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=ci(e.target)||Fi,h=Je.core.globals().ScrollSmoother,d=h&&h.get(),f=_r&&(e.content&&ci(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),u=Fs(c,Tn),p=Fs(c,$n),g=1,m=(_n.isTouch&&Tt.visualViewport?Tt.visualViewport.scale*Tt.visualViewport.width:Tt.outerWidth)/Tt.innerWidth,_=0,v=jn(i)?function(){return i(a)}:function(){return i||2.8},S,y,T=Jg(c,e.type,!0,r),w=function(){return y=!1},x=vs,M=vs,A=function(){l=ys(c,Tn),M=ml(_r?1:0,l),n&&(x=ml(0,ys(c,$n))),S=eo},b=function(){f._gsap.y=fl(parseFloat(f._gsap.y)+u.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",u.offset=u.cacheID=0},P=function(){if(y){requestAnimationFrame(w);var K=fl(a.deltaY/2),G=M(u.v-K);if(f&&G!==u.v+u.offset){u.offset=G-u.v;var C=fl((parseFloat(f&&f._gsap.y)||0)-u.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+C+", 0, 1)",f._gsap.y=C+"px",u.cacheID=vt.cache,Bs()}return!0}u.offset&&b(),y=!0},L,O,I,z,W=function(){A(),L.isActive()&&L.vars.scrollY>l&&(u()>l?L.progress(1)&&u(l):L.resetTo("scrollY",l))};return f&&Je.set(f,{y:"+=0"}),e.ignoreCheck=function(k){return _r&&k.type==="touchmove"&&P(k)||g>1.05&&k.type!=="touchstart"||a.isGesturing||k.touches&&k.touches.length>1},e.onPress=function(){y=!1;var k=g;g=fl((Tt.visualViewport&&Tt.visualViewport.scale||1)/m),L.pause(),k!==g&&Yd(c,g>1.01?!0:n?!1:"x"),O=p(),I=u(),A(),S=eo},e.onRelease=e.onGestureStart=function(k,K){if(u.offset&&b(),!K)z.restart(!0);else{vt.cache++;var G=v(),C,J;n&&(C=p(),J=C+G*.05*-k.velocityX/.227,G*=Cg(p,C,J,ys(c,$n)),L.vars.scrollX=x(J)),C=u(),J=C+G*.05*-k.velocityY/.227,G*=Cg(u,C,J,ys(c,Tn)),L.vars.scrollY=M(J),L.invalidate().duration(G).play(.01),(_r&&L.vars.scrollY>=l||C>=l-1)&&Je.to({},{onUpdate:W,duration:G})}o&&o(k)},e.onWheel=function(){L._ts&&L.pause(),Qn()-_>1e3&&(S=0,_=Qn())},e.onChange=function(k,K,G,C,J){if(eo!==S&&A(),K&&n&&p(x(C[2]===K?O+(k.startX-k.x):p()+K-C[1])),G){u.offset&&b();var de=J[2]===G,Pe=de?I+k.startY-k.y:u()+G-J[1],N=M(Pe);de&&Pe!==N&&(I+=N-Pe),u(N)}(G||K)&&Bs()},e.onEnable=function(){Yd(c,n?!1:"x"),ht.addEventListener("refresh",W),Un(Tt,"resize",W),u.smooth&&(u.target.style.scrollBehavior="auto",u.smooth=p.smooth=!1),T.enable()},e.onDisable=function(){Yd(c,!0),Fn(Tt,"resize",W),ht.removeEventListener("refresh",W),T.kill()},e.lockAxis=e.lockAxis!==!1,a=new _n(e),a.iOS=_r,_r&&!u()&&u(1),_r&&Je.ticker.add(vs),z=a._dc,L=Je.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:Zg(u,u(),function(){return L.pause()})},onUpdate:Bs,onComplete:z.vars.onComplete}),a};ht.sort=function(s){if(jn(s))return bt.sort(s);var e=Tt.pageYOffset||0;return ht.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Tt.innerHeight}),bt.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};ht.observe=function(s){return new _n(s)};ht.normalizeScroll=function(s){if(typeof s>"u")return hi;if(s===!0&&hi)return hi.enable();if(s===!1){hi&&hi.kill(),hi=s;return}var e=s instanceof _n?s:EM(s);return hi&&hi.target===e.target&&hi.kill(),to(e.target)&&(hi=e),e};ht.core={_getVelocityProp:ch,_inputObserver:Jg,_scrollers:vt,_proxies:ss,bridge:{ss:function(){Ki||io("scrollStart"),Ki=Qn()},ref:function(){return Kn}}};Og()&&Je.registerPlugin(ht)});function jg(s,e,t){return Math.max(s,Math.min(e,t))}function AM(s,e,t){return(1-t)*s+t*e}function RM(s,e,t,n){return AM(s,e,1-Math.exp(-t*n))}function CM(s,e){return(s%e+e)%e}function DM(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}function Kg(s,e){return s===1?NM:s===2?e:1}var $g,PM,IM,LM,e_,NM,vr,FM,Qg,bl,t_,i_=Jt(()=>{$g="1.3.30";PM=.05,IM=class{constructor(){We(this,"isRunning",!1);We(this,"value",0);We(this,"from",0);We(this,"to",0);We(this,"currentTime",0);We(this,"lerp");We(this,"duration");We(this,"easing");We(this,"onUpdate")}advance(s){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let t=jg(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=RM(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<PM&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};LM=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){We(this,"wrapper");We(this,"content");We(this,"width",0);We(this,"height",0);We(this,"scrollHeight",0);We(this,"scrollWidth",0);We(this,"debouncedResize");We(this,"wrapperResizeObserver");We(this,"contentResizeObserver");We(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});We(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});We(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=DM(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},e_=class{constructor(){We(this,"events",{})}emit(s,...e){let t=this.events[s]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{this.events[s]=this.events[s]?.filter(t=>e!==t)}}off(s,e){this.events[s]=this.events[s]?.filter(t=>e!==t)}destroy(){this.events={}}},NM=100/6,vr={passive:!1};FM=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){We(this,"element");We(this,"options");We(this,"touchStart",{x:0,y:0});We(this,"lastDelta",{x:0,y:0});We(this,"window",{width:0,height:0});We(this,"emitter",new e_);We(this,"onTouchStart",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});We(this,"onTouchMove",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});We(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});We(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:n}=s,i=Kg(n,this.window.width),r=Kg(n,this.window.height);e*=i,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});We(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,vr),this.element.addEventListener("touchstart",this.onTouchStart,vr),this.element.addEventListener("touchmove",this.onTouchMove,vr),this.element.addEventListener("touchend",this.onTouchEnd,vr)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,vr),this.element.removeEventListener("touchstart",this.onTouchStart,vr),this.element.removeEventListener("touchmove",this.onTouchMove,vr),this.element.removeEventListener("touchend",this.onTouchEnd,vr)}},Qg=s=>Math.min(1,1.001-2**(-10*s)),bl=new WeakMap,t_=class n_{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:h=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:u=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:g=1,autoResize:m=!0,prevent:_,virtualScroll:v,overscroll:S=!0,autoRaf:y=!1,anchors:T=!1,autoToggle:w=!1,allowNestedScroll:x=!1,__experimental__naiveDimensions:M=!1,naiveDimensions:A=M,stopInertiaOnNavigate:b=!1,respectReducedMotion:P=!0}={}){We(this,"_isScrolling",!1);We(this,"_isStopped",!1);We(this,"_isLocked",!1);We(this,"_isManuallyLocked",!1);We(this,"_preventNextNativeScrollEvent",!1);We(this,"_resetVelocityTimeout",null);We(this,"_rafId",null);We(this,"_isDraggingSelection",!1);We(this,"nestedInstances",new Set);We(this,"_nestedSweepFrame",0);We(this,"_adopter",null);We(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));We(this,"isTouching");We(this,"isIos");We(this,"time",0);We(this,"userData",{});We(this,"lastVelocity",0);We(this,"velocity",0);We(this,"direction",0);We(this,"options");We(this,"targetScroll");We(this,"animatedScroll");We(this,"animate",new IM);We(this,"emitter",new e_);We(this,"dimensions");We(this,"virtualScroll");We(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});We(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});We(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});We(this,"onClick",e=>{let t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});We(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});We(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let a=t===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let h=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let d=i.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,u=y=>typeof f=="function"&&f?.(y)||y.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||r&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel"),p=d.find(y=>y instanceof HTMLElement&&(u(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:t,deltaY:n})));if(p){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(y=>y instanceof HTMLElement&&u(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(l)return;let g=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!g&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!m){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let _=n;this.options.gestureOrientation==="both"?_=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(_=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?_:n)>0||this.animatedScroll===this.limit&&(this._adopter?_:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let v=r&&this.options.syncTouch,S=r&&i.type==="touchend";S&&(_=Math.sign(_)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+_,{programmatic:!1,...v?{lerp:S?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});We(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});We(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=$g,window.lenis||(window.lenis={}),window.lenis.version=$g,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Qg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:h,infinite:d,gestureOrientation:u,orientation:f,touchMultiplier:p,wheelMultiplier:g,autoResize:m,prevent:_,virtualScroll:v,overscroll:S,autoRaf:y,anchors:T,autoToggle:w,allowNestedScroll:x,naiveDimensions:A,stopInertiaOnNavigate:b,respectReducedMotion:P},this.dimensions=new LM(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new FM(n,{touchMultiplier:p,wheelMultiplier:g}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),bl.set(this.rootElement,this)}static get(e){return bl.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),bl.get(this.rootElement)===this&&bl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let u=e,p=t;if(typeof u=="string"&&["top","left","start","#"].includes(u))u=0;else if(typeof u=="string"&&["bottom","right","end"].includes(u))u=this.limit;else{let g=null;if(typeof u=="string"?(g=u.startsWith("#")?document.getElementById(u.slice(1)):document.querySelector(u),g||(u==="#top"?u=0:console.warn("Lenis: Target not found",u))):u instanceof Element&&(g=u),g){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?T.left:T.top}let m=g.getBoundingClientRect(),_=getComputedStyle(g),v=this.isHorizontal?Number.parseFloat(_.scrollMarginLeft):Number.parseFloat(_.scrollMarginTop),S=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(S.scrollPaddingLeft):Number.parseFloat(S.scrollPaddingTop);u=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(v)?0:v)-(Number.isNaN(y)?0:y)}}if(typeof u=="number"){if(u+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let g=u-this.animatedScroll;g>this.limit/2?u-=this.limit:g<-this.limit/2&&(u+=this.limit)}}else u=jg(0,u,this.limit);if(u===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=u,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=u),typeof a=="number"&&typeof l!="function"?l=Qg:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,u,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(g,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=g-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=g,this.setScroll(this.scroll),r&&(this.targetScroll=g),m||this.emit(),m&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(bl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new n_({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let i=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,h,d,f,u,p,g;if(i-(r.time??0)>2e3){r.time=Date.now();let x=window.getComputedStyle(e);if(r.computedStyle=x,o=["auto","overlay","scroll"].includes(x.overflowX),a=["auto","overlay","scroll"].includes(x.overflowY),h=["auto"].includes(x.overscrollBehaviorX),d=["auto"].includes(x.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,u=e.scrollHeight,p=e.clientWidth,g=e.clientHeight,l=f>p,c=u>g,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=u,r.clientWidth=p,r.clientHeight=g,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,u=r.scrollHeight,p=r.clientWidth,g=r.clientHeight,h=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",_,v,S,y,T,w;if(m==="horizontal")_=Math.round(e.scrollLeft),v=f-p,S=t,y=o,T=l,w=h;else if(m==="vertical")_=Math.round(e.scrollTop),v=u-g,S=n,y=a,T=c,w=d;else return!1;return!w&&(_>=v||_<=0)?!0:(S>0?_<v:_>0)&&y&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?CM(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});function UM(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function OM(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Fl(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function xx(){let s=Fl("canvas");return s.style.display="block",s}function fm(...s){let e="THREE."+s.shift();da?da("log",e,...s):console.log(e,...s)}function vx(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function st(...s){s=vx(s);let e="THREE."+s.shift();if(da)da("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function ot(...s){s=vx(s);let e="THREE."+s.shift();if(da)da("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function co(...s){let e=s.join(" ");e in s_||(s_[e]=!0,st(...s))}function yx(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ca(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ei[s&255]+ei[s>>8&255]+ei[s>>16&255]+ei[s>>24&255]+"-"+ei[e&255]+ei[e>>8&255]+"-"+ei[e>>16&15|64]+ei[e>>24&255]+"-"+ei[t&63|128]+ei[t>>8&255]+"-"+ei[t>>16&255]+ei[t>>24&255]+ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]).toLowerCase()}function wt(s,e,t){return Math.max(e,Math.min(t,s))}function BM(s,e){return(s%e+e)%e}function up(s,e,t){return(1-t)*s+t*e}function Mx(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dm(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function zM(s,e){if(e.constructor===Float32Array)return s;let t=dm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function kM(s,e){if(e.constructor===Float32Array)return s;let t=dm(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function HM(){let s={enabled:!0,workingColorSpace:ho,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ft&&(i.r=Ws(i.r),i.g=Ws(i.g),i.b=Ws(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ft&&(i.r=ha(i.r),i.g=ha(i.g),i.b=ha(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===hs?Nl:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[ho]:{primaries:e,whitePoint:n,transfer:Nl,toXYZ:o_,fromXYZ:a_,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:di},outputColorSpaceConfig:{drawingBufferColorSpace:di}},[di]:{primaries:e,whitePoint:n,transfer:Ft,toXYZ:o_,fromXYZ:a_,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:di}}}),s}function Ws(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ha(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function pp(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?du.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(st("Texture: Unable to serialize Texture."),{})}function _p(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function wp(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ro.fromArray(s,r);let a=i.x*Math.abs(ro.x)+i.y*Math.abs(ro.y)+i.z*Math.abs(ro.z),l=e.dot(ro),c=t.dot(ro),h=n.dot(ro);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function i1(s,e,t,n,i,r,o,a){let l;if(e.side===Xn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Dr,a),l===null)return null;Gh.copy(a),Gh.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Gh);return c<t.near||c>t.far?null:{distance:c,point:Gh.clone(),object:s}}function Wh(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,zh),s.getVertexPosition(l,kh),s.getVertexPosition(c,Hh);let h=i1(s,e,t,n,zh,kh,Hh,x_);if(h){let d=new U;wr.getBarycoord(x_,zh,kh,Hh,d),i&&(h.uv=wr.getInterpolatedAttribute(i,a,l,c,d,new ue)),r&&(h.uv1=wr.getInterpolatedAttribute(r,a,l,c,d,new ue)),o&&(h.normal=wr.getInterpolatedAttribute(o,a,l,c,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new U,materialIndex:0};wr.getNormal(zh,kh,Hh,f.normal),h.face=f,h.barycoord=d}return h}function b_(s,e,t,n,i,r,o){let a=zp.distanceSqToPoint(s);if(a<t){let l=new U;zp.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function pm(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,d){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,u=(a-o)/h-(l-o)/(h+d)+(l-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}function E_(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function o1(s,e){let t=1-s;return t*t*e}function a1(s,e){return 2*(1-s)*s*e}function l1(s,e){return s*s*e}function Il(s,e,t,n){return o1(s,e)+a1(s,t)+l1(s,n)}function c1(s,e){let t=1-s;return t*t*t*e}function h1(s,e){let t=1-s;return 3*t*t*s*e}function u1(s,e){return 3*(1-s)*s*s*e}function f1(s,e){return s*s*s*e}function Dl(s,e,t,n,i){return c1(s,e)+h1(s,t)+u1(s,n)+f1(s,i)}function d1(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Tx(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=x1(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,d=l;for(let f=t;f<i;f+=t){let u=s[f],p=s[f+1];u<a&&(a=u),p<l&&(l=p),u>h&&(h=u),p>d&&(d=p)}c=Math.max(h-a,d-l),c=c!==0?32767/c:0}return Kl(r,o,t,a,l,c,0),o}function Tx(s,e,t,n,i){let r;if(i===C1(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=A_(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=A_(o/n|0,s[o],s[o+1],r);return r&&Sa(r,r.next)&&(jl(r),r=r.next),r}function fo(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Sa(t,t.next)||un(t.prev,t,t.next)===0)){if(jl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Kl(s,e,t,n,i,r,o){if(!s)return;!o&&r&&b1(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?m1(s,n,i,r):p1(s)){e.push(l.i,s.i,c.i),jl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=g1(fo(s),e),Kl(s,e,t,n,i,r,2)):o===2&&_1(s,e,t,n,i,r):Kl(fo(s),e,t,n,i,r,1);break}}}function p1(s){let e=s.prev,t=s,n=s.next;if(un(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),d=Math.min(a,l,c),f=Math.max(i,r,o),u=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=f&&p.y>=d&&p.y<=u&&Pl(i,a,r,l,o,c,p.x,p.y)&&un(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function m1(s,e,t,n){let i=s.prev,r=s,o=s.next;if(un(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,d=r.y,f=o.y,u=Math.min(a,l,c),p=Math.min(h,d,f),g=Math.max(a,l,c),m=Math.max(h,d,f),_=Hp(u,p,e,t,n),v=Hp(g,m,e,t,n),S=s.prevZ,y=s.nextZ;for(;S&&S.z>=_&&y&&y.z<=v;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&Pl(a,h,l,d,c,f,S.x,S.y)&&un(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Pl(a,h,l,d,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=_;){if(S.x>=u&&S.x<=g&&S.y>=p&&S.y<=m&&S!==i&&S!==o&&Pl(a,h,l,d,c,f,S.x,S.y)&&un(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=v;){if(y.x>=u&&y.x<=g&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Pl(a,h,l,d,c,f,y.x,y.y)&&un(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g1(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Sa(n,i)&&Ex(n,t,t.next,i)&&Ql(n,i)&&Ql(i,n)&&(e.push(n.i,t.i,i.i),jl(t),jl(t.next),t=s=i),t=t.next}while(t!==s);return fo(t)}function _1(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&E1(o,a)){let l=Ax(o,a);o=fo(o,o.next),l=fo(l,l.next),Kl(o,e,t,n,i,r,0),Kl(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function x1(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Tx(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(w1(c))}i.sort(v1);for(let r=0;r<i.length;r++)t=y1(i[r],t);return t}function v1(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function y1(s,e){let t=S1(s,e);if(!t)return e;let n=Ax(t,s);return fo(n,n.next),fo(t,t.next)}function S1(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Sa(s,t))return t;do{if(Sa(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&wx(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);Ql(t,s)&&(d<h||d===h&&(t.x>o.x||t.x===o.x&&M1(o,t)))&&(o=t,h=d)}t=t.next}while(t!==a);return o}function M1(s,e){return un(s.prev,s,e.prev)<0&&un(e.next,s,s.next)<0}function b1(s,e,t,n){let i=s;do i.z===0&&(i.z=Hp(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,T1(i)}function T1(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function Hp(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function w1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function wx(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Pl(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&wx(s,e,t,n,i,r,o,a)}function E1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!A1(s,e)&&(Ql(s,e)&&Ql(e,s)&&R1(s,e)&&(un(s.prev,s,e.prev)||un(s,e.prev,e))||Sa(s,e)&&un(s.prev,s,s.next)>0&&un(e.prev,e,e.next)>0)}function un(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Sa(s,e){return s.x===e.x&&s.y===e.y}function Ex(s,e,t,n){let i=$h(un(s,e,t)),r=$h(un(s,e,n)),o=$h(un(t,n,s)),a=$h(un(t,n,e));return!!(i!==r&&o!==a||i===0&&Jh(s,t,e)||r===0&&Jh(s,n,e)||o===0&&Jh(t,s,n)||a===0&&Jh(t,e,n))}function Jh(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $h(s){return s>0?1:s<0?-1:0}function A1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&Ex(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ql(s,e){return un(s.prev,s,s.next)<0?un(s,e,s.next)>=0&&un(s,s.prev,e)>=0:un(s,e,s.prev)<0||un(s,s.next,e)<0}function R1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Ax(s,e){let t=Vp(s.i,s.x,s.y),n=Vp(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function A_(s,e,t,n){let i=Vp(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function jl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Vp(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function C1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function R_(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function C_(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function I1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function yo(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(P_(i))i.isRenderTargetTexture?(st("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(P_(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function si(s){let e={};for(let t=0;t<s.length;t++){let n=yo(s[t]);for(let i in n)e[i]=n[i]}return e}function P_(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function D1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function mm(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}function aa(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Kh(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function Rx(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function F1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function U1(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=Rx(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=F1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function I_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function D_(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function O1(){this._document.hidden===!1&&this.reset()}function B_(s,e){return s.distance-e.distance}function qp(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)qp(r[o],e,t,!0)}}function xm(s,e,t,n){let i=q1(n);switch(t){case rm:return s*e;case Xu:return s*e/i.components*i.byteLength;case qu:return s*e/i.components*i.byteLength;case Lr:return s*e*2/i.components*i.byteLength;case Yu:return s*e*2/i.components*i.byteLength;case om:return s*e*3/i.components*i.byteLength;case Vi:return s*e*4/i.components*i.byteLength;case Zu:return s*e*4/i.components*i.byteLength;case xc:case vc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case yc:case Sc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $u:case Qu:return Math.max(s,16)*Math.max(e,8)/4;case Ju:case Ku:return Math.max(s,8)*Math.max(e,8)/2;case ju:case ef:case nf:case sf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case tf:case Mc:case rf:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case of:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case af:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case lf:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case cf:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case hf:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case uf:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case ff:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case df:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case pf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case mf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case gf:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case _f:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case xf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case vf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case yf:case Sf:case Mf:return Math.ceil(s/4)*Math.ceil(e/4)*16;case bf:case Tf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case bc:case wf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function q1(s){switch(s){case Ei:case tm:return{byteLength:1,components:1};case Ra:case nm:case Sn:return{byteLength:2,components:1};case Gu:case Wu:return{byteLength:2,components:4};case cs:case Vu:case ns:return{byteLength:4,components:1};case im:case sm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var z_,Zp,k_,cc,H_,wa,Dr,Xn,wi,Qs,Ea,hc,Jp,$p,V_,go,G_,W_,X_,q_,Y_,Z_,J_,$_,Kp,Qp,K_,Q_,j_,ex,tx,nx,ix,sx,rx,nu,iu,su,ua,ru,ou,au,lu,jp,ox,ax,Ts,uc,fc,dc,_o,pc,mc,gc,em,xo,Aa,zu,ku,cu,Bi,hu,Bn,lx,_c,An,Hu,js,Ei,tm,nm,Ra,Vu,cs,ns,Sn,Gu,Wu,vo,im,sm,rm,om,Vi,Xs,er,Xu,qu,Lr,Yu,Zu,xc,vc,yc,Sc,Ju,$u,Ku,Qu,ju,ef,tf,nf,sf,Mc,rf,of,af,lf,cf,hf,uf,ff,df,pf,mf,gf,_f,xf,vf,yf,Sf,Mf,bf,Tf,bc,wf,Ll,uu,eu,Fp,Up,Op,Bp,cx,Ef,hx,hs,di,ho,Nl,Ft,tu,ux,fx,dx,px,am,mx,gx,lm,cm,_x,hm,um,ji,fa,s_,da,Sx,Ms,ei,hp,fu,vm,ue,ii,ym,U,fp,r_,Sm,ut,dp,o_,a_,At,$o,du,VM,pa,GM,mp,Gn,Mm,$t,pu,fn,Ul,mu,Bu,It,Ko,rs,WM,XM,yr,Ch,Ui,l_,c_,es,ma,qM,h_,Qo,zs,Ph,Tl,YM,ZM,u_,f_,d_,p_,JM,jo,gp,Wn,ni,$M,ga,bx,Sr,Ih,Ge,ti,Ol,qs,os,ks,xp,Hs,ea,ta,m_,vp,yp,Sp,Mp,bp,Tp,wr,bs,Vs,as,Dh,na,ia,sa,Mr,br,so,wl,Lh,Nh,ro,En,Fh,KM,zi,Bl,zl,yt,QM,El,Ep,Ys,jM,Qi,Ap,ra,Oi,Al,On,sn,Rp,e1,t1,Ti,n1,Zs,Gs,Cp,Uh,Oh,_a,Er,g_,oo,Bh,__,zh,kh,Hh,Pp,Vh,x_,Gh,pt,kl,Hl,oa,v_,Xh,y_,s1,Rl,Cl,Js,ao,r1,qh,Ar,S_,gu,xa,M_,zp,Yh,Zh,Vl,Gl,Wl,$s,Xl,ql,mi,Ks,va,_u,ki,ya,xu,T_,w_,Ip,Dp,Lp,vu,Yl,yu,Zl,Su,Jl,Mu,$l,kp,bu,uo,Rr,Gp,lo,po,P1,ec,tc,ts,mo,tr,L1,N1,en,Ma,xn,nc,Tu,wu,Cr,Eu,Au,Ru,Cu,Hi,Pr,Pu,Iu,Du,ic,Ir,Lu,Nu,Cx,Fu,sc,rc,Np,L_,N_,Uu,Qh,jh,Ss,oc,Tr,F_,U_,pi,ls,Wp,ba,la,ca,Ta,Ou,ac,gm,B1,_m,z1,k1,H1,V1,G1,W1,X1,Xp,jt,kR,O_,lc,bm,Yp,Tm=Jt(()=>{z_=0,Zp=1,k_=2,cc=1,H_=2,wa=3,Dr=0,Xn=1,wi=2,Qs=0,Ea=1,hc=2,Jp=3,$p=4,V_=5,go=100,G_=101,W_=102,X_=103,q_=104,Y_=200,Z_=201,J_=202,$_=203,Kp=204,Qp=205,K_=206,Q_=207,j_=208,ex=209,tx=210,nx=211,ix=212,sx=213,rx=214,nu=0,iu=1,su=2,ua=3,ru=4,ou=5,au=6,lu=7,jp=0,ox=1,ax=2,Ts=0,uc=1,fc=2,dc=3,_o=4,pc=5,mc=6,gc=7,em=300,xo=301,Aa=302,zu=303,ku=304,cu=1e3,Bi=1001,hu=1002,Bn=1003,lx=1004,_c=1005,An=1006,Hu=1007,js=1008,Ei=1009,tm=1010,nm=1011,Ra=1012,Vu=1013,cs=1014,ns=1015,Sn=1016,Gu=1017,Wu=1018,vo=1020,im=35902,sm=35899,rm=1021,om=1022,Vi=1023,Xs=1026,er=1027,Xu=1028,qu=1029,Lr=1030,Yu=1031,Zu=1033,xc=33776,vc=33777,yc=33778,Sc=33779,Ju=35840,$u=35841,Ku=35842,Qu=35843,ju=36196,ef=37492,tf=37496,nf=37488,sf=37489,Mc=37490,rf=37491,of=37808,af=37809,lf=37810,cf=37811,hf=37812,uf=37813,ff=37814,df=37815,pf=37816,mf=37817,gf=37818,_f=37819,xf=37820,vf=37821,yf=36492,Sf=36494,Mf=36495,bf=36283,Tf=36284,bc=36285,wf=36286,Ll=2300,uu=2301,eu=2302,Fp=2303,Up=2400,Op=2401,Bp=2402,cx=3200,Ef=0,hx=1,hs="",di="srgb",ho="srgb-linear",Nl="linear",Ft="srgb",tu=7680,ux=519,fx=512,dx=513,px=514,am=515,mx=516,gx=517,lm=518,cm=519,_x=35044,hm=35048,um="300 es",ji=2e3,fa=2001;s_={},da=null;Sx={[nu]:nu,[su]:au,[ru]:ru,[ua]:ou,[iu]:iu,[au]:su,[lu]:lu,[ou]:ua},Ms=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=Math.PI/180,fu=180/Math.PI;vm=class vm{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};vm.prototype.isVector2=!0;ue=vm,ii=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],d=n[i+3],f=r[o+0],u=r[o+1],p=r[o+2],g=r[o+3];if(d!==g||l!==f||c!==u||h!==p){let m=l*f+c*u+h*p+d*g;m<0&&(f=-f,u=-u,p=-p,g=-g,m=-m);let _=1-a;if(m<.9995){let v=Math.acos(m),S=Math.sin(v);_=Math.sin(_*v)/S,a=Math.sin(a*v)/S,l=l*_+f*a,c=c*_+u*a,h=h*_+p*a,d=d*_+g*a}else{l=l*_+f*a,c=c*_+u*a,h=h*_+p*a,d=d*_+g*a;let v=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=v,c*=v,h*=v,d*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],p=r[o+3];return e[t]=a*p+h*d+l*u-c*f,e[t+1]=l*p+h*f+c*d-a*u,e[t+2]=c*p+h*u+a*f-l*d,e[t+3]=h*p-a*d-l*f-c*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),d=a(r/2),f=l(n/2),u=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"YXZ":this._x=f*h*d+c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"ZXY":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d-f*u*p;break;case"ZYX":this._x=f*h*d-c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d+f*u*p;break;case"YZX":this._x=f*h*d+c*u*p,this._y=c*u*d+f*h*p,this._z=c*h*p-f*u*d,this._w=c*h*d-f*u*p;break;case"XZY":this._x=f*h*d-c*u*p,this._y=c*u*d-f*h*p,this._z=c*h*p+f*u*d,this._w=c*h*d+f*u*p;break;default:st("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],d=t[10],f=n+a+d;if(f>0){let u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(o-i)*u}else if(n>a&&n>d){let u=2*Math.sqrt(1+n-a-d);this._w=(h-l)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+c)/u}else if(a>d){let u=2*Math.sqrt(1+a-n-d);this._w=(r-c)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(wt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ym=class ym{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(r_.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(r_.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*h,this.y=n+l*h+a*c-r*d,this.z=i+l*d+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return fp.copy(this).projectOnVector(e),this.sub(fp)}reflect(e){return this.sub(fp.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(wt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;U=ym,fp=new U,r_=new ii,Sm=class Sm{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],d=n[7],f=n[2],u=n[5],p=n[8],g=i[0],m=i[3],_=i[6],v=i[1],S=i[4],y=i[7],T=i[2],w=i[5],x=i[8];return r[0]=o*g+a*v+l*T,r[3]=o*m+a*S+l*w,r[6]=o*_+a*y+l*x,r[1]=c*g+h*v+d*T,r[4]=c*m+h*S+d*w,r[7]=c*_+h*y+d*x,r[2]=f*g+u*v+p*T,r[5]=f*m+u*S+p*w,r[8]=f*_+u*y+p*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=h*o-a*c,f=a*l-h*r,u=c*r-o*l,p=t*d+n*f+i*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/p;return e[0]=d*g,e[1]=(i*c-h*n)*g,e[2]=(a*n-i*o)*g,e[3]=f*g,e[4]=(h*t-i*l)*g,e[5]=(i*r-a*t)*g,e[6]=u*g,e[7]=(n*l-c*t)*g,e[8]=(o*t-n*r)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return co("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dp.makeScale(e,t)),this}rotate(e){return co("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dp.makeRotation(-e)),this}translate(e,t){return co("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dp.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;ut=Sm,dp=new ut,o_=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),a_=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);At=HM();du=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{$o===void 0&&($o=Fl("canvas")),$o.width=e.width,$o.height=e.height;let i=$o.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=$o}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fl("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ws(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ws(t[n]/255)*255):t[n]=Ws(t[n]);return{data:t,width:e.width,height:e.height}}else return st("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},VM=0,pa=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:VM++}),this.uuid=Ca(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(pp(i[o].image)):r.push(pp(i[o]))}else r=pp(i);n.url=r}return t||(e.images[this.uuid]=n),n}};GM=0,mp=new U,Gn=class s extends Ms{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Bi,i=Bi,r=An,o=js,a=Vi,l=Ei,c=s.DEFAULT_ANISOTROPY,h=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:GM++}),this.uuid=Ca(),this.name="",this.source=new pa(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(mp).x}get height(){return this.source.getSize(mp).y}get depth(){return this.source.getSize(mp).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){st(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==em)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cu:e.x=e.x-Math.floor(e.x);break;case Bi:e.x=e.x<0?0:1;break;case hu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cu:e.y=e.y-Math.floor(e.y);break;case Bi:e.y=e.y<0?0:1;break;case hu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=em;Gn.DEFAULT_ANISOTROPY=1;Mm=class Mm{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],d=l[8],f=l[1],u=l[5],p=l[9],g=l[2],m=l[6],_=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-g)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+g)<.1&&Math.abs(p+m)<.1&&Math.abs(c+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(c+1)/2,y=(u+1)/2,T=(_+1)/2,w=(h+f)/4,x=(d+g)/4,M=(p+m)/4;return S>y&&S>T?S<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(S),i=w/n,r=x/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=M/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=x/r,i=M/r),this.set(n,i,r,t),this}let v=Math.sqrt((m-p)*(m-p)+(d-g)*(d-g)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(d-g)/v,this.z=(f-h)/v,this.w=Math.acos((c+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=wt(this.x,e.x,t.x),this.y=wt(this.y,e.y,t.y),this.z=wt(this.z,e.z,t.z),this.w=wt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=wt(this.x,e,t),this.y=wt(this.y,e,t),this.z=wt(this.z,e,t),this.w=wt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(wt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;$t=Mm,pu=class extends Ms{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new $t(0,0,e,t),this.scissorTest=!1,this.viewport=new $t(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new pa(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends pu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ul=class extends Gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mu=class extends Gn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Bi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},Bu=class Bu{constructor(e,t,n,i,r,o,a,l,c,h,d,f,u,p,g,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,d,f,u,p,g,m)}set(e,t,n,i,r,o,a,l,c,h,d,f,u,p,g,m){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=c,_[6]=h,_[10]=d,_[14]=f,_[3]=u,_[7]=p,_[11]=g,_[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Bu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Ko.setFromMatrixColumn(e,0).length(),r=1/Ko.setFromMatrixColumn(e,1).length(),o=1/Ko.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*h,u=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=-l*d,t[8]=c,t[1]=u+p*c,t[5]=f-g*c,t[9]=-a*l,t[2]=g-f*c,t[6]=p+u*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,u=l*d,p=c*h,g=c*d;t[0]=f+g*a,t[4]=p*a-u,t[8]=o*c,t[1]=o*d,t[5]=o*h,t[9]=-a,t[2]=u*a-p,t[6]=g+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,u=l*d,p=c*h,g=c*d;t[0]=f-g*a,t[4]=-o*d,t[8]=p+u*a,t[1]=u+p*a,t[5]=o*h,t[9]=g-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,u=o*d,p=a*h,g=a*d;t[0]=l*h,t[4]=p*c-u,t[8]=f*c+g,t[1]=l*d,t[5]=g*c+f,t[9]=u*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,u=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=g-f*d,t[8]=p*d+u,t[1]=d,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=u*d+p,t[10]=f-g*d}else if(e.order==="XZY"){let f=o*l,u=o*c,p=a*l,g=a*c;t[0]=l*h,t[4]=-d,t[8]=c*h,t[1]=f*d+g,t[5]=o*h,t[9]=u*d-p,t[2]=p*d-u,t[6]=a*h,t[10]=g*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(WM,e,XM)}lookAt(e,t,n){let i=this.elements;return Ui.subVectors(e,t),Ui.lengthSq()===0&&(Ui.z=1),Ui.normalize(),yr.crossVectors(n,Ui),yr.lengthSq()===0&&(Math.abs(n.z)===1?Ui.x+=1e-4:Ui.z+=1e-4,Ui.normalize(),yr.crossVectors(n,Ui)),yr.normalize(),Ch.crossVectors(Ui,yr),i[0]=yr.x,i[4]=Ch.x,i[8]=Ui.x,i[1]=yr.y,i[5]=Ch.y,i[9]=Ui.y,i[2]=yr.z,i[6]=Ch.z,i[10]=Ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],d=n[5],f=n[9],u=n[13],p=n[2],g=n[6],m=n[10],_=n[14],v=n[3],S=n[7],y=n[11],T=n[15],w=i[0],x=i[4],M=i[8],A=i[12],b=i[1],P=i[5],L=i[9],O=i[13],I=i[2],z=i[6],W=i[10],k=i[14],K=i[3],G=i[7],C=i[11],J=i[15];return r[0]=o*w+a*b+l*I+c*K,r[4]=o*x+a*P+l*z+c*G,r[8]=o*M+a*L+l*W+c*C,r[12]=o*A+a*O+l*k+c*J,r[1]=h*w+d*b+f*I+u*K,r[5]=h*x+d*P+f*z+u*G,r[9]=h*M+d*L+f*W+u*C,r[13]=h*A+d*O+f*k+u*J,r[2]=p*w+g*b+m*I+_*K,r[6]=p*x+g*P+m*z+_*G,r[10]=p*M+g*L+m*W+_*C,r[14]=p*A+g*O+m*k+_*J,r[3]=v*w+S*b+y*I+T*K,r[7]=v*x+S*P+y*z+T*G,r[11]=v*M+S*L+y*W+T*C,r[15]=v*A+S*O+y*k+T*J,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],d=e[6],f=e[10],u=e[14],p=e[3],g=e[7],m=e[11],_=e[15],v=l*u-c*f,S=a*u-c*d,y=a*f-l*d,T=o*u-c*h,w=o*f-l*h,x=o*d-a*h;return t*(g*v-m*S+_*y)-n*(p*v-m*T+_*w)+i*(p*S-g*T+_*x)-r*(p*y-g*w+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],d=e[9],f=e[10],u=e[11],p=e[12],g=e[13],m=e[14],_=e[15],v=t*a-n*o,S=t*l-i*o,y=t*c-r*o,T=n*l-i*a,w=n*c-r*a,x=i*c-r*l,M=h*g-d*p,A=h*m-f*p,b=h*_-u*p,P=d*m-f*g,L=d*_-u*g,O=f*_-u*m,I=v*O-S*L+y*P+T*b-w*A+x*M;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/I;return e[0]=(a*O-l*L+c*P)*z,e[1]=(i*L-n*O-r*P)*z,e[2]=(g*x-m*w+_*T)*z,e[3]=(f*w-d*x-u*T)*z,e[4]=(l*b-o*O-c*A)*z,e[5]=(t*O-i*b+r*A)*z,e[6]=(m*y-p*x-_*S)*z,e[7]=(h*x-f*y+u*S)*z,e[8]=(o*L-a*b+c*M)*z,e[9]=(n*b-t*L-r*M)*z,e[10]=(p*w-g*y+_*v)*z,e[11]=(d*y-h*w-u*v)*z,e[12]=(a*A-o*P-l*M)*z,e[13]=(t*P-n*A+i*M)*z,e[14]=(g*S-p*T-m*v)*z,e[15]=(h*T-d*S+f*v)*z,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,d=a+a,f=r*c,u=r*h,p=r*d,g=o*h,m=o*d,_=a*d,v=l*c,S=l*h,y=l*d,T=n.x,w=n.y,x=n.z;return i[0]=(1-(g+_))*T,i[1]=(u+y)*T,i[2]=(p-S)*T,i[3]=0,i[4]=(u-y)*w,i[5]=(1-(f+_))*w,i[6]=(m+v)*w,i[7]=0,i[8]=(p+S)*x,i[9]=(m-v)*x,i[10]=(1-(f+g))*x,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Ko.set(i[0],i[1],i[2]).length(),a=Ko.set(i[4],i[5],i[6]).length(),l=Ko.set(i[8],i[9],i[10]).length();r<0&&(o=-o),rs.copy(this);let c=1/o,h=1/a,d=1/l;return rs.elements[0]*=c,rs.elements[1]*=c,rs.elements[2]*=c,rs.elements[4]*=h,rs.elements[5]*=h,rs.elements[6]*=h,rs.elements[8]*=d,rs.elements[9]*=d,rs.elements[10]*=d,t.setFromRotationMatrix(rs),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=ji,l=!1){let c=this.elements,h=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),u=(n+i)/(n-i),p,g;if(l)p=r/(o-r),g=o*r/(o-r);else if(a===ji)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===fa)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=ji,l=!1){let c=this.elements,h=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),u=-(n+i)/(n-i),p,g;if(l)p=1/(o-r),g=o/(o-r);else if(a===ji)p=-2/(o-r),g=-(o+r)/(o-r);else if(a===fa)p=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Bu.prototype.isMatrix4=!0;It=Bu,Ko=new U,rs=new It,WM=new U(0,0,0),XM=new U(1,1,1),yr=new U,Ch=new U,Ui=new U,l_=new It,c_=new ii,es=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(t){case"XYZ":this._y=Math.asin(wt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-wt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-wt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(wt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-wt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:st("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return l_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(l_,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return c_.setFromEuler(this),this.setFromQuaternion(c_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};es.DEFAULT_ORDER="XYZ";ma=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},qM=0,h_=new U,Qo=new ii,zs=new It,Ph=new U,Tl=new U,YM=new U,ZM=new ii,u_=new U(1,0,0),f_=new U(0,1,0),d_=new U(0,0,1),p_={type:"added"},JM={type:"removed"},jo={type:"childadded",child:null},gp={type:"childremoved",child:null},Wn=class s extends Ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=Ca(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new U,t=new es,n=new ii,i=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new ut}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ma,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.premultiply(Qo),this}rotateX(e){return this.rotateOnAxis(u_,e)}rotateY(e){return this.rotateOnAxis(f_,e)}rotateZ(e){return this.rotateOnAxis(d_,e)}translateOnAxis(e,t){return h_.copy(e).applyQuaternion(this.quaternion),this.position.add(h_.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(u_,e)}translateY(e){return this.translateOnAxis(f_,e)}translateZ(e){return this.translateOnAxis(d_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(zs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ph.copy(e):Ph.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Tl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zs.lookAt(Tl,Ph,this.up):zs.lookAt(Ph,Tl,this.up),this.quaternion.setFromRotationMatrix(zs),i&&(zs.extractRotation(i.matrixWorld),Qo.setFromRotationMatrix(zs),this.quaternion.premultiply(Qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ot("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(p_),jo.child=e,this.dispatchEvent(jo),jo.child=null):ot("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(JM),gp.child=e,this.dispatchEvent(gp),gp.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),zs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),zs.multiply(e.parent.matrixWorld)),e.applyMatrix4(zs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(p_),jo.child=e,this.dispatchEvent(jo),jo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,e,YM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tl,ZM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),d=o(e.shapes),f=o(e.skeletons),u=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Wn.DEFAULT_UP=new U(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;ni=class extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}},$M={type:"move"},ga=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,n),_=this._getHandJoint(c,g);m!==null&&(_.matrix.fromArray(m.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=m.radius),_.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&f>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($M)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},Ih={h:0,s:0,l:0};Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=di){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=At.workingColorSpace){return this.r=e,this.g=t,this.b=n,At.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=At.workingColorSpace){if(e=BM(e,1),t=wt(t,0,1),n=wt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=_p(o,r,e+1/3),this.g=_p(o,r,e),this.b=_p(o,r,e-1/3)}return At.colorSpaceToWorking(this,i),this}setStyle(e,t=di){function n(r){r!==void 0&&parseFloat(r)<1&&st("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:st("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);st("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=di){let n=bx[e.toLowerCase()];return n!==void 0?this.setHex(n,t):st("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}copyLinearToSRGB(e){return this.r=ha(e.r),this.g=ha(e.g),this.b=ha(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=di){return At.workingToColorSpace(ti.copy(this),e),Math.round(wt(ti.r*255,0,255))*65536+Math.round(wt(ti.g*255,0,255))*256+Math.round(wt(ti.b*255,0,255))}getHexString(e=di){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(ti.copy(this),t);let n=ti.r,i=ti.g,r=ti.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=h<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(ti.copy(this),t),e.r=ti.r,e.g=ti.g,e.b=ti.b,e}getStyle(e=di){At.workingToColorSpace(ti.copy(this),e);let t=ti.r,n=ti.g,i=ti.b;return e!==di?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(Ih);let n=up(Sr.h,Ih.h,t),i=up(Sr.s,Ih.s,t),r=up(Sr.l,Ih.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ti=new Ge;Ge.NAMES=bx;Ol=class s{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}},qs=class extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new es,this.environmentIntensity=1,this.environmentRotation=new es,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new U,ks=new U,xp=new U,Hs=new U,ea=new U,ta=new U,m_=new U,vp=new U,yp=new U,Sp=new U,Mp=new $t,bp=new $t,Tp=new $t,wr=class s{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),os.subVectors(e,t),i.cross(os);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){os.subVectors(i,t),ks.subVectors(n,t),xp.subVectors(e,t);let o=os.dot(os),a=os.dot(ks),l=os.dot(xp),c=ks.dot(ks),h=ks.dot(xp),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,u=(c*l-a*h)*f,p=(o*h-a*l)*f;return r.set(1-u-p,p,u)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Hs)===null?!1:Hs.x>=0&&Hs.y>=0&&Hs.x+Hs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Hs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Hs.x),l.addScaledVector(o,Hs.y),l.addScaledVector(a,Hs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Mp.setScalar(0),bp.setScalar(0),Tp.setScalar(0),Mp.fromBufferAttribute(e,t),bp.fromBufferAttribute(e,n),Tp.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Mp,r.x),o.addScaledVector(bp,r.y),o.addScaledVector(Tp,r.z),o}static isFrontFacing(e,t,n,i){return os.subVectors(n,t),ks.subVectors(e,t),os.cross(ks).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),ks.subVectors(this.a,this.b),os.cross(ks).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ea.subVectors(i,n),ta.subVectors(r,n),vp.subVectors(e,n);let l=ea.dot(vp),c=ta.dot(vp);if(l<=0&&c<=0)return t.copy(n);yp.subVectors(e,i);let h=ea.dot(yp),d=ta.dot(yp);if(h>=0&&d<=h)return t.copy(i);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(ea,o);Sp.subVectors(e,r);let u=ea.dot(Sp),p=ta.dot(Sp);if(p>=0&&u<=p)return t.copy(r);let g=u*c-l*p;if(g<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(ta,a);let m=h*p-u*d;if(m<=0&&d-h>=0&&u-p>=0)return m_.subVectors(r,i),a=(d-h)/(d-h+(u-p)),t.copy(i).addScaledVector(m_,a);let _=1/(m+g+f);return o=g*_,a=f*_,t.copy(n).addScaledVector(ea,o).addScaledVector(ta,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bs=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(as.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(as.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=as.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,as):as.fromBufferAttribute(r,o),as.applyMatrix4(e.matrixWorld),this.expandByPoint(as);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Dh.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Dh.copy(n.boundingBox)),Dh.applyMatrix4(e.matrixWorld),this.union(Dh)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,as),as.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wl),Lh.subVectors(this.max,wl),na.subVectors(e.a,wl),ia.subVectors(e.b,wl),sa.subVectors(e.c,wl),Mr.subVectors(ia,na),br.subVectors(sa,ia),so.subVectors(na,sa);let t=[0,-Mr.z,Mr.y,0,-br.z,br.y,0,-so.z,so.y,Mr.z,0,-Mr.x,br.z,0,-br.x,so.z,0,-so.x,-Mr.y,Mr.x,0,-br.y,br.x,0,-so.y,so.x,0];return!wp(t,na,ia,sa,Lh)||(t=[1,0,0,0,1,0,0,0,1],!wp(t,na,ia,sa,Lh))?!1:(Nh.crossVectors(Mr,br),t=[Nh.x,Nh.y,Nh.z],wp(t,na,ia,sa,Lh))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,as).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(as).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Vs=[new U,new U,new U,new U,new U,new U,new U,new U],as=new U,Dh=new bs,na=new U,ia=new U,sa=new U,Mr=new U,br=new U,so=new U,wl=new U,Lh=new U,Nh=new U,ro=new U;En=new U,Fh=new ue,KM=0,zi=class extends Ms{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:KM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=_x,this.updateRanges=[],this.gpuType=ns,this.version=0,this._normalizationScale=e!==void 0?dm(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fh.fromBufferAttribute(this,t),Fh.applyMatrix3(e),this.setXY(t,Fh.x,Fh.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):zM(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kM(e,this.array)}},Bl=class extends zi{constructor(e,t,n){super(new Uint16Array(e),t,n)}},zl=class extends zi{constructor(e,t,n){super(new Uint32Array(e),t,n)}},yt=class extends zi{constructor(e,t,n){super(new Float32Array(e),t,n)}},QM=new bs,El=new U,Ep=new U,Ys=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):QM.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;El.subVectors(e,this.center);let t=El.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(El,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ep.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(El.copy(e.center).add(Ep)),this.expandByPoint(El.copy(e.center).sub(Ep))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},jM=0,Qi=new It,Ap=new Wn,ra=new U,Oi=new bs,Al=new bs,On=new U,sn=class s extends Ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jM++}),this.uuid=Ca(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(UM(e)?zl:Bl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ut().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qi.makeRotationFromQuaternion(e),this.applyMatrix4(Qi),this}rotateX(e){return Qi.makeRotationX(e),this.applyMatrix4(Qi),this}rotateY(e){return Qi.makeRotationY(e),this.applyMatrix4(Qi),this}rotateZ(e){return Qi.makeRotationZ(e),this.applyMatrix4(Qi),this}translate(e,t,n){return Qi.makeTranslation(e,t,n),this.applyMatrix4(Qi),this}scale(e,t,n){return Qi.makeScale(e,t,n),this.applyMatrix4(Qi),this}lookAt(e){return Ap.lookAt(e),Ap.updateMatrix(),this.applyMatrix4(Ap.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ra).negate(),this.translate(ra.x,ra.y,ra.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new yt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&st("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Oi.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,Oi.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,Oi.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(Oi.min),this.boundingBox.expandByPoint(Oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ys);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Oi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Al.setFromBufferAttribute(a),this.morphTargetsRelative?(On.addVectors(Oi.min,Al.min),Oi.expandByPoint(On),On.addVectors(Oi.max,Al.max),Oi.expandByPoint(On)):(Oi.expandByPoint(Al.min),Oi.expandByPoint(Al.max))}Oi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)On.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(On));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)On.fromBufferAttribute(a,c),l&&(ra.fromBufferAttribute(e,c),On.add(ra)),i=Math.max(i,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let A=0;A<n.count;A++)a[A]=new U,l[A]=new U;let h=new U,d=new U,f=new U,u=new ue,p=new ue,g=new ue,m=new U,_=new U;function v(A,b,P){c[A]=c[b]=c[P]=1,h.fromBufferAttribute(n,A),d.fromBufferAttribute(n,b),f.fromBufferAttribute(n,P),u.fromBufferAttribute(r,A),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,P),d.sub(h),f.sub(h),p.sub(u),g.sub(u);let L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(m.copy(d).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),_.copy(f).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(L),a[A].add(m),a[b].add(m),a[P].add(m),l[A].add(_),l[b].add(_),l[P].add(_))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let A=0,b=S.length;A<b;++A){let P=S[A],L=P.start,O=P.count;for(let I=L,z=L+O;I<z;I+=3)v(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let y=new U,T=new U,w=new U,x=new U;function M(A){w.fromBufferAttribute(i,A),x.copy(w);let b=a[A];y.copy(b),y.sub(w.multiplyScalar(w.dot(b))).normalize(),T.crossVectors(x,b);let L=T.dot(l[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,L)}for(let A=0,b=n.count;A<b;++A)c[A]&&M(A);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zi(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);let i=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,d=new U;if(e)for(let f=0,u=e.count;f<u;f+=3){let p=e.getX(f+0),g=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,u=t.count;f<u;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)On.fromBufferAttribute(e,t),On.normalize(),e.setXYZ(t,On.x,On.y,On.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,d=a.normalized,f=new c.constructor(l.length*h),u=0,p=0;for(let g=0,m=l.length;g<m;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*h;for(let _=0;_<h;_++)f[p++]=c[u++]}return new zi(f,h,d)}if(this.index===null)return st("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,d=c.length;h<d;h++){let f=c[h],u=e(f,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let u=c[d];h.push(u.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rp=new U,e1=new U,t1=new ut,Ti=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Rp.subVectors(n,t).cross(e1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Rp),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||t1.getNormalMatrix(e),i=this.coplanarPoint(Rp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},n1=0,Zs=class extends Ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=Ca(),this.name="",this.type="Material",this.blending=Ea,this.side=Dr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Kp,this.blendDst=Qp,this.blendEquation=go,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=ua,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ux,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=tu,this.stencilZFail=tu,this.stencilZPass=tu,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){st(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){st(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ge().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ti().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gs=new U,Cp=new U,Uh=new U,Oh=new U,_a=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Gs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Gs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Gs.copy(this.origin).addScaledVector(this.direction,t),Gs.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Cp.copy(e).add(t).multiplyScalar(.5),Uh.copy(t).sub(e).normalize(),Oh.copy(this.origin).sub(Cp);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Uh),a=Oh.dot(this.direction),l=-Oh.dot(Uh),c=Oh.lengthSq(),h=Math.abs(1-o*o),d,f,u,p;if(h>0)if(d=o*l-a,f=o*a-l,p=r*h,d>=0)if(f>=-p)if(f<=p){let g=1/h;d*=g,f*=g,u=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),u=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Cp).addScaledVector(Uh,f),u}intersectSphere(e,t){if(e.radius<0)return null;Gs.subVectors(e.center,this.origin);let n=Gs.dot(this.direction),i=Gs.dot(Gs)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,Gs)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,d=e.x-o.x,f=e.y-o.y,u=e.z-o.z,p=t.x-o.x,g=t.y-o.y,m=t.z-o.z,_=n.x-o.x,v=n.y-o.y,S=n.z-o.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(h),x,M,A,b,P,L,O,I,z,W,k,K;if(y>=T&&y>=w?(A=l,L=d,z=p,K=_,l>=0?(x=c,M=h,b=f,P=u,O=g,I=m,W=v,k=S):(x=h,M=c,b=u,P=f,O=m,I=g,W=S,k=v)):T>=w?(A=c,L=f,z=g,K=v,c>=0?(x=h,M=l,b=u,P=d,O=m,I=p,W=S,k=_):(x=l,M=h,b=d,P=u,O=p,I=m,W=_,k=S)):(A=h,L=u,z=m,K=S,h>=0?(x=l,M=c,b=d,P=f,O=p,I=g,W=_,k=v):(x=c,M=l,b=f,P=d,O=g,I=p,W=v,k=_)),A===0)return null;let G=x/A,C=M/A,J=1/A,de=b-G*L,Pe=P-C*L,N=O-G*z,Q=I-C*z,se=W-G*K,ce=k-C*K,he=se*Q-ce*N,Re=de*ce-Pe*se,et=N*Pe-Q*de;if(i){if(he<0||Re<0||et<0)return null}else if((he<0||Re<0||et<0)&&(he>0||Re>0||et>0))return null;let Ue=he+Re+et;if(Ue===0)return null;let Ve=J*(he*L+Re*z+et*K);return(Ue>0?Ve<0:Ve>0)?null:this.at(Ve/Ue,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Er=class extends Zs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.combine=jp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},g_=new It,oo=new _a,Bh=new Ys,__=new U,zh=new U,kh=new U,Hh=new U,Pp=new U,Vh=new U,x_=new U,Gh=new U,pt=class extends Wn{constructor(e=new sn,t=new Er){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Vh.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],d=r[l];h!==0&&(Pp.fromBufferAttribute(d,e),o?Vh.addScaledVector(Pp,h):Vh.addScaledVector(Pp.sub(t),h))}t.add(Vh)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bh.copy(n.boundingSphere),Bh.applyMatrix4(r),oo.copy(e.ray).recast(e.near),!(Bh.containsPoint(oo.origin)===!1&&(oo.intersectSphere(Bh,__)===null||oo.origin.distanceToSquared(__)>(e.far-e.near)**2))&&(g_.copy(r).invert(),oo.copy(e.ray).applyMatrix4(g_),!(n.boundingBox!==null&&oo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,oo)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let w=a.getX(y),x=a.getX(y+1),M=a.getX(y+2);i=Wh(this,_,e,n,c,h,d,w,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let v=a.getX(m),S=a.getX(m+1),y=a.getX(m+2);i=Wh(this,o,e,n,c,h,d,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,g=f.length;p<g;p++){let m=f[p],_=o[m.materialIndex],v=Math.max(m.start,u.start),S=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let y=v,T=S;y<T;y+=3){let w=y,x=y+1,M=y+2;i=Wh(this,_,e,n,c,h,d,w,x,M),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let m=p,_=g;m<_;m+=3){let v=m,S=m+1,y=m+2;i=Wh(this,o,e,n,c,h,d,v,S,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};kl=class extends Gn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Bn,h=Bn,d,f){super(null,o,a,l,c,h,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Hl=class extends zi{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oa=new It,v_=new It,Xh=[],y_=new bs,s1=new It,Rl=new pt,Cl=new Ys,Js=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Hl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,s1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),y_.copy(e.boundingBox).applyMatrix4(oa),this.boundingBox.union(y_)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ys),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oa),Cl.copy(e.boundingSphere).applyMatrix4(oa),this.boundingSphere.union(Cl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Rl.geometry=this.geometry,Rl.material=this.material,Rl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cl.copy(this.boundingSphere),Cl.applyMatrix4(n),e.ray.intersectsSphere(Cl)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,oa),v_.multiplyMatrices(n,oa),Rl.matrixWorld=v_,Rl.raycast(e,Xh);for(let o=0,a=Xh.length;o<a;o++){let l=Xh[o];l.instanceId=r,l.object=this,t.push(l)}Xh.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Hl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new kl(new Float32Array(i*this.count),i,this.count,Xu,ns));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ao=new Ys,r1=new ue(.5,.5),qh=new U,Ar=class{constructor(e=new Ti,t=new Ti,n=new Ti,i=new Ti,r=new Ti,o=new Ti){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ji,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],u=r[7],p=r[8],g=r[9],m=r[10],_=r[11],v=r[12],S=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-o,u-h,_-p,T-v).normalize(),i[1].setComponents(c+o,u+h,_+p,T+v).normalize(),i[2].setComponents(c+a,u+d,_+g,T+S).normalize(),i[3].setComponents(c-a,u-d,_-g,T-S).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,u-f,_-m,T-y).normalize();else if(i[4].setComponents(c-l,u-f,_-m,T-y).normalize(),t===ji)i[5].setComponents(c+l,u+f,_+m,T+y).normalize();else if(t===fa)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ao.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ao.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ao)}intersectsSprite(e){ao.center.set(0,0,0);let t=r1.distanceTo(e.center);return ao.radius=.7071067811865476+t,ao.applyMatrix4(e.matrixWorld),this.intersectsSphere(ao)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(qh.x=i.normal.x>0?e.max.x:e.min.x,qh.y=i.normal.y>0?e.max.y:e.min.y,qh.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(qh)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},S_=new It,gu=class s{constructor(){this.coordinateSystem=ji,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];S_.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ar),n[i].setFromProjectionMatrix(S_,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ar),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},xa=class extends Zs{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},M_=new It,zp=new _a,Yh=new Ys,Zh=new U,Vl=class extends Wn{constructor(e=new sn,t=new xa){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yh.copy(n.boundingSphere),Yh.applyMatrix4(i),Yh.radius+=r,e.ray.intersectsSphere(Yh)===!1)return;M_.copy(i).invert(),zp.copy(e.ray).applyMatrix4(M_);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let p=f,g=u;p<g;p++){let m=c.getX(p);Zh.fromBufferAttribute(d,m),b_(Zh,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let p=f,g=u;p<g;p++)Zh.fromBufferAttribute(d,p),b_(Zh,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Gl=class extends Gn{constructor(e=[],t=xo,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wl=class extends Gn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},$s=class extends Gn{constructor(e,t,n=cs,i,r,o,a=Bn,l=Bn,c,h=Xs,d=1){if(h!==Xs&&h!==er)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pa(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xl=class extends $s{constructor(e,t=cs,n=xo,i,r,o=Bn,a=Bn,l,c=Xs){let h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ql=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},mi=class s extends sn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],d=[],f=0,u=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new yt(c,3)),this.setAttribute("normal",new yt(h,3)),this.setAttribute("uv",new yt(d,2));function p(g,m,_,v,S,y,T,w,x,M,A){let b=y/x,P=T/M,L=y/2,O=T/2,I=w/2,z=x+1,W=M+1,k=0,K=0,G=new U;for(let C=0;C<W;C++){let J=C*P-O;for(let de=0;de<z;de++){let Pe=de*b-L;G[g]=Pe*v,G[m]=J*S,G[_]=I,c.push(G.x,G.y,G.z),G[g]=0,G[m]=0,G[_]=w>0?1:-1,h.push(G.x,G.y,G.z),d.push(de/x),d.push(1-C/M),k+=1}}for(let C=0;C<M;C++)for(let J=0;J<x;J++){let de=f+J+z*C,Pe=f+J+z*(C+1),N=f+(J+1)+z*(C+1),Q=f+(J+1)+z*C;l.push(de,Pe,Q),l.push(Pe,N,Q),K+=6}a.addGroup(u,K,A),u+=K,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Ks=class s extends sn{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],d=[],f=[],u=[],p=0,g=[],m=n/2,_=0;v(),o===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new yt(d,3)),this.setAttribute("normal",new yt(f,3)),this.setAttribute("uv",new yt(u,2));function v(){let y=new U,T=new U,w=0,x=(t-e)/n;for(let M=0;M<=r;M++){let A=[],b=M/r,P=b*(t-e)+e;for(let L=0;L<=i;L++){let O=L/i,I=O*l+a,z=Math.sin(I),W=Math.cos(I);T.x=P*z,T.y=-b*n+m,T.z=P*W,d.push(T.x,T.y,T.z),y.set(z,x,W).normalize(),f.push(y.x,y.y,y.z),u.push(O,1-b),A.push(p++)}g.push(A)}for(let M=0;M<i;M++)for(let A=0;A<r;A++){let b=g[A][M],P=g[A+1][M],L=g[A+1][M+1],O=g[A][M+1];(e>0||A!==0)&&(h.push(b,P,O),w+=3),(t>0||A!==r-1)&&(h.push(P,L,O),w+=3)}c.addGroup(_,w,0),_+=w}function S(y){let T=p,w=new ue,x=new U,M=0,A=y===!0?e:t,b=y===!0?1:-1;for(let L=1;L<=i;L++)d.push(0,m*b,0),f.push(0,b,0),u.push(.5,.5),p++;let P=p;for(let L=0;L<=i;L++){let I=L/i*l+a,z=Math.cos(I),W=Math.sin(I);x.x=A*W,x.y=m*b,x.z=A*z,d.push(x.x,x.y,x.z),f.push(0,b,0),w.x=z*.5+.5,w.y=W*.5*b+.5,u.push(w.x,w.y),p++}for(let L=0;L<i;L++){let O=T+L,I=P+L;y===!0?h.push(I,I+1,O):h.push(I+1,I,O),M+=3}c.addGroup(_,M,y===!0?1:2),_+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},va=class s extends Ks{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},_u=class s extends sn{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),h(),this.setAttribute("position",new yt(r,3)),this.setAttribute("normal",new yt(r.slice(),3)),this.setAttribute("uv",new yt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){let S=new U,y=new U,T=new U;for(let w=0;w<t.length;w+=3)u(t[w+0],S),u(t[w+1],y),u(t[w+2],T),l(S,y,T,v)}function l(v,S,y,T){let w=T+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let A=v.clone().lerp(y,M/w),b=S.clone().lerp(y,M/w),P=w-M;for(let L=0;L<=P;L++)L===0&&M===w?x[M][L]=A:x[M][L]=A.clone().lerp(b,L/P)}for(let M=0;M<w;M++)for(let A=0;A<2*(w-M)-1;A++){let b=Math.floor(A/2);A%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(v){let S=new U;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(v),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let v=new U;for(let S=0;S<r.length;S+=3){v.x=r[S+0],v.y=r[S+1],v.z=r[S+2];let y=m(v)/2/Math.PI+.5,T=_(v)/Math.PI+.5;o.push(y,1-T)}p(),d()}function d(){for(let v=0;v<o.length;v+=6){let S=o[v+0],y=o[v+2],T=o[v+4],w=Math.max(S,y,T),x=Math.min(S,y,T);w>.9&&x<.1&&(S<.2&&(o[v+0]+=1),y<.2&&(o[v+2]+=1),T<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,S){let y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function p(){let v=new U,S=new U,y=new U,T=new U,w=new ue,x=new ue,M=new ue;for(let A=0,b=0;A<r.length;A+=9,b+=6){v.set(r[A+0],r[A+1],r[A+2]),S.set(r[A+3],r[A+4],r[A+5]),y.set(r[A+6],r[A+7],r[A+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),T.copy(v).add(S).add(y).divideScalar(3);let P=m(T);g(w,b+0,v,P),g(x,b+2,S,P),g(M,b+4,y,P)}}function g(v,S,y,T){T<0&&v.x===1&&(o[S]=v.x-1),y.x===0&&y.z===0&&(o[S]=T/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function _(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},ki=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){st("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new ue:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,i=[],r=[],o=[],a=new U,l=new It;for(let u=0;u<=e;u++){let p=u/e;i[u]=this.getTangentAt(p,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();let p=Math.acos(wt(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,p))}o[u].crossVectors(i[u],r[u])}if(t===!0){let u=Math.acos(wt(r[0].dot(r[e]),-1,1));u/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(i[p],u*p)),o[p].crossVectors(i[p],r[p])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ya=class extends ki{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=l-this.aX,u=c-this.aY;l=f*h-u*d+this.aX,c=f*d+u*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xu=class extends ya{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};T_=new U,w_=new U,Ip=new pm,Dp=new pm,Lp=new pm,vu=class extends ki{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new U){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=i[(a-1)%r]:(w_.subVectors(i[0],i[1]).add(i[0]),c=w_);let d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(T_.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=T_),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(d),u),g=Math.pow(d.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(h),u);g<1e-4&&(g=1),p<1e-4&&(p=g),m<1e-4&&(m=g),Ip.initNonuniformCatmullRom(c.x,d.x,f.x,h.x,p,g,m),Dp.initNonuniformCatmullRom(c.y,d.y,f.y,h.y,p,g,m),Lp.initNonuniformCatmullRom(c.z,d.z,f.z,h.z,p,g,m)}else this.curveType==="catmullrom"&&(Ip.initCatmullRom(c.x,d.x,f.x,h.x,this.tension),Dp.initCatmullRom(c.y,d.y,f.y,h.y,this.tension),Lp.initCatmullRom(c.z,d.z,f.z,h.z,this.tension));return n.set(Ip.calc(l),Dp.calc(l),Lp.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new U().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Yl=class extends ki{constructor(e=new ue,t=new ue,n=new ue,i=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new ue){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dl(e,i.x,r.x,o.x,a.x),Dl(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yu=class extends ki{constructor(e=new U,t=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Dl(e,i.x,r.x,o.x,a.x),Dl(e,i.y,r.y,o.y,a.y),Dl(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Zl=class extends ki{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Su=class extends ki{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jl=class extends ki{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Il(e,i.x,r.x,o.x),Il(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mu=class extends ki{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Il(e,i.x,r.x,o.x),Il(e,i.y,r.y,o.y),Il(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$l=class extends ki{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(E_(a,l.x,c.x,h.x,d.x),E_(a,l.y,c.y,h.y,d.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new ue().fromArray(i))}return this}},kp=Object.freeze({__proto__:null,ArcCurve:xu,CatmullRomCurve3:vu,CubicBezierCurve:Yl,CubicBezierCurve3:yu,EllipseCurve:ya,LineCurve:Zl,LineCurve3:Su,QuadraticBezierCurve:Jl,QuadraticBezierCurve3:Mu,SplineCurve:$l}),bu=class extends ki{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new kp[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},uo=class extends bu{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Zl(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Jl(this.currentPoint.clone(),new ue(e,t),new ue(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Yl(this.currentPoint.clone(),new ue(e,t),new ue(n,i),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new $l(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new ya(e,t,n,i,r,o,a,l);if(this.curves.length>0){let d=c.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Rr=class extends uo{constructor(e){super(e),this.uuid=Ca(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new uo().fromJSON(i))}return this}};Gp=class{static triangulate(e,t,n=2){return d1(e,t,n)}},lo=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];R_(e),C_(n,e);let o=e.length;t.forEach(R_);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,C_(n,t[l]);let a=Gp.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};po=class s extends sn{constructor(e=new Rr([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new yt(i,3)),this.setAttribute("uv",new yt(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:u-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:P1,S,y=!1,T,w,x,M;if(_){S=_.getSpacedPoints(h),y=!0,f=!1;let j=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(h,j),w=new U,x=new U,M=new U}f||(m=0,u=0,p=0,g=0);let A=a.extractPoints(c),b=A.shape,P=A.holes;if(!lo.isClockWise(b)){b=b.reverse();for(let j=0,pe=P.length;j<pe;j++){let xe=P[j];lo.isClockWise(xe)&&(P[j]=xe.reverse())}}function O(j){let xe=10000000000000001e-36,V=j[0];for(let Te=1;Te<=j.length;Te++){let Qe=Te%j.length,Oe=j[Qe],ze=Oe.x-V.x,rt=Oe.y-V.y,at=ze*ze+rt*rt,H=Math.max(Math.abs(Oe.x),Math.abs(Oe.y),Math.abs(V.x),Math.abs(V.y)),mt=xe*H*H;if(at<=mt){j.splice(Qe,1),Te--;continue}V=Oe}}O(b),P.forEach(O);let I=P.length,z=b;for(let j=0;j<I;j++){let pe=P[j];b=b.concat(pe)}function W(j,pe,xe){return pe||ot("ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(pe,xe)}let k=b.length;function K(j,pe,xe){let V,Te,Qe,Oe=j.x-pe.x,ze=j.y-pe.y,rt=xe.x-j.x,at=xe.y-j.y,H=Oe*Oe+ze*ze,mt=Oe*at-ze*rt;if(Math.abs(mt)>Number.EPSILON){let it=Math.sqrt(H),Ke=Math.sqrt(rt*rt+at*at),ye=pe.x-ze/it,Mt=pe.y+Oe/it,Xe=xe.x-at/Ke,tt=xe.y+rt/Ke,D=((Xe-ye)*at-(tt-Mt)*rt)/(Oe*at-ze*rt);V=ye+Oe*D-j.x,Te=Mt+ze*D-j.y;let E=V*V+Te*Te;if(E<=2)return new ue(V,Te);Qe=Math.sqrt(E/2)}else{let it=!1;Oe>Number.EPSILON?rt>Number.EPSILON&&(it=!0):Oe<-Number.EPSILON?rt<-Number.EPSILON&&(it=!0):Math.sign(ze)===Math.sign(at)&&(it=!0),it?(V=-ze,Te=Oe,Qe=Math.sqrt(H)):(V=Oe,Te=ze,Qe=Math.sqrt(H/2))}return new ue(V/Qe,Te/Qe)}let G=[];for(let j=0,pe=z.length,xe=pe-1,V=j+1;j<pe;j++,xe++,V++)xe===pe&&(xe=0),V===pe&&(V=0),G[j]=K(z[j],z[xe],z[V]);let C=[],J,de=G.concat();for(let j=0,pe=I;j<pe;j++){let xe=P[j];J=[];for(let V=0,Te=xe.length,Qe=Te-1,Oe=V+1;V<Te;V++,Qe++,Oe++)Qe===Te&&(Qe=0),Oe===Te&&(Oe=0),J[V]=K(xe[V],xe[Qe],xe[Oe]);C.push(J),de=de.concat(J)}let Pe;if(m===0)Pe=lo.triangulateShape(z,P);else{let j=[],pe=[];for(let xe=0;xe<m;xe++){let V=xe/m,Te=u*Math.cos(V*Math.PI/2),Qe=p*Math.sin(V*Math.PI/2)+g;for(let Oe=0,ze=z.length;Oe<ze;Oe++){let rt=W(z[Oe],G[Oe],Qe);Re(rt.x,rt.y,-Te),V===0&&j.push(rt)}for(let Oe=0,ze=I;Oe<ze;Oe++){let rt=P[Oe];J=C[Oe];let at=[];for(let H=0,mt=rt.length;H<mt;H++){let it=W(rt[H],J[H],Qe);Re(it.x,it.y,-Te),V===0&&at.push(it)}V===0&&pe.push(at)}}Pe=lo.triangulateShape(j,pe)}let N=Pe.length,Q=p+g;for(let j=0;j<k;j++){let pe=f?W(b[j],de[j],Q):b[j];y?(x.copy(T.normals[0]).multiplyScalar(pe.x),w.copy(T.binormals[0]).multiplyScalar(pe.y),M.copy(S[0]).add(x).add(w),Re(M.x,M.y,M.z)):Re(pe.x,pe.y,0)}for(let j=1;j<=h;j++)for(let pe=0;pe<k;pe++){let xe=f?W(b[pe],de[pe],Q):b[pe];y?(x.copy(T.normals[j]).multiplyScalar(xe.x),w.copy(T.binormals[j]).multiplyScalar(xe.y),M.copy(S[j]).add(x).add(w),Re(M.x,M.y,M.z)):Re(xe.x,xe.y,d/h*j)}for(let j=m-1;j>=0;j--){let pe=j/m,xe=u*Math.cos(pe*Math.PI/2),V=p*Math.sin(pe*Math.PI/2)+g;for(let Te=0,Qe=z.length;Te<Qe;Te++){let Oe=W(z[Te],G[Te],V);Re(Oe.x,Oe.y,d+xe)}for(let Te=0,Qe=P.length;Te<Qe;Te++){let Oe=P[Te];J=C[Te];for(let ze=0,rt=Oe.length;ze<rt;ze++){let at=W(Oe[ze],J[ze],V);y?Re(at.x,at.y+S[h-1].y,S[h-1].x+xe):Re(at.x,at.y,d+xe)}}}se(),ce();function se(){let j=i.length/3;if(f){let pe=0,xe=k*pe;for(let V=0;V<N;V++){let Te=Pe[V];et(Te[2]+xe,Te[1]+xe,Te[0]+xe)}pe=h+m*2,xe=k*pe;for(let V=0;V<N;V++){let Te=Pe[V];et(Te[0]+xe,Te[1]+xe,Te[2]+xe)}}else{for(let pe=0;pe<N;pe++){let xe=Pe[pe];et(xe[2],xe[1],xe[0])}for(let pe=0;pe<N;pe++){let xe=Pe[pe];et(xe[0]+k*h,xe[1]+k*h,xe[2]+k*h)}}n.addGroup(j,i.length/3-j,0)}function ce(){let j=i.length/3,pe=0;he(z,pe),pe+=z.length;for(let xe=0,V=P.length;xe<V;xe++){let Te=P[xe];he(Te,pe),pe+=Te.length}n.addGroup(j,i.length/3-j,1)}function he(j,pe){let xe=j.length;for(;--xe>=0;){let V=xe,Te=xe-1;Te<0&&(Te=j.length-1);for(let Qe=0,Oe=h+m*2;Qe<Oe;Qe++){let ze=k*Qe,rt=k*(Qe+1),at=pe+V+ze,H=pe+Te+ze,mt=pe+Te+rt,it=pe+V+rt;Ue(at,H,mt,it)}}}function Re(j,pe,xe){l.push(j),l.push(pe),l.push(xe)}function et(j,pe,xe){Ve(j),Ve(pe),Ve(xe);let V=i.length/3,Te=v.generateTopUV(n,i,V-3,V-2,V-1);Le(Te[0]),Le(Te[1]),Le(Te[2])}function Ue(j,pe,xe,V){Ve(j),Ve(pe),Ve(V),Ve(pe),Ve(xe),Ve(V);let Te=i.length/3,Qe=v.generateSideWallUV(n,i,Te-6,Te-3,Te-2,Te-1);Le(Qe[0]),Le(Qe[1]),Le(Qe[3]),Le(Qe[1]),Le(Qe[2]),Le(Qe[3])}function Ve(j){i.push(l[j*3+0]),i.push(l[j*3+1]),i.push(l[j*3+2])}function Le(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return I1(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new kp[i.type]().fromJSON(i)),new s(n,e.options)}},P1={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],h=e[i*3+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],d=e[n*3+2],f=e[i*3],u=e[i*3+1],p=e[i*3+2],g=e[r*3],m=e[r*3+1],_=e[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-d),new ue(f,1-p),new ue(g,1-_)]:[new ue(a,1-l),new ue(h,1-d),new ue(u,1-p),new ue(m,1-_)]}};ec=class s extends _u{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},tc=class s extends sn{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=wt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,d=new U,f=new ue,u=new U,p=new U,g=new U,m=0,_=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,u.x=_*1,u.y=-m,u.z=_*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:m=e[v+1].x-e[v].x,_=e[v+1].y-e[v].y,u.x=_*1,u.y=-m,u.z=_*0,p.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(p)}for(let v=0;v<=t;v++){let S=n+v*h*i,y=Math.sin(S),T=Math.cos(S);for(let w=0;w<=e.length-1;w++){d.x=e[w].x*y,d.y=e[w].y,d.z=e[w].x*T,o.push(d.x,d.y,d.z),f.x=v/t,f.y=w/(e.length-1),a.push(f.x,f.y);let x=l[3*w+0]*y,M=l[3*w+1],A=l[3*w+0]*T;c.push(x,M,A)}}for(let v=0;v<t;v++)for(let S=0;S<e.length-1;S++){let y=S+v*e.length,T=y,w=y+e.length,x=y+e.length+1,M=y+1;r.push(T,w,M),r.push(x,M,w)}this.setIndex(r),this.setAttribute("position",new yt(o,3)),this.setAttribute("uv",new yt(a,2)),this.setAttribute("normal",new yt(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ts=class s extends sn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,d=e/a,f=t/l,u=[],p=[],g=[],m=[];for(let _=0;_<h;_++){let v=_*f-o;for(let S=0;S<c;S++){let y=S*d-r;p.push(y,-v,0),g.push(0,0,1),m.push(S/a),m.push(1-_/l)}}for(let _=0;_<l;_++)for(let v=0;v<a;v++){let S=v+c*_,y=v+c*(_+1),T=v+1+c*(_+1),w=v+1+c*_;u.push(S,y,w),u.push(y,T,w)}this.setIndex(u),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},mo=class s extends sn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],d=new U,f=new U,u=[],p=[],g=[],m=[];for(let _=0;_<=n;_++){let v=[],S=_/n,y=o+S*a,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),x=0;_===0&&o===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let M=0;M<=t;M++){let A=M/t,b=i+A*r;d.x=-w*Math.cos(b),d.y=T,d.z=w*Math.sin(b),p.push(d.x,d.y,d.z),f.copy(d).normalize(),g.push(f.x,f.y,f.z),m.push(A+x,1-S),v.push(c++)}h.push(v)}for(let _=0;_<n;_++)for(let v=0;v<t;v++){let S=h[_][v+1],y=h[_][v],T=h[_+1][v],w=h[_+1][v+1];(_!==0||o>0)&&u.push(S,y,w),(_!==n-1||l<Math.PI)&&u.push(y,T,w)}this.setIndex(u),this.setAttribute("position",new yt(p,3)),this.setAttribute("normal",new yt(g,3)),this.setAttribute("uv",new yt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};tr={clone:yo,merge:si},L1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,en=class extends Zs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=L1,this.fragmentShader=N1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=yo(e.uniforms),this.uniformsGroups=D1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new Ge().setHex(i.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(i.value);break;case"v3":this.uniforms[n].value=new U().fromArray(i.value);break;case"v4":this.uniforms[n].value=new $t().fromArray(i.value);break;case"m3":this.uniforms[n].value=new ut().fromArray(i.value);break;case"m4":this.uniforms[n].value=new It().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ma=class extends en{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends Zs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ef,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new es,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},nc=class extends xn{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ue(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return wt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ge(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ge(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ge(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return co('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){co('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Tu=class extends Zs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=cx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wu=class extends Zs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};Cr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eu=class extends Cr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Up,endingEnd:Up}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Op:r=e,a=2*t-n;break;case Bp:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Op:o=e,l=2*n-t;break;case Bp:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,u=this._weightNext,p=(n-t)/(i-t),g=p*p,m=g*p,_=-f*m+2*f*g-f*p,v=(1+f)*m+(-1.5-2*f)*g+(-.5+f)*p+1,S=(-1-u)*m+(1.5+u)*g+.5*p,y=u*m-u*g;for(let T=0;T!==a;++T)r[T]=_*o[h+T]+v*o[c+T]+S*o[l+T]+y*o[d+T];return r}},Au=class extends Cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),d=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*h;return r}},Ru=class extends Cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cu=class extends Cr{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let p=(n-t)/(i-t),g=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*g+o[l+m]*p;return r}let f=a*2,u=e-1;for(let p=0;p!==a;++p){let g=o[c+p],m=o[l+p],_=u*f+p*2,v=d[_],S=d[_+1],y=e*f+p*2,T=h[y],w=h[y+1],x=U1(n,t,v,T,i);r[p]=Rx(x,g,S,w,m)}return r}};Hi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=aa(t,this.TimeBufferType),this.values=aa(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:aa(e.times,Array),values:aa(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Kh(e.settings)&&(n.settings={inTangents:aa(e.settings.inTangents,Array),outTangents:aa(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ru(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Au(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Eu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ll:t=this.InterpolantFactoryMethodDiscrete;break;case uu:t=this.InterpolantFactoryMethodLinear;break;case eu:t=this.InterpolantFactoryMethodSmooth;break;case Fp:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return st("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ll;case this.InterpolantFactoryMethodLinear:return uu;case this.InterpolantFactoryMethodSmooth:return eu;case this.InterpolantFactoryMethodBezier:return Fp}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Kh(this.settings)&&(I_(this.settings.inTangents,e),I_(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Kh(this.settings)&&(D_(this.settings.inTangents,e),D_(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ot("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(ot("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ot("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ot("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&OM(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){ot("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===eu,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,f=d-n,u=d+n;for(let p=0;p!==n;++p){let g=t[d+p];if(g!==t[f+p]||g!==t[u+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let u=0;u!==n;++u)t[f+u]=t[d+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Kh(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};Hi.prototype.ValueTypeName="";Hi.prototype.TimeBufferType=Float32Array;Hi.prototype.ValueBufferType=Float32Array;Hi.prototype.DefaultInterpolation=uu;Pr=class extends Hi{constructor(e,t,n){super(e,t,n)}};Pr.prototype.ValueTypeName="bool";Pr.prototype.ValueBufferType=Array;Pr.prototype.DefaultInterpolation=Ll;Pr.prototype.InterpolantFactoryMethodLinear=void 0;Pr.prototype.InterpolantFactoryMethodSmooth=void 0;Pu=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};Pu.prototype.ValueTypeName="color";Iu=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};Iu.prototype.ValueTypeName="number";Du=class extends Cr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)ii.slerpFlat(r,0,o,c-a,o,c,l);return r}},ic=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Du(this.times,this.values,this.getValueSize(),e)}};ic.prototype.ValueTypeName="quaternion";ic.prototype.InterpolantFactoryMethodSmooth=void 0;Ir=class extends Hi{constructor(e,t,n){super(e,t,n)}};Ir.prototype.ValueTypeName="string";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=Ll;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;Lu=class extends Hi{constructor(e,t,n,i){super(e,t,n,i)}};Lu.prototype.ValueTypeName="vector";Nu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cx=new Nu,Fu=class{constructor(e){this.manager=e!==void 0?e:Cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Fu.DEFAULT_MATERIAL_NAME="__DEFAULT";sc=class extends Wn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},rc=class extends sc{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Np=new It,L_=new U,N_=new U,Uu=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ue(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new ue(1,1),this._viewportCount=1,this._viewports=[new $t(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;L_.setFromMatrixPosition(e.matrixWorld),t.position.copy(L_),N_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(N_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,i){Np.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Np,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=i?i.z/r.x:1,a=i?i.w/r.y:1,l=i?i.x/r.x:0,c=i?i.y/r.y:0;e.coordinateSystem===fa||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Np)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Qh=new U,jh=new ii,Ss=new U,oc=class extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=ji,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Qh,jh,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qh,jh,Ss.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Qh,jh,Ss),Ss.x===1&&Ss.y===1&&Ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qh,jh,Ss.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Tr=new U,F_=new ue,U_=new ue,pi=class extends oc{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fu*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(hp*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fu*2*Math.atan(Math.tan(hp*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z),Tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Tr.x,Tr.y).multiplyScalar(-e/Tr.z)}getViewSize(e,t){return this.getViewBounds(e,F_,U_),t.subVectors(U_,F_)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(hp*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ls=class extends oc{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Wp=class extends Uu{constructor(){super(new ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ba=class extends sc{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new Wp}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},la=-90,ca=1,Ta=class extends Wn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new pi(la,ca,e,t);i.layers=this.layers,this.add(i);let r=new pi(la,ca,e,t);r.layers=this.layers,this.add(r);let o=new pi(la,ca,e,t);o.layers=this.layers,this.add(o);let a=new pi(la,ca,e,t);a.layers=this.layers,this.add(a);let l=new pi(la,ca,e,t);l.layers=this.layers,this.add(l);let c=new pi(la,ca,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===ji)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===fa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=g,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,f,u),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ou=class extends pi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ac=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=O1.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};gm="\\[\\]\\.:\\/",B1=new RegExp("["+gm+"]","g"),_m="[^"+gm+"]",z1="[^"+gm.replace("\\.","")+"]",k1=/((?:WC+[\/:])*)/.source.replace("WC",_m),H1=/(WCOD+)?/.source.replace("WCOD",z1),V1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_m),G1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_m),W1=new RegExp("^"+k1+H1+V1+G1+"$"),X1=["material","materials","bones","map"],Xp=class{constructor(e,t,n){let i=n||jt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},jt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(B1,"")}static parseTrackName(e){let t=W1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);X1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){st("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;ot("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};jt.Composite=Xp;jt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};jt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};jt.prototype.GetterByBindingType=[jt.prototype._getValue_direct,jt.prototype._getValue_array,jt.prototype._getValue_arrayElement,jt.prototype._getValue_toArray];jt.prototype.SetterByBindingTypeAndVersioning=[[jt.prototype._setValue_direct,jt.prototype._setValue_direct_setNeedsUpdate,jt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_array,jt.prototype._setValue_array_setNeedsUpdate,jt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_arrayElement,jt.prototype._setValue_arrayElement_setNeedsUpdate,jt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[jt.prototype._setValue_fromArray,jt.prototype._setValue_fromArray_setNeedsUpdate,jt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];kR=new Float32Array(1),O_=new It,lc=class{constructor(e,t,n=0,i=1/0){this.ray=new _a(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ma,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ot("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return O_.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(O_),this}intersectObject(e,t=!0,n=[]){return qp(e,this,n,t),n.sort(B_),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)qp(e[i],this,n,t);return n.sort(B_),n}};bm=class bm{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};bm.prototype.isMatrix2=!0;Yp=bm;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?st("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function Kx(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Z1(s){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,h),a.onUploadCallback();let u;if(c instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=s.SHORT;else if(c instanceof Uint32Array)u=s.UNSIGNED_INT;else if(c instanceof Int32Array)u=s.INT;else if(c instanceof Int8Array)u=s.BYTE;else if(c instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let h=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,h);else{d.sort((u,p)=>u.start-p.start);let f=0;for(let u=1;u<d.length;u++){let p=d[f],g=d[u];g.start<=p.start+p.count+1?p.count=Math.max(p.count,g.start+g.count-p.start):(++f,d[f]=g)}d.length=f+1;for(let u=0,p=d.length;u<p;u++){let g=d[u];s.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function Cw(s,e,t,n,i,r){let o=new Ge(0),a=i===!0?0:1,l,c,h=null,d=0,f=null;function u(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){let y=v.backgroundBlurriness>0;S=e.get(S,y)}return S}function p(v){let S=!1,y=u(v);y===null?m(o,a):y&&y.isColor&&(m(y,1),S=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,S){let y=u(S);y&&y.isCubeTexture?(c===void 0&&(c=new pt(new mi(1,1,1),new en({name:"BackgroundCubeMaterial",uniforms:yo(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:Xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rw.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Qx),c.material.toneMapped=At.getTransfer(y.colorSpace)!==Ft,(h!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new pt(new ts(2,2),new en({name:"BackgroundMaterial",uniforms:yo(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:Dr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=At.getTransfer(y.colorSpace)!==Ft,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function m(v,S){v.getRGB(Af,mm(s)),t.buffers.color.setClear(Af.r,Af.g,Af.b,S,r)}function _(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,S=1){o.set(v),a=S,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(v){a=v,m(o,a)},render:p,addToRenderList:g,dispose:_}}function Pw(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(P,L,O,I,z){let W=!1,k=d(P,I,O,L);r!==k&&(r=k,c(r.object)),W=u(P,I,O,z),W&&p(P,I,O,z),z!==null&&e.update(z,s.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,y(P,L,O,I),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(z).buffer))}function l(){return s.createVertexArray()}function c(P){return s.bindVertexArray(P)}function h(P){return s.deleteVertexArray(P)}function d(P,L,O,I){let z=I.wireframe===!0,W=n[L.id];W===void 0&&(W={},n[L.id]=W);let k=P.isInstancedMesh===!0?P.id:0,K=W[k];K===void 0&&(K={},W[k]=K);let G=K[O.id];G===void 0&&(G={},K[O.id]=G);let C=G[z];return C===void 0&&(C=f(l()),G[z]=C),C}function f(P){let L=[],O=[],I=[];for(let z=0;z<t;z++)L[z]=0,O[z]=0,I[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:I,object:P,attributes:{},index:null}}function u(P,L,O,I){let z=r.attributes,W=L.attributes,k=0,K=O.getAttributes();for(let G in K)if(K[G].location>=0){let J=z[G],de=W[G];if(de===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(de=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(de=P.instanceColor)),J===void 0||J.attribute!==de||de&&J.data!==de.data)return!0;k++}return r.attributesNum!==k||r.index!==I}function p(P,L,O,I){let z={},W=L.attributes,k=0,K=O.getAttributes();for(let G in K)if(K[G].location>=0){let J=W[G];J===void 0&&(G==="instanceMatrix"&&P.instanceMatrix&&(J=P.instanceMatrix),G==="instanceColor"&&P.instanceColor&&(J=P.instanceColor));let de={};de.attribute=J,J&&J.data&&(de.data=J.data),z[G]=de,k++}r.attributes=z,r.attributesNum=k,r.index=I}function g(){let P=r.newAttributes;for(let L=0,O=P.length;L<O;L++)P[L]=0}function m(P){_(P,0)}function _(P,L){let O=r.newAttributes,I=r.enabledAttributes,z=r.attributeDivisors;O[P]=1,I[P]===0&&(s.enableVertexAttribArray(P),I[P]=1),z[P]!==L&&(s.vertexAttribDivisor(P,L),z[P]=L)}function v(){let P=r.newAttributes,L=r.enabledAttributes;for(let O=0,I=L.length;O<I;O++)L[O]!==P[O]&&(s.disableVertexAttribArray(O),L[O]=0)}function S(P,L,O,I,z,W,k){k===!0?s.vertexAttribIPointer(P,L,O,z,W):s.vertexAttribPointer(P,L,O,I,z,W)}function y(P,L,O,I){g();let z=I.attributes,W=O.getAttributes(),k=L.defaultAttributeValues;for(let K in W){let G=W[K];if(G.location>=0){let C=z[K];if(C===void 0&&(K==="instanceMatrix"&&P.instanceMatrix&&(C=P.instanceMatrix),K==="instanceColor"&&P.instanceColor&&(C=P.instanceColor)),C!==void 0){let J=C.normalized,de=C.itemSize,Pe=e.get(C);if(Pe===void 0)continue;let N=Pe.buffer,Q=Pe.type,se=Pe.bytesPerElement,ce=Q===s.INT||Q===s.UNSIGNED_INT||C.gpuType===Vu;if(C.isInterleavedBufferAttribute){let he=C.data,Re=he.isInterleavedBuffer===!0?he.stride:he.itemSize,et=C.offset;if(he.isInstancedInterleavedBuffer||he.isInstancedBufferAttribute){for(let Ue=0;Ue<G.locationSize;Ue++)_(G.location+Ue,he.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Ue=0;Ue<G.locationSize;Ue++)m(G.location+Ue);s.bindBuffer(s.ARRAY_BUFFER,N);for(let Ue=0;Ue<G.locationSize;Ue++)S(G.location+Ue,de/G.locationSize,Q,J,Re*se,(et+de/G.locationSize*Ue)*se,ce)}else{if(C.isInstancedBufferAttribute){for(let he=0;he<G.locationSize;he++)_(G.location+he,C.meshPerAttribute);P.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=C.meshPerAttribute*C.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);s.bindBuffer(s.ARRAY_BUFFER,N);for(let he=0;he<G.locationSize;he++)S(G.location+he,de/G.locationSize,Q,J,de*se,de/G.locationSize*he*se,ce)}}else if(k!==void 0){let J=k[K];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(G.location,J);break;case 3:s.vertexAttrib3fv(G.location,J);break;case 4:s.vertexAttrib4fv(G.location,J);break;default:s.vertexAttrib1fv(G.location,J)}}}}v()}function T(){A();for(let P in n){let L=n[P];for(let O in L){let I=L[O];for(let z in I){let W=I[z];for(let k in W)h(W[k].object),delete W[k];delete I[z]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let L=n[P.id];for(let O in L){let I=L[O];for(let z in I){let W=I[z];for(let k in W)h(W[k].object),delete W[k];delete I[z]}}delete n[P.id]}function x(P){for(let L in n){let O=n[L];for(let I in O){let z=O[I];if(z[P.id]===void 0)continue;let W=z[P.id];for(let k in W)h(W[k].object),delete W[k];delete z[P.id]}}}function M(P){for(let L in n){let O=n[L],I=P.isInstancedMesh===!0?P.id:0,z=O[I];if(z!==void 0){for(let W in z){let k=z[W];for(let K in k)h(k[K].object),delete k[K];delete z[W]}delete O[I],Object.keys(O).length===0&&delete n[L]}}}function A(){b(),o=!0,r!==i&&(r=i,c(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:A,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:m,disableUnusedAttributes:v}}function Iw(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(s.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let u=0;u<h;u++)f+=c[u];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Dw(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(x){return!(x!==Vi&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let M=x===Sn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Ei&&x!==ns&&!M&&n.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(st("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&st("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&st("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),_=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),S=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:g,maxCubemapSize:m,maxAttributes:_,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,maxSamples:T,samples:w}}function Lw(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Ti,a=new ut,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=h(d,f,0)},this.setState=function(d,f,u){let p=d.clippingPlanes,g=d.clipIntersection,m=d.clipShadows,_=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,S=v*4,y=_.clippingState||null;l.value=y,y=h(p,f,S,u);for(let T=0;T!==S;++T)y[T]=t[T];_.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(d,f,u,p){let g=d!==null?d.length:0,m=null;if(g!==0){if(m=l.value,p!==!0||m===null){let _=u+g*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(m===null||m.length<_)&&(m=new Float32Array(_));for(let S=0,y=u;S!==g;++S,y+=4)o.copy(d[S]).applyMatrix4(v,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function Ix(s,e,t){return new Ec(s,{minFilter:js,generateMipmaps:e,type:Sn,colorSpace:ho,depthBuffer:t})}function Ac(s,e,t){return new en({name:s,uniforms:e,vertexShader:St.cube_vert,fragmentShader:t,side:Xn,blending:Qs,depthTest:!1,depthWrite:!1})}function zw(){return Ac("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jx}u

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
	`)}function kw(){return Ac("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ev}},`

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
	`)}function Hw(){return Ac("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Fw}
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
	`)}function Dx(){return Ac("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Lx(){return Ac("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Vw(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,u=!1){return f==null?null:u?o(f):r(f)}function r(f){if(f&&f.isTexture){let u=f.mapping;if(u===zu||u===ku)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let g=new Ec(p.height);return g.fromEquirectangularTexture(s,f),e.set(f,g),f.addEventListener("dispose",c),a(g.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let u=f.mapping,p=u===zu||u===ku,g=u===xo||u===Aa;if(p||g){let m=t.get(f),_=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new Ia(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return p&&v&&v.height>0||g&&v&&l(v)?(n===null&&(n=new Ia(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function a(f,u){return u===zu?f.mapping=xo:u===ku&&(f.mapping=Aa),f}function l(f){let u=0,p=6;for(let g=0;g<p;g++)f[g]!==void 0&&u++;return u===p}function c(f){let u=f.target;u.removeEventListener("dispose",c);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function h(f){let u=f.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Gw(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&co("WebGLRenderer: "+n+" extension not supported."),i}}}function Ww(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let g=r.get(p);g&&(e.remove(g),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,g){return i[g.id]!==void 0||(g.addEventListener("dispose",a),i[g.id]=new WeakRef(g),o.register(g,g.id,g),t.memory.geometries++),g}function h(p){let g=p.attributes;for(let m in g)e.update(g[m],s.ARRAY_BUFFER)}function d(p){let g=p.index,m=p.attributes.position,_=0;if(m===void 0)return;let v=g!==null?g.array.length:m.array.length/3-1,S=m.count>=65535?zl:Bl,y=new S(Math.ceil(v/3)*6,1),T=y.array;if(g!==null){let x=g.array;_=g.version;for(let M=0,A=0;M<v;M+=3){let b=x[M+0],P=x[M+1],L=x[M+2];T[A++]=b,T[A++]=P,T[A++]=P,T[A++]=L,T[A++]=L,T[A++]=b}}else{_=m.version;for(let x=0,M=0;x<v;x+=3){let A=x+0,b=x+1,P=x+2;T[M++]=A,T[M++]=b,T[M++]=b,T[M++]=P,T[M++]=P,T[M++]=A}}y.version=_;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){let g=r.get(p);if(g){let m=p.index;m!==null&&g.version<m.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in i){let g=i[p].deref();g!==void 0&&l(g)}}return{get:c,update:h,getWireframeAttribute:f,dispose:u}}function Xw(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,u){u!==0&&(s.drawElementsInstanced(n,f,r,d*o,u),t.update(f,n,u))}function h(d,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,u);let g=0;for(let m=0;m<u;m++)g+=f[m];t.update(g,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function qw(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:ot("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Yw(s,e,t){let n=new WeakMap,i=new $t;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==d){let A=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let u=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],v=a.morphAttributes.color||[],S=0;u===!0&&(S=1),p===!0&&(S=2),g===!0&&(S=3);let y=a.attributes.position.count*S,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*d),x=new Ul(w,y,T,d);x.type=ns,x.needsUpdate=!0;let M=S*4;for(let b=0;b<d;b++){let P=m[b],L=_[b],O=v[b],I=y*T*4*b;for(let z=0;z<P.count;z++){let W=z*M;u===!0&&(i.fromBufferAttribute(P,z),w[I+W+0]=i.x,w[I+W+1]=i.y,w[I+W+2]=i.z,w[I+W+3]=0),p===!0&&(i.fromBufferAttribute(L,z),w[I+W+4]=i.x,w[I+W+5]=i.y,w[I+W+6]=i.z,w[I+W+7]=0),g===!0&&(i.fromBufferAttribute(O,z),w[I+W+8]=i.x,w[I+W+9]=i.y,w[I+W+10]=i.z,w[I+W+11]=O.itemSize===4?i.w:1)}}f={count:d,texture:x,size:new ue(y,T)},n.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let u=0;for(let g=0;g<c.length;g++)u+=c[g];let p=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Zw(s,e,t,n,i){let r=new WeakMap;function o(c){let h=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return f}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function $w(s,e,t,n,i,r){let o=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new sn;h.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new yt([0,2,0,0,2,0],2));let d=new Ma({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new pt(h,d),u=new ls(-1,1,1,-1,0,1),p=null,g=null,m=!1,_,v=null,S=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let x=0;x<S.length;x++){let M=S[x];M.setSize&&M.setSize(T,w)}},this.setEffects=function(T){S=T,y=S.length>0&&S[0].isRenderPass===!0;let w=o.width,x=o.height;S.length>0&&a===null&&(a=new fn(w,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}),l=new fn(w,x,{type:Sn,depthBuffer:!1,stencilBuffer:!1}));let M=i===!0&&S.some(A=>A.needsDepthTexture===!0);M!==(o.depthTexture!==null)&&(M===!0&&c===null&&(c=new $s(w,x),r===!0&&(c.format=er,c.type=vo)),o.dispose(),o.depthTexture=M?c:null,o.resolveDepthBuffer=M,o.storeMultisampledDepthBuffer=M);for(let A=0;A<S.length;A++){let b=S[A];b.setSize&&b.setSize(w,x),M&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===Ts&&S.length===0)return!1;if(v=w,w!==null){let x=w.width,M=w.height;(o.width!==x||o.height!==M)&&this.setSize(x,M)}return y===!1&&T.setRenderTarget(o),_=T.toneMapping,T.toneMapping=Ts,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=_,m=!0;let x=o,M=a;for(let A=0;A<S.length;A++){let b=S[A];b.enabled!==!1&&(b.render(T,M,x,w),b.needsSwap!==!1&&(x=M,M=M===a?l:a))}if(p!==T.outputColorSpace||g!==T.toneMapping){p=T.outputColorSpace,g=T.toneMapping,d.defines={},At.getTransfer(p)===Ft&&(d.defines.SRGB_TRANSFER="");let A=Jw[g];A&&(d.defines[A]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(v),T.render(f,u),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}function La(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Nx[i];if(r===void 0&&(r=new Float32Array(i),Nx[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Dn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ln(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Cf(s,e){let t=Fx[e];t===void 0&&(t=new Int32Array(e),Fx[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Kw(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Qw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2fv(this.addr,e),Ln(t,e)}}function jw(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Dn(t,e))return;s.uniform3fv(this.addr,e),Ln(t,e)}}function eE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4fv(this.addr,e),Ln(t,e)}}function tE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,n))return;Bx.set(n),s.uniformMatrix2fv(this.addr,!1,Bx),Ln(t,n)}}function nE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,n))return;Ox.set(n),s.uniformMatrix3fv(this.addr,!1,Ox),Ln(t,n)}}function iE(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Dn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ln(t,e)}else{if(Dn(t,n))return;Ux.set(n),s.uniformMatrix4fv(this.addr,!1,Ux),Ln(t,n)}}function sE(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function rE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2iv(this.addr,e),Ln(t,e)}}function oE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3iv(this.addr,e),Ln(t,e)}}function aE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4iv(this.addr,e),Ln(t,e)}}function lE(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function cE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Dn(t,e))return;s.uniform2uiv(this.addr,e),Ln(t,e)}}function hE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Dn(t,e))return;s.uniform3uiv(this.addr,e),Ln(t,e)}}function uE(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Dn(t,e))return;s.uniform4uiv(this.addr,e),Ln(t,e)}}function Pf(s){return s.version===0&&(s.compareFunction=cm,s.needsUpdate=!0),s}function fE(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=Pf(nv):r=tv,t.setTexture2D(e||r,i)}function dE(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||rv,i)}function pE(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=Pf(iv):r=ov,t.setTextureCube(e||r,i)}function mE(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||sv,i)}function gE(s){switch(s){case 5126:return Kw;case 35664:return Qw;case 35665:return jw;case 35666:return eE;case 35674:return tE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return sE;case 35667:case 35671:return rE;case 35668:case 35672:return oE;case 35669:case 35673:return aE;case 5125:return lE;case 36294:return cE;case 36295:return hE;case 36296:return uE;case 35678:case 36198:case 36298:case 36306:case 35682:return fE;case 35679:case 36299:case 36307:return dE;case 35680:case 36300:case 36308:case 36293:return pE;case 36289:case 36303:case 36311:case 36292:return mE}}function _E(s,e){s.uniform1fv(this.addr,e)}function xE(s,e){let t=La(e,this.size,2);s.uniform2fv(this.addr,t)}function vE(s,e){let t=La(e,this.size,3);s.uniform3fv(this.addr,t)}function yE(s,e){let t=La(e,this.size,4);s.uniform4fv(this.addr,t)}function SE(s,e){let t=La(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ME(s,e){let t=La(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function bE(s,e){let t=La(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function TE(s,e){s.uniform1iv(this.addr,e)}function wE(s,e){s.uniform2iv(this.addr,e)}function EE(s,e){s.uniform3iv(this.addr,e)}function AE(s,e){s.uniform4iv(this.addr,e)}function RE(s,e){s.uniform1uiv(this.addr,e)}function CE(s,e){s.uniform2uiv(this.addr,e)}function PE(s,e){s.uniform3uiv(this.addr,e)}function IE(s,e){s.uniform4uiv(this.addr,e)}function DE(s,e,t){let n=this.cache,i=e.length,r=Cf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=Pf(nv):o=tv;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function LE(s,e,t){let n=this.cache,i=e.length,r=Cf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||rv,r[o])}function NE(s,e,t){let n=this.cache,i=e.length,r=Cf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=Pf(iv):o=ov;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function FE(s,e,t){let n=this.cache,i=e.length,r=Cf(t,i);Dn(n,r)||(s.uniform1iv(this.addr,r),Ln(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||sv,r[o])}function UE(s){switch(s){case 5126:return _E;case 35664:return xE;case 35665:return vE;case 35666:return yE;case 35674:return SE;case 35675:return ME;case 35676:return bE;case 5124:case 35670:return TE;case 35667:case 35671:return wE;case 35668:case 35672:return EE;case 35669:case 35673:return AE;case 5125:return RE;case 36294:return CE;case 36295:return PE;case 36296:return IE;case 35678:case 36198:case 36298:case 36306:case 35682:return DE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return NE;case 36289:case 36303:case 36311:case 36292:return FE}}function zx(s,e){s.seq.push(e),s.map[e.id]=e}function OE(s,e,t){let n=s.name,i=n.length;for(wm.lastIndex=0;;){let r=wm.exec(n),o=wm.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){zx(t,c===void 0?new Am(a,s,e):new Rm(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Cm(a),zx(t,d)),t=d}}}function kx(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function kE(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function HE(s){At._getMatrix(Hx,At.workingColorSpace,s);let e=`mat3( ${Hx.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(s)){case Nl:return[e,"LinearTransferOETF"];case Ft:return[e,"sRGBTransferOETF"];default:return st("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Vx(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+kE(s.getShaderSource(e),a)}else return r}function VE(s,e){let t=HE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function WE(s,e){let t=GE[e];return t===void 0?(st("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function XE(){At.getLuminanceCoefficients(Rf);let s=Rf.x.toFixed(4),e=Rf.y.toFixed(4),t=Rf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wc).join(`
`)}function YE(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ZE(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function wc(s){return s!==""}function Gx(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wx(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Pm(s){return s.replace(JE,$E)}function $E(s,e){let t=St[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pm(t)}function Xx(s){return s.replace(KE,QE)}function QE(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function qx(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function eA(s){return jE[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function nA(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":tA[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function sA(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":iA[s.combine]||"ENVMAP_BLENDING_NONE"}function rA(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=eA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nA(t),d=sA(t),f=qE(t),u=YE(r),p=i.createProgram(),g,m,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(wc).join(`
`),g.length>0&&(g+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(wc).join(`
`),m.length>0&&(m+=`
`)):(g=[qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wc).join(`
`),m=[qx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?St.tonemapping_pars_fragment:"",t.toneMapping!==Ts?WE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",St.colorspace_pars_fragment,VE("linearToOutputTexel",t.outputColorSpace),XE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wc).join(`
`)),o=Pm(o),o=Gx(o,t),o=Wx(o,t),a=Pm(a),a=Gx(a,t),a=Wx(a,t),o=Xx(o),a=Xx(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,m=["#define varying in",t.glslVersion===um?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===um?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=_+g+o,S=_+m+a,y=kx(i,i.VERTEX_SHADER,v),T=kx(i,i.FRAGMENT_SHADER,S);i.attachShader(p,y),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(b){if(s.debug.checkShaderErrors){let P=i.getProgramInfoLog(p)||"",L=i.getShaderInfoLog(y)||"",O=i.getShaderInfoLog(T)||"",I=P.trim(),z=L.trim(),W=O.trim(),k=!0,K=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(k=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,T);else{let G=Vx(i,y,"vertex"),C=Vx(i,T,"fragment");ot("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+I+`
`+G+`
`+C)}else I!==""?st("WebGLProgram: Program Info Log:",I):(z===""||W==="")&&(K=!1);K&&(b.diagnostics={runnable:k,programLog:I,vertexShader:{log:z,prefix:g},fragmentShader:{log:W,prefix:m}})}i.deleteShader(y),i.deleteShader(T),x=new Pa(i,p),M=ZE(i,p)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=i.getProgramParameter(p,BE)),A},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zE++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function aA(s){return s===Lr||s===Mc||s===bc}function lA(s,e,t,n,i,r){let o=new ma,a=new Im,l=new Set,c=[],h=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,M,A,b,P,L){let O=b.fog,I=P.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||z,W),K=f[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&st("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let C=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,J=C!==void 0?C.length:0,de=0;I.morphAttributes.position!==void 0&&(de=1),I.morphAttributes.normal!==void 0&&(de=2),I.morphAttributes.color!==void 0&&(de=3);let Pe,N,Q,se;if(K){let oe=Es[K];Pe=oe.vertexShader,N=oe.fragmentShader}else{Pe=x.vertexShader,N=x.fragmentShader;let oe=a.getVertexShaderStage(x),ke=a.getFragmentShaderStage(x);a.update(x,oe,ke),Q=oe.id,se=ke.id}let ce=s.getRenderTarget(),he=s.state.buffers.depth.getReversed(),Re=P.isInstancedMesh===!0,et=P.isBatchedMesh===!0,Ue=!!x.map,Ve=!!x.matcap,Le=!!k,j=Le&&k.isPMREMTexture===!0,pe=!!x.aoMap,xe=!!x.lightMap,V=!!x.bumpMap&&x.wireframe===!1,Te=!!x.normalMap,Qe=!!x.displacementMap,Oe=!!x.emissiveMap,ze=!!x.metalnessMap,rt=!!x.roughnessMap,at=x.anisotropy>0,H=x.clearcoat>0,mt=x.diffuseRoughness>0,it=x.dispersion>0,Ke=x.retroreflectivity>0,ye=x.iridescence>0,Mt=x.sheen>0,Xe=x.transmission>0,tt=at&&!!x.anisotropyMap,D=H&&!!x.clearcoatMap,E=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,me=mt&&!!x.diffuseRoughnessMap,le=ye&&!!x.iridescenceMap,be=ye&&!!x.iridescenceThicknessMap,Ee=Mt&&!!x.sheenColorMap,Y=Mt&&!!x.sheenRoughnessMap,re=!!x.specularMap,Se=!!x.specularColorMap,F=!!x.specularIntensityMap,ie=Xe&&!!x.transmissionMap,te=Xe&&!!x.thicknessMap,Ce=!!x.gradientMap,ge=!!x.alphaMap,Ae=x.alphaTest>0,ve=!!x.alphaHash,fe=!!x.extensions,ee=Ts;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(ee=s.toneMapping);let ae=j?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ie={shaderID:K,shaderType:x.type,shaderName:x.name,vertexShader:Pe,fragmentShader:N,defines:x.defines,customVertexShaderID:Q,customFragmentShaderID:se,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:et,batchingColor:et&&P._colorsTexture!==null,instancing:Re,instancingColor:Re&&P.instanceColor!==null,instancingMorph:Re&&P.morphTexture!==null,outputColorSpace:ce===null?s.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:Ve,envMap:Le,envMapMode:Le&&k.mapping,envMapPMREM:j,envMapMaxLod:j?ae.length-1:null,envMapSize:j?ae[0].width:null,aoMap:pe,lightMap:xe,bumpMap:V,normalMap:Te,displacementMap:Qe,emissiveMap:Oe,normalMapObjectSpace:Te&&x.normalMapType===hx,normalMapTangentSpace:Te&&x.normalMapType===Ef,packedNormalMap:Te&&x.normalMapType===Ef&&aA(x.normalMap.format),metalnessMap:ze,roughnessMap:rt,anisotropy:at,anisotropyMap:tt,clearcoat:H,clearcoatMap:D,clearcoatNormalMap:E,clearcoatRoughnessMap:X,diffuseRoughness:mt,diffuseRoughnessMap:me,dispersion:it,retroreflection:Ke,iridescence:ye,iridescenceMap:le,iridescenceThicknessMap:be,sheen:Mt,sheenColorMap:Ee,sheenRoughnessMap:Y,specularMap:re,specularColorMap:Se,specularIntensityMap:F,transmission:Xe,transmissionMap:ie,thicknessMap:te,gradientMap:Ce,opaque:x.transparent===!1&&x.blending===Ea&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Ae,alphaHash:ve,combine:x.combine,mapUv:Ue&&u(x.map.channel),aoMapUv:pe&&u(x.aoMap.channel),lightMapUv:xe&&u(x.lightMap.channel),bumpMapUv:V&&u(x.bumpMap.channel),normalMapUv:Te&&u(x.normalMap.channel),displacementMapUv:Qe&&u(x.displacementMap.channel),emissiveMapUv:Oe&&u(x.emissiveMap.channel),metalnessMapUv:ze&&u(x.metalnessMap.channel),roughnessMapUv:rt&&u(x.roughnessMap.channel),anisotropyMapUv:tt&&u(x.anisotropyMap.channel),clearcoatMapUv:D&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:me&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:le&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:be&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:Y&&u(x.sheenRoughnessMap.channel),specularMapUv:re&&u(x.specularMap.channel),specularColorMapUv:Se&&u(x.specularColorMap.channel),specularIntensityMapUv:F&&u(x.specularIntensityMap.channel),transmissionMapUv:ie&&u(x.transmissionMap.channel),thicknessMapUv:te&&u(x.thicknessMap.channel),alphaMapUv:ge&&u(x.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(Te||at),vertexNormals:!!I.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!I.attributes.uv&&(Ue||ge),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||I.attributes.normal===void 0&&Te===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:he,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:de,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:L.filter(oe=>oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&A.length>0,shadowMapType:s.shadowMap.type,toneMapping:ee,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&At.getTransfer(x.map.colorSpace)===Ft,decodeVideoTextureEmissive:Oe&&x.emissiveMap.isVideoTexture===!0&&At.getTransfer(x.emissiveMap.colorSpace)===Ft,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===wi,flipSided:x.side===Xn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:fe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(fe&&x.extensions.multiDraw===!0||et)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function g(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let A in x.defines)M.push(A),M.push(x.defines[A]);return x.isRawShaderMaterial===!1&&(m(M,x),_(M,x),M.push(s.outputColorSpace)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbes),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function _(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function v(x){let M=f[x.type],A;if(M){let b=Es[M];A=tr.clone(b.uniforms)}else A=x.uniforms;return A}function S(x,M){let A=h.get(M);return A!==void 0?++A.usedTimes:(A=new rA(s,M,x,i),c.push(A),h.set(M,A)),A}function y(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:v,acquireProgram:S,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function cA(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function hA(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Yx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Zx(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let u=0;return f.isInstancedMesh&&(u+=2),f.isSkinnedMesh&&(u+=1),u}function a(f,u,p,g,m,_){let v=s[e];return v===void 0?(v={id:f.id,object:f,geometry:u,material:p,materialVariant:o(f),groupOrder:g,renderOrder:f.renderOrder,z:m,group:_},s[e]=v):(v.id=f.id,v.object=f,v.geometry=u,v.material=p,v.materialVariant=o(f),v.groupOrder=g,v.renderOrder=f.renderOrder,v.z=m,v.group=_),e++,v}function l(f,u,p,g,m,_,v){v.reversedDepth===!0&&(m=-m);let S=a(f,u,p,g,m,_);p.transmission>0?n.push(S):p.transparent===!0?i.push(S):t.push(S)}function c(f,u,p,g,m,_){let v=a(f,u,p,g,m,_);p.transmission>0?n.unshift(v):p.transparent===!0?i.unshift(v):t.unshift(v)}function h(f,u){t.length>1&&t.sort(f||hA),n.length>1&&n.sort(u||Yx),i.length>1&&i.sort(u||Yx)}function d(){for(let f=e,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:h}}function uA(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Zx,s.set(n,[o])):i>=r.length?(o=new Zx,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function fA(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new U,color:new Ge};break;case"SpotLight":t={position:new U,direction:new U,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new U,halfWidth:new U,halfHeight:new U};break}return s[e.id]=t,t}}}function dA(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function mA(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function gA(s){let e=new fA,t=dA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let i=new U,r=new It,o=new It;function a(c){let h=0,d=0,f=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,p=0,g=0,m=0,_=0,v=0,S=0,y=0,T=0,w=0,x=0,M=0,A=0,b=0;c.sort(mA);for(let L=0,O=c.length;L<O;L++){let I=c[L],z=I.color,W=I.intensity,k=I.distance,K=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===Lr?K=I.shadow.map.texture:K=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=z.r*W,d+=z.g*W,f+=z.b*W;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],W);b++}else if(I.isSunLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,J=t.get(I);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize.copy(C.mapSize).multiply(C.getFrameExtents()),n.sunShadow[p]=J,n.sunShadowMap[p]=K;let de=C.getViewportCount();for(let Pe=0;Pe<de;Pe++)n.sunShadowMatrix[g+Pe]=C.getMatrix(Pe),n.sunShadowCascade[g+Pe]=C._cascadeData[Pe];g+=de,p++}n.sun[u]=G,u++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let C=I.shadow,J=t.get(I);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,n.directionalShadow[m]=J,n.directionalShadowMap[m]=K,n.directionalShadowMatrix[m]=I.shadow.matrix,T++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(z).multiplyScalar(W),G.distance=k,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[v]=G;let C=I.shadow;if(I.map&&(n.spotLightMap[M]=I.map,M++,C.updateMatrices(I),I.castShadow&&A++),n.spotLightMatrix[v]=C.matrix,I.castShadow){let J=t.get(I);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,n.spotShadow[v]=J,n.spotShadowMap[v]=K,x++}v++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(z).multiplyScalar(W),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[S]=G,S++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let C=I.shadow,J=t.get(I);J.shadowIntensity=C.intensity,J.shadowBias=C.bias,J.shadowNormalBias=C.normalBias,J.shadowRadius=C.radius,J.shadowMapSize=C.mapSize,J.shadowCameraNear=C.camera.near,J.shadowCameraFar=C.camera.far,n.pointShadow[_]=J,n.pointShadowMap[_]=K,n.pointShadowMatrix[_]=I.shadow.matrix,w++}n.point[_]=G,_++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(W),G.groundColor.copy(I.groundColor).multiplyScalar(W),n.hemi[y]=G,y++}}S>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;let P=n.hash;(P.sunLength!==u||P.directionalLength!==m||P.pointLength!==_||P.spotLength!==v||P.rectAreaLength!==S||P.hemiLength!==y||P.numSunShadows!==p||P.numDirectionalShadows!==T||P.numPointShadows!==w||P.numSpotShadows!==x||P.numSpotMaps!==M||P.numLightProbes!==b)&&(n.sun.length=u,n.directional.length=m,n.spot.length=v,n.rectArea.length=S,n.point.length=_,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-A,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,P.sunLength=u,P.directionalLength=m,P.pointLength=_,P.spotLength=v,P.rectAreaLength=S,P.hemiLength=y,P.numSunShadows=p,P.numDirectionalShadows=T,P.numPointShadows=w,P.numSpotShadows=x,P.numSpotMaps=M,P.numLightProbes=b,n.version=pA++)}function l(c,h){let d=0,f=0,u=0,p=0,g=0,m=0,_=h.matrixWorldInverse;for(let v=0,S=c.length;v<S;v++){let y=c[v];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),d++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(_),p++}else if(y.isRectAreaLight){let T=n.rectArea[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(y.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(_),u++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(_),m++}}}return{setup:a,setupView:l,state:n}}function Jx(s){let e=new gA(s),t=[],n=[],i=[];function r(d){h.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function _A(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new Jx(s),e.set(i,[a])):r>=o.length?(a=new Jx(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function MA(s,e,t){let n=new Ar,i=new ue,r=new ue,o=new $t,a=new Tu,l=new wu,c={},h=t.maxTextureSize,d={[Dr]:Xn,[Xn]:Dr,[wi]:wi},f=new en({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:xA,fragmentShader:vA}),u=f.clone();u.defines.HORIZONTAL_PASS=1;let p=new sn;p.setAttribute("position",new zi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cc;let _=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===H_&&(st("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cc);let A=s.getRenderTarget(),b=s.getActiveCubeFace(),P=s.getActiveMipmapLevel(),L=s.state;L.setBlending(Qs),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=_!==this.type;O&&x.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(z=>z.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,z=w.length;I<z;I++){let W=w[I],k=W.shadow;if(k===void 0){st("WebGLShadowMap:",W,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let K=k.getFrameExtents();i.multiply(K),r.copy(k.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/K.x),i.x=r.x*K.x,k.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/K.y),i.y=r.y*K.y,k.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||O===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===wa){if(W.isPointLight){st("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new fn(i.x,i.y,{format:Lr,type:Sn,minFilter:An,magFilter:An,generateMipmaps:!1}),k.map.texture.name=W.name+".shadowMap",k.map.depthTexture=new $s(i.x,i.y,ns),k.map.depthTexture.name=W.name+".shadowMapDepth",k.map.depthTexture.format=Xs,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn}else W.isPointLight?(k.map=new Ec(i.x),k.map.depthTexture=new Xl(i.x,cs)):(k.map=new fn(i.x,i.y),k.map.depthTexture=new $s(i.x,i.y,cs)),k.map.depthTexture.name=W.name+".shadowMap",k.map.depthTexture.format=Xs,this.type===cc?(k.map.depthTexture.compareFunction=G?lm:am,k.map.depthTexture.minFilter=An,k.map.depthTexture.magFilter=An):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Bn,k.map.depthTexture.magFilter=Bn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==i.x||k.map.height!==i.y)&&k.map.setSize(i.x,i.y);let C=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();W.isPointLight!==!0&&k.updateMatrices(W,M);let J=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:M.layers;for(let de=0;de<C;de++){let Pe=k.getCamera(de);if(W.isPointLight){let N=k.camera,Q=k.matrix,se=W.distance||N.far;se!==N.far&&(N.far=se,N.updateProjectionMatrix()),Tc.setFromMatrixPosition(W.matrixWorld),N.position.copy(Tc),Em.copy(N.position),Em.add(yA[de]),N.up.copy(SA[de]),N.lookAt(Em),N.updateMatrixWorld(),Q.makeTranslation(-Tc.x,-Tc.y,-Tc.z),$x.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),k._frustum.setFromProjectionMatrix($x,N.coordinateSystem,N.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)s.setRenderTarget(k.map,de),s.clear();else{de===0&&(s.setRenderTarget(k.map),s.clear());let N=k.getViewport(de);o.set(r.x*N.x,r.y*N.y,r.x*N.z,r.y*N.w),L.viewport(o)}n=k.getFrustum(de),y(x,M,Pe,W,J,this.type)}k.isPointLightShadow!==!0&&this.type===wa&&v(k,M),k.needsUpdate=!1}_=this.type,m.needsUpdate=!1,s.setRenderTarget(A,b,P)};function v(w,x){let M=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new fn(i.x,i.y,{format:Lr,type:Sn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(x,null,M,f,g,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(x,null,M,u,g,null)}function S(w,x,M,A){let b=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=M.isPointLight===!0?l:a,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=b.uuid,O=x.uuid,I=c[L];I===void 0&&(I={},c[L]=I);let z=I[O];z===void 0&&(z=b.clone(),I[O]=z,x.addEventListener("dispose",T)),b=z}if(b.visible=x.visible,b.wireframe=x.wireframe,A===wa?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:d[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let L=s.properties.get(b);L.light=M}return b}function y(w,x,M,A,b,P){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===wa)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let I=e.update(w),z=w.material;if(Array.isArray(z)){let W=I.groups;for(let k=0,K=W.length;k<K;k++){let G=W[k],C=z[G.materialIndex];if(C&&C.visible){let J=S(w,C,A,P);w.onBeforeShadow(s,w,x,M,I,J,G),s.renderBufferDirect(M,null,I,J,w,G),w.onAfterShadow(s,w,x,M,I,J,G)}}}else if(z.visible){let W=S(w,z,A,P);w.onBeforeShadow(s,w,x,M,I,W,null),s.renderBufferDirect(M,null,I,W,w,null),w.onAfterShadow(s,w,x,M,I,W,null)}}let O=w.children;for(let I=0,z=O.length;I<z;I++)y(O[I],x,M,A,b,P)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let A=c[M],b=w.target.uuid;b in A&&(A[b].dispose(),delete A[b])}}}function bA(s,e){function t(){let F=!1,ie=new $t,te=null,Ce=new $t(0,0,0,0);return{setMask:function(ge){te!==ge&&!F&&(s.colorMask(ge,ge,ge,ge),te=ge)},setLocked:function(ge){F=ge},setClear:function(ge,Ae,ve,fe,ee){ee===!0&&(ge*=fe,Ae*=fe,ve*=fe),ie.set(ge,Ae,ve,fe),Ce.equals(ie)===!1&&(s.clearColor(ge,Ae,ve,fe),Ce.copy(ie))},reset:function(){F=!1,te=null,Ce.set(-1,0,0,0)}}}function n(){let F=!1,ie=!1,te=null,Ce=null,ge=null;return{setReversed:function(Ae){if(ie!==Ae){let ve=e.get("EXT_clip_control");Ae?ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.ZERO_TO_ONE_EXT):ve.clipControlEXT(ve.LOWER_LEFT_EXT,ve.NEGATIVE_ONE_TO_ONE_EXT),ie=Ae;let fe=ge;ge=null,this.setClear(fe)}},getReversed:function(){return ie},setTest:function(Ae){Ae?he(s.DEPTH_TEST):Re(s.DEPTH_TEST)},setMask:function(Ae){te!==Ae&&!F&&(s.depthMask(Ae),te=Ae)},setFunc:function(Ae){if(ie&&(Ae=Sx[Ae]),Ce!==Ae){switch(Ae){case nu:s.depthFunc(s.NEVER);break;case iu:s.depthFunc(s.ALWAYS);break;case su:s.depthFunc(s.LESS);break;case ua:s.depthFunc(s.LEQUAL);break;case ru:s.depthFunc(s.EQUAL);break;case ou:s.depthFunc(s.GEQUAL);break;case au:s.depthFunc(s.GREATER);break;case lu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Ce=Ae}},setLocked:function(Ae){F=Ae},setClear:function(Ae){ge!==Ae&&(ge=Ae,ie&&(Ae=1-Ae),s.clearDepth(Ae))},reset:function(){F=!1,te=null,Ce=null,ge=null,ie=!1}}}function i(){let F=!1,ie=null,te=null,Ce=null,ge=null,Ae=null,ve=null,fe=null,ee=null;return{setTest:function(ae){F||(ae?he(s.STENCIL_TEST):Re(s.STENCIL_TEST))},setMask:function(ae){ie!==ae&&!F&&(s.stencilMask(ae),ie=ae)},setFunc:function(ae,Ie,oe){(te!==ae||Ce!==Ie||ge!==oe)&&(s.stencilFunc(ae,Ie,oe),te=ae,Ce=Ie,ge=oe)},setOp:function(ae,Ie,oe){(Ae!==ae||ve!==Ie||fe!==oe)&&(s.stencilOp(ae,Ie,oe),Ae=ae,ve=Ie,fe=oe)},setLocked:function(ae){F=ae},setClear:function(ae){ee!==ae&&(s.clearStencil(ae),ee=ae)},reset:function(){F=!1,ie=null,te=null,Ce=null,ge=null,Ae=null,ve=null,fe=null,ee=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,h={},d={},f={},u=new WeakMap,p=[],g=null,m=!1,_=null,v=null,S=null,y=null,T=null,w=null,x=null,M=new Ge(0,0,0),A=0,b=!1,P=null,L=null,O=null,I=null,z=null,W=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,K=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=K>=1):G.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=K>=2);let C=null,J={},de=s.getParameter(s.SCISSOR_BOX),Pe=s.getParameter(s.VIEWPORT),N=new $t().fromArray(de),Q=new $t().fromArray(Pe);function se(F,ie,te,Ce){let ge=new Uint8Array(4),Ae=s.createTexture();s.bindTexture(F,Ae),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ve=0;ve<te;ve++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ie,0,s.RGBA,1,1,Ce,0,s.RGBA,s.UNSIGNED_BYTE,ge):s.texImage2D(ie+ve,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ge);return Ae}let ce={};ce[s.TEXTURE_2D]=se(s.TEXTURE_2D,s.TEXTURE_2D,1),ce[s.TEXTURE_CUBE_MAP]=se(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[s.TEXTURE_2D_ARRAY]=se(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ce[s.TEXTURE_3D]=se(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),he(s.DEPTH_TEST),o.setFunc(ua),V(!1),Te(Zp),he(s.CULL_FACE),pe(Qs);function he(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Re(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function et(F,ie){return f[F]!==ie?(s.bindFramebuffer(F,ie),f[F]=ie,F===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ie),F===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ie),!0):!1}function Ue(F,ie){let te=p,Ce=!1;if(F){te=u.get(ie),te===void 0&&(te=[],u.set(ie,te));let ge=F.textures;if(te.length!==ge.length||te[0]!==s.COLOR_ATTACHMENT0){for(let Ae=0,ve=ge.length;Ae<ve;Ae++)te[Ae]=s.COLOR_ATTACHMENT0+Ae;te.length=ge.length,Ce=!0}}else te[0]!==s.BACK&&(te[0]=s.BACK,Ce=!0);Ce&&s.drawBuffers(te)}function Ve(F){return g!==F?(s.useProgram(F),g=F,!0):!1}let Le={[go]:s.FUNC_ADD,[G_]:s.FUNC_SUBTRACT,[W_]:s.FUNC_REVERSE_SUBTRACT};Le[X_]=s.MIN,Le[q_]=s.MAX;let j={[Y_]:s.ZERO,[Z_]:s.ONE,[J_]:s.SRC_COLOR,[Kp]:s.SRC_ALPHA,[tx]:s.SRC_ALPHA_SATURATE,[j_]:s.DST_COLOR,[K_]:s.DST_ALPHA,[$_]:s.ONE_MINUS_SRC_COLOR,[Qp]:s.ONE_MINUS_SRC_ALPHA,[ex]:s.ONE_MINUS_DST_COLOR,[Q_]:s.ONE_MINUS_DST_ALPHA,[nx]:s.CONSTANT_COLOR,[ix]:s.ONE_MINUS_CONSTANT_COLOR,[sx]:s.CONSTANT_ALPHA,[rx]:s.ONE_MINUS_CONSTANT_ALPHA};function pe(F,ie,te,Ce,ge,Ae,ve,fe,ee,ae){if(F===Qs){m===!0&&(Re(s.BLEND),m=!1);return}if(m===!1&&(he(s.BLEND),m=!0),F!==V_){if(F!==_||ae!==b){if((v!==go||T!==go)&&(s.blendEquation(s.FUNC_ADD),v=go,T=go),ae)switch(F){case Ea:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hc:s.blendFunc(s.ONE,s.ONE);break;case Jp:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case $p:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:ot("WebGLState: Invalid blending: ",F);break}else switch(F){case Ea:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case hc:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Jp:ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $p:ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ot("WebGLState: Invalid blending: ",F);break}S=null,y=null,w=null,x=null,M.set(0,0,0),A=0,_=F,b=ae}return}ge=ge||ie,Ae=Ae||te,ve=ve||Ce,(ie!==v||ge!==T)&&(s.blendEquationSeparate(Le[ie],Le[ge]),v=ie,T=ge),(te!==S||Ce!==y||Ae!==w||ve!==x)&&(s.blendFuncSeparate(j[te],j[Ce],j[Ae],j[ve]),S=te,y=Ce,w=Ae,x=ve),(fe.equals(M)===!1||ee!==A)&&(s.blendColor(fe.r,fe.g,fe.b,ee),M.copy(fe),A=ee),_=F,b=!1}function xe(F,ie){F.side===wi?Re(s.CULL_FACE):he(s.CULL_FACE);let te=F.side===Xn;ie&&(te=!te),V(te),F.blending===Ea&&F.transparent===!1?pe(Qs):pe(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ce=F.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Oe(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?he(s.SAMPLE_ALPHA_TO_COVERAGE):Re(s.SAMPLE_ALPHA_TO_COVERAGE)}function V(F){P!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),P=F)}function Te(F){F!==z_?(he(s.CULL_FACE),F!==L&&(F===Zp?s.cullFace(s.BACK):F===k_?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Re(s.CULL_FACE),L=F}function Qe(F){F!==O&&(k&&s.lineWidth(F),O=F)}function Oe(F,ie,te){F?(he(s.POLYGON_OFFSET_FILL),(I!==ie||z!==te)&&(I=ie,z=te,o.getReversed()&&(ie=-ie,te=-te),s.polygonOffset(ie,te))):Re(s.POLYGON_OFFSET_FILL)}function ze(F){F?he(s.SCISSOR_TEST):Re(s.SCISSOR_TEST)}function rt(F){F===void 0&&(F=s.TEXTURE0+W-1),C!==F&&(s.activeTexture(F),C=F)}function at(F,ie,te){te===void 0&&(C===null?te=s.TEXTURE0+W-1:te=C);let Ce=J[te];Ce===void 0&&(Ce={type:void 0,texture:void 0},J[te]=Ce),(Ce.type!==F||Ce.texture!==ie)&&(C!==te&&(s.activeTexture(te),C=te),s.bindTexture(F,ie||ce[F]),Ce.type=F,Ce.texture=ie)}function H(){let F=J[C];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function mt(){try{s.compressedTexImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function it(){try{s.compressedTexImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function Ke(){try{s.texSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function ye(){try{s.texSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function Mt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function Xe(){try{s.compressedTexSubImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function tt(){try{s.texStorage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function D(){try{s.texStorage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function E(){try{s.texImage2D(...arguments)}catch(F){ot("WebGLState:",F)}}function X(){try{s.texImage3D(...arguments)}catch(F){ot("WebGLState:",F)}}function me(F){return d[F]!==void 0?d[F]:s.getParameter(F)}function le(F,ie){d[F]!==ie&&(s.pixelStorei(F,ie),d[F]=ie)}function be(F){N.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),N.copy(F))}function Ee(F){Q.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Q.copy(F))}function Y(F,ie){let te=c.get(ie);te===void 0&&(te=new WeakMap,c.set(ie,te));let Ce=te.get(F);Ce===void 0&&(Ce=s.getUniformBlockIndex(ie,F.name),s.uniformBlockBinding(ie,Ce,Ce),te.set(F,Ce))}function re(F,ie,te){let ge=c.get(ie).get(F);l[ge]!==te&&(s.bindBufferBase(s.UNIFORM_BUFFER,ge,te),l[ge]=te)}function Se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},C=null,J={},f={},l={},u=new WeakMap,p=[],g=null,m=!1,_=null,v=null,S=null,y=null,T=null,w=null,x=null,M=new Ge(0,0,0),A=0,b=!1,P=null,L=null,O=null,I=null,z=null,N.set(0,0,s.canvas.width,s.canvas.height),Q.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:he,disable:Re,bindFramebuffer:et,drawBuffers:Ue,useProgram:Ve,setBlending:pe,setMaterial:xe,setFlipSided:V,setCullFace:Te,setLineWidth:Qe,setPolygonOffset:Oe,setScissorTest:ze,activeTexture:rt,bindTexture:at,unbindTexture:H,compressedTexImage2D:mt,compressedTexImage3D:it,texImage2D:E,texImage3D:X,pixelStorei:le,getParameter:me,updateUBOMapping:Y,uniformBlockBinding:re,texStorage2D:tt,texStorage3D:D,texSubImage2D:Ke,texSubImage3D:ye,compressedTexSubImage2D:Mt,compressedTexSubImage3D:Xe,scissor:be,viewport:Ee,reset:Se}}function TA(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,d=new Set,f,u=new WeakMap,p=new Set,g=new FinalizationRegistry(D=>p.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,E){return m?new OffscreenCanvas(D,E):Fl("canvas")}function v(D,E,X){let me=1,le=tt(D);if((le.width>X||le.height>X)&&(me=X/Math.max(le.width,le.height)),me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let be=Math.floor(me*le.width),Ee=Math.floor(me*le.height);f===void 0&&(f=_(be,Ee));let Y=E?_(be,Ee):f;return Y.width=be,Y.height=Ee,Y.getContext("2d").drawImage(D,0,0,be,Ee),st("WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+be+"x"+Ee+")."),Y}else return"data"in D&&st("WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),D;return D}function S(D){return D.generateMipmaps}function y(D){s.generateMipmap(D)}function T(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(D,E,X,me,le,be=!1){if(D!==null){if(s[D]!==void 0)return s[D];st("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ee;me&&(Ee=e.get("EXT_texture_norm16"),Ee||st("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Y=E;if(E===s.RED&&(X===s.FLOAT&&(Y=s.R32F),X===s.HALF_FLOAT&&(Y=s.R16F),X===s.UNSIGNED_BYTE&&(Y=s.R8),X===s.UNSIGNED_SHORT&&Ee&&(Y=Ee.R16_EXT),X===s.SHORT&&Ee&&(Y=Ee.R16_SNORM_EXT)),E===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.R8UI),X===s.UNSIGNED_SHORT&&(Y=s.R16UI),X===s.UNSIGNED_INT&&(Y=s.R32UI),X===s.BYTE&&(Y=s.R8I),X===s.SHORT&&(Y=s.R16I),X===s.INT&&(Y=s.R32I)),E===s.RG&&(X===s.FLOAT&&(Y=s.RG32F),X===s.HALF_FLOAT&&(Y=s.RG16F),X===s.UNSIGNED_BYTE&&(Y=s.RG8),X===s.UNSIGNED_SHORT&&Ee&&(Y=Ee.RG16_EXT),X===s.SHORT&&Ee&&(Y=Ee.RG16_SNORM_EXT)),E===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RG8UI),X===s.UNSIGNED_SHORT&&(Y=s.RG16UI),X===s.UNSIGNED_INT&&(Y=s.RG32UI),X===s.BYTE&&(Y=s.RG8I),X===s.SHORT&&(Y=s.RG16I),X===s.INT&&(Y=s.RG32I)),E===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGB8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGB16UI),X===s.UNSIGNED_INT&&(Y=s.RGB32UI),X===s.BYTE&&(Y=s.RGB8I),X===s.SHORT&&(Y=s.RGB16I),X===s.INT&&(Y=s.RGB32I)),E===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(Y=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(Y=s.RGBA16UI),X===s.UNSIGNED_INT&&(Y=s.RGBA32UI),X===s.BYTE&&(Y=s.RGBA8I),X===s.SHORT&&(Y=s.RGBA16I),X===s.INT&&(Y=s.RGBA32I)),E===s.RGB&&(X===s.UNSIGNED_SHORT&&Ee&&(Y=Ee.RGB16_EXT),X===s.SHORT&&Ee&&(Y=Ee.RGB16_SNORM_EXT),X===s.UNSIGNED_INT_5_9_9_9_REV&&(Y=s.RGB9_E5),X===s.UNSIGNED_INT_10F_11F_11F_REV&&(Y=s.R11F_G11F_B10F)),E===s.RGBA){let re=be?Nl:At.getTransfer(le);X===s.FLOAT&&(Y=s.RGBA32F),X===s.HALF_FLOAT&&(Y=s.RGBA16F),X===s.UNSIGNED_BYTE&&(Y=re===Ft?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT&&Ee&&(Y=Ee.RGBA16_EXT),X===s.SHORT&&Ee&&(Y=Ee.RGBA16_SNORM_EXT),X===s.UNSIGNED_SHORT_4_4_4_4&&(Y=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(Y=s.RGB5_A1)}return(Y===s.R16F||Y===s.R32F||Y===s.RG16F||Y===s.RG32F||Y===s.RGBA16F||Y===s.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(D,E){let X;return D?E===null||E===cs||E===vo?X=s.DEPTH24_STENCIL8:E===ns?X=s.DEPTH32F_STENCIL8:E===Ra&&(X=s.DEPTH24_STENCIL8,st("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===cs||E===vo?X=s.DEPTH_COMPONENT24:E===ns?X=s.DEPTH_COMPONENT32F:E===Ra&&(X=s.DEPTH_COMPONENT16),X}function M(D,E){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Bn&&D.minFilter!==An?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function A(D){let E=new WeakRef(D);n.get(D).__ref=E,p.add(E),g.register(D,E,E)}function b(D){let E=n.get(D).__ref;E!==void 0&&(p.delete(E),g.unregister(E))}function P(D){O(D.target)}function L(D){I(D.target)}function O(D){D.removeEventListener("dispose",P),b(D),W(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&d.delete(D)}function I(D){D.removeEventListener("dispose",L),b(D),K(D)}function z(){for(let D of p){let E=D.deref();E!==void 0&&(E.isRenderTarget===!0?I(E):O(E))}p.clear(),d.clear()}function W(D){let E=n.get(D);if(E.__webglInit===void 0)return;let X=D.source,me=u.get(X);if(me){let le=me[E.__cacheKey];le.usedTimes--,le.usedTimes===0&&k(D),Object.keys(me).length===0&&u.delete(X)}n.remove(D)}function k(D){let E=n.get(D);s.deleteTexture(E.__webglTexture);let X=D.source,me=u.get(X);delete me[E.__cacheKey],o.memory.textures--}function K(D){let E=n.get(D);E.__depthDisposeCallback&&E.__depthDisposeCallback();let X=D.depthTexture;if(X&&X.renderTarget===D&&O(X),D.isWebGLCubeRenderTarget)for(let le=0;le<6;le++){if(Array.isArray(E.__webglFramebuffer[le]))for(let be=0;be<E.__webglFramebuffer[le].length;be++)s.deleteFramebuffer(E.__webglFramebuffer[le][be]);else s.deleteFramebuffer(E.__webglFramebuffer[le]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[le])}else{if(Array.isArray(E.__webglFramebuffer))for(let le=0;le<E.__webglFramebuffer.length;le++)s.deleteFramebuffer(E.__webglFramebuffer[le]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let le=0;le<E.__webglColorRenderbuffer.length;le++)E.__webglColorRenderbuffer[le]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[le]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let me=D.textures;for(let le=0,be=me.length;le<be;le++){let Ee=n.get(me[le]);Ee.__webglTexture&&(s.deleteTexture(Ee.__webglTexture),o.memory.textures--),n.remove(me[le])}n.remove(D)}let G=0;function C(){G=0}function J(){return G}function de(D){G=D}function Pe(){let D=G;return D>=i.maxTextures&&st("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+i.maxTextures),G+=1,D}function N(D){let E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.mipmapsAutoUpdate),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function Q(D,E){let X=n.get(D);if(D.isVideoTexture&&Mt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){let me=D.image;if(me===null)st("WebGLRenderer: Texture marked for update but no image data found.");else if(me.complete===!1)st("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(X,D,E);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+E)}function se(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){xe(X,D,E);return}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+E)}function ce(D,E){let X=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){xe(X,D,E);return}t.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+E)}function he(D,E){let X=n.get(D);if(D.version>0&&X.__version!==D.version){V(X,D,E);return}t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+E)}let Re={[cu]:s.REPEAT,[Bi]:s.CLAMP_TO_EDGE,[hu]:s.MIRRORED_REPEAT},et={[Bn]:s.NEAREST,[lx]:s.NEAREST_MIPMAP_NEAREST,[_c]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Hu]:s.LINEAR_MIPMAP_NEAREST,[js]:s.LINEAR_MIPMAP_LINEAR},Ue={[fx]:s.NEVER,[cm]:s.ALWAYS,[dx]:s.LESS,[am]:s.LEQUAL,[px]:s.EQUAL,[lm]:s.GEQUAL,[mx]:s.GREATER,[gx]:s.NOTEQUAL};function Ve(D,E){if(E.type===ns&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===An||E.magFilter===Hu||E.magFilter===_c||E.magFilter===js||E.minFilter===An||E.minFilter===Hu||E.minFilter===_c||E.minFilter===js)&&st("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,Re[E.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,Re[E.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,Re[E.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,et[E.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,et[E.minFilter]),E.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Ue[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Bn||E.minFilter!==_c&&E.minFilter!==js||E.type===ns&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");s.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Le(D,E){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",P),A(E));let me=E.source,le=u.get(me);le===void 0&&(le={},u.set(me,le));let be=N(E);if(be!==D.__cacheKey){le[be]===void 0&&(le[be]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),le[be].usedTimes++;let Ee=le[D.__cacheKey];Ee!==void 0&&(le[D.__cacheKey].usedTimes--,Ee.usedTimes===0&&k(E)),D.__cacheKey=be,D.__webglTexture=le[be].texture}return X}function j(D,E,X){return Math.floor(Math.floor(D/X)/E)}function pe(D,E,X,me){let be=D.updateRanges;if(be.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,E.width,E.height,X,me,E.data);else{be.sort((F,ie)=>F.start-ie.start);let Ee=0;for(let F=1;F<be.length;F++){let ie=be[Ee],te=be[F],Ce=ie.start+ie.count,ge=j(te.start,E.width,4),Ae=j(ie.start,E.width,4);te.start<=Ce+1&&ge===Ae&&j(te.start+te.count-1,E.width,4)===ge?ie.count=Math.max(ie.count,te.start+te.count-ie.start):(++Ee,be[Ee]=te)}be.length=Ee+1;let Y=t.getParameter(s.UNPACK_ROW_LENGTH),re=t.getParameter(s.UNPACK_SKIP_PIXELS),Se=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,E.width);for(let F=0,ie=be.length;F<ie;F++){let te=be[F],Ce=Math.floor(te.start/4),ge=Math.ceil(te.count/4),Ae=Ce%E.width,ve=Math.floor(Ce/E.width),fe=ge,ee=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,Ae),t.pixelStorei(s.UNPACK_SKIP_ROWS,ve),t.texSubImage2D(s.TEXTURE_2D,0,Ae,ve,fe,ee,X,me,E.data)}D.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,Y),t.pixelStorei(s.UNPACK_SKIP_PIXELS,re),t.pixelStorei(s.UNPACK_SKIP_ROWS,Se)}}function xe(D,E,X){let me=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(me=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(me=s.TEXTURE_3D);let le=Le(D,E),be=E.source;t.bindTexture(me,D.__webglTexture,s.TEXTURE0+X);let Ee=n.get(be);if(be.version!==Ee.__version||le===!0){if(t.activeTexture(s.TEXTURE0+X),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let ee=At.getPrimaries(At.workingColorSpace),ae=E.colorSpace===hs?null:At.getPrimaries(E.colorSpace),Ie=E.colorSpace===hs||ee===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment);let re=v(E.image,!1,i.maxTextureSize);re=Xe(E,re);let Se=r.convert(E.format,E.colorSpace),F=r.convert(E.type),ie=w(E.internalFormat,Se,F,E.normalized,E.colorSpace,E.isVideoTexture);Ve(me,E);let te,Ce=E.mipmaps,ge=E.isVideoTexture!==!0,Ae=Ee.__version===void 0||le===!0,ve=be.dataReady,fe=M(E,re);if(E.isDepthTexture)ie=x(E.format===er,E.type),Ae&&(ge?t.texStorage2D(s.TEXTURE_2D,1,ie,re.width,re.height):t.texImage2D(s.TEXTURE_2D,0,ie,re.width,re.height,0,Se,F,null));else if(E.isDataTexture)if(Ce.length>0){ge&&Ae&&t.texStorage2D(s.TEXTURE_2D,fe,ie,Ce[0].width,Ce[0].height);for(let ee=0,ae=Ce.length;ee<ae;ee++)te=Ce[ee],ge?ve&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,te.width,te.height,Se,F,te.data):t.texImage2D(s.TEXTURE_2D,ee,ie,te.width,te.height,0,Se,F,te.data);E.generateMipmaps=!1}else ge?(Ae&&t.texStorage2D(s.TEXTURE_2D,fe,ie,re.width,re.height),ve&&pe(E,re,Se,F)):t.texImage2D(s.TEXTURE_2D,0,ie,re.width,re.height,0,Se,F,re.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ge&&Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ie,Ce[0].width,Ce[0].height,re.depth);for(let ee=0,ae=Ce.length;ee<ae;ee++)if(te=Ce[ee],E.format!==Vi)if(Se!==null)if(ge){if(ve)if(E.layerUpdates.size>0){let Ie=xm(te.width,te.height,E.format,E.type);for(let oe of E.layerUpdates){let ke=te.data.subarray(oe*Ie/te.data.BYTES_PER_ELEMENT,(oe+1)*Ie/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,oe,te.width,te.height,1,Se,ke)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,te.width,te.height,re.depth,Se,te.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ee,ie,te.width,te.height,re.depth,0,te.data,0,0);else st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?ve&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ee,0,0,0,te.width,te.height,re.depth,Se,F,te.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ee,ie,te.width,te.height,re.depth,0,Se,F,te.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ge&&Ae&&t.texStorage2D(s.TEXTURE_2D,fe,ie,Ce[0].width,Ce[0].height);for(let ee=0,ae=Ce.length;ee<ae;ee++)te=Ce[ee],E.format!==Vi?Se!==null?ge?ve&&t.compressedTexSubImage2D(s.TEXTURE_2D,ee,0,0,te.width,te.height,Se,te.data):t.compressedTexImage2D(s.TEXTURE_2D,ee,ie,te.width,te.height,0,te.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?ve&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,te.width,te.height,Se,F,te.data):t.texImage2D(s.TEXTURE_2D,ee,ie,te.width,te.height,0,Se,F,te.data)}else if(E.isDataArrayTexture)if(ge){if(Ae&&t.texStorage3D(s.TEXTURE_2D_ARRAY,fe,ie,re.width,re.height,re.depth),ve)if(E.layerUpdates.size>0){let ee=xm(re.width,re.height,E.format,E.type);for(let ae of E.layerUpdates){let Ie=re.data.subarray(ae*ee/re.data.BYTES_PER_ELEMENT,(ae+1)*ee/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,re.width,re.height,1,Se,F,Ie)}E.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,F,re.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,ie,re.width,re.height,re.depth,0,Se,F,re.data);else if(E.isData3DTexture)ge?(Ae&&t.texStorage3D(s.TEXTURE_3D,fe,ie,re.width,re.height,re.depth),ve&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,F,re.data)):t.texImage3D(s.TEXTURE_3D,0,ie,re.width,re.height,re.depth,0,Se,F,re.data);else if(E.isFramebufferTexture){if(Ae)if(ge)t.texStorage2D(s.TEXTURE_2D,fe,ie,re.width,re.height);else{let ee=re.width,ae=re.height;for(let Ie=0;Ie<fe;Ie++)t.texImage2D(s.TEXTURE_2D,Ie,ie,ee,ae,0,Se,F,null),ee>>=1,ae>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in s){let ee=s.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),re.parentNode!==ee){ee.appendChild(re),d.add(E),ee.onpaint=ae=>{let Ie=ae.changedElements;for(let oe of d)Ie.includes(oe.image)&&(oe.needsUpdate=!0)},ee.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,re);else{let Ie=s.RGBA,oe=s.RGBA,ke=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Ie,oe,ke,re)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ce.length>0){if(ge&&Ae){let ee=tt(Ce[0]);t.texStorage2D(s.TEXTURE_2D,fe,ie,ee.width,ee.height)}for(let ee=0,ae=Ce.length;ee<ae;ee++)te=Ce[ee],ge?ve&&t.texSubImage2D(s.TEXTURE_2D,ee,0,0,Se,F,te):t.texImage2D(s.TEXTURE_2D,ee,ie,Se,F,te);E.generateMipmaps=!1}else if(ge){if(Ae){let ee=tt(re);t.texStorage2D(s.TEXTURE_2D,fe,ie,ee.width,ee.height)}ve&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Se,F,re)}else t.texImage2D(s.TEXTURE_2D,0,ie,Se,F,re);S(E)&&E.mipmapsAutoUpdate===!0&&y(me),Ee.__version=be.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function V(D,E,X){if(E.image.length!==6)return;let me=Le(D,E),le=E.source;t.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+X);let be=n.get(le);if(le.version!==be.__version||me===!0){t.activeTexture(s.TEXTURE0+X);let Ee=At.getPrimaries(At.workingColorSpace),Y=E.colorSpace===hs?null:At.getPrimaries(E.colorSpace),re=E.colorSpace===hs||Ee===Y?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let Se=E.isCompressedTexture||E.image[0].isCompressedTexture,F=E.image[0]&&E.image[0].isDataTexture,ie=[];for(let oe=0;oe<6;oe++)!Se&&!F?ie[oe]=v(E.image[oe],!0,i.maxCubemapSize):ie[oe]=F?E.image[oe].image:E.image[oe],ie[oe]=Xe(E,ie[oe]);let te=ie[0],Ce=r.convert(E.format,E.colorSpace),ge=r.convert(E.type),Ae=w(E.internalFormat,Ce,ge,E.normalized,E.colorSpace),ve=E.isVideoTexture!==!0,fe=be.__version===void 0||me===!0,ee=le.dataReady,ae=M(E,te);Ve(s.TEXTURE_CUBE_MAP,E);let Ie;if(E.isDepthTexture){if(Ae=x(E.format===er,E.type),fe)if(ve)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Ae,te.width,te.height);else for(let oe=0;oe<6;oe++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ae,te.width,te.height,0,Ce,ge,null)}else if(Se){ve&&fe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ae,te.width,te.height);for(let oe=0;oe<6;oe++){Ie=ie[oe].mipmaps;for(let ke=0;ke<Ie.length;ke++){let gt=Ie[ke];E.format!==Vi?Ce!==null?ve?ee&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,gt.width,gt.height,Ce,gt.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,Ae,gt.width,gt.height,0,gt.data):st("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ve?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,0,0,gt.width,gt.height,Ce,ge,gt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke,Ae,gt.width,gt.height,0,Ce,ge,gt.data)}}}else{if(Ie=E.mipmaps,ve&&fe){Ie.length>0&&ae++;let oe=tt(ie[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,Ae,oe.width,oe.height)}for(let oe=0;oe<6;oe++)if(F){ve?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,ie[oe].width,ie[oe].height,Ce,ge,ie[oe].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ae,ie[oe].width,ie[oe].height,0,Ce,ge,ie[oe].data);for(let ke=0;ke<Ie.length;ke++){let nt=Ie[ke].image[oe].image;ve?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,nt.width,nt.height,Ce,ge,nt.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,Ae,nt.width,nt.height,0,Ce,ge,nt.data)}}else{ve?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,0,0,Ce,ge,ie[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,Ae,Ce,ge,ie[oe]);for(let ke=0;ke<Ie.length;ke++){let gt=Ie[ke];ve?ee&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,0,0,Ce,ge,gt.image[oe]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ke+1,Ae,Ce,ge,gt.image[oe])}}}S(E)&&E.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),be.__version=le.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function Te(D,E,X,me,le,be){let Ee=r.convert(X.format,X.colorSpace),Y=r.convert(X.type),re=w(X.internalFormat,Ee,Y,X.normalized,X.colorSpace),Se=n.get(E),F=n.get(X);if(F.__renderTarget=E,!Se.__hasExternalTextures){let ie=Math.max(1,E.width>>be),te=Math.max(1,E.height>>be);le===s.TEXTURE_3D||le===s.TEXTURE_2D_ARRAY?t.texImage3D(le,be,re,ie,te,E.depth,0,Ee,Y,null):t.texImage2D(le,be,re,ie,te,0,Ee,Y,null)}t.bindFramebuffer(s.FRAMEBUFFER,D),ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,me,le,F.__webglTexture,0,Ke(E)):(le===s.TEXTURE_2D||le>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,me,le,F.__webglTexture,be),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Qe(D,E,X){if(s.bindRenderbuffer(s.RENDERBUFFER,D),E.depthBuffer){let me=E.depthTexture,le=me&&me.isDepthTexture?me.type:null,be=x(E.stencilBuffer,le),Ee=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke(E),be,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke(E),be,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,be,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ee,s.RENDERBUFFER,D)}else{let me=E.textures;for(let le=0;le<me.length;le++){let be=me[le],Ee=r.convert(be.format,be.colorSpace),Y=r.convert(be.type),re=w(be.internalFormat,Ee,Y,be.normalized,be.colorSpace);ye(E)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ke(E),re,E.width,E.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ke(E),re,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,re,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Oe(D,E,X){let me=E.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let le=n.get(E.depthTexture);le.__renderTarget=E;let be=me?E.depthTexture.image[0]:E.depthTexture.image;(!le.__webglTexture||be.width!==E.width||be.height!==E.height)&&(be.width=E.width,be.height=E.height,E.depthTexture.needsUpdate=!0),me?he(E.depthTexture,0):Q(E.depthTexture,0);let Ee=le.__webglTexture,Y=Ke(E),re=me?s.TEXTURE_CUBE_MAP_POSITIVE_X+X:s.TEXTURE_2D,Se=E.depthTexture.format===er?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xs)ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,re,Ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,Se,re,Ee,0);else if(E.depthTexture.format===er)ye(E)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Se,re,Ee,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,Se,re,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ze(D){let E=n.get(D),X=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){let me=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),me){let le=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,me.removeEventListener("dispose",le)};me.addEventListener("dispose",le),E.__depthDisposeCallback=le}E.__boundDepthTexture=me}if(D.depthTexture&&!E.__autoAllocateDepthBuffer)if(X)for(let me=0;me<6;me++)Oe(E.__webglFramebuffer[me],D,me);else D.texture.mipmaps.length>0?Oe(E.__webglFramebuffer[0],D,0):Oe(E.__webglFramebuffer,D,0);else if(X){E.__webglDepthbuffer=[];for(let me=0;me<6;me++)if(t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[me]),E.__webglDepthbuffer[me]===void 0)E.__webglDepthbuffer[me]=s.createRenderbuffer(),Qe(E.__webglDepthbuffer[me],D,!1);else{let le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer[me];s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,be)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),Qe(E.__webglDepthbuffer,D,!1);else{let le=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,be=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,be),s.framebufferRenderbuffer(s.FRAMEBUFFER,le,s.RENDERBUFFER,be)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(D,E,X){let me=n.get(D);E!==void 0&&Te(me.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&ze(D)}function at(D){let E=D.texture,X=n.get(D),me=n.get(E);D.addEventListener("dispose",L),A(D);let le=D.textures,be=D.isWebGLCubeRenderTarget===!0,Ee=le.length>1;if(Ee||(me.__webglTexture===void 0&&(me.__webglTexture=s.createTexture()),me.__version=E.version,o.memory.textures++),be){X.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0){X.__webglFramebuffer[Y]=[];for(let re=0;re<E.mipmaps.length;re++)X.__webglFramebuffer[Y][re]=s.createFramebuffer()}else X.__webglFramebuffer[Y]=s.createFramebuffer()}else{if(E.mipmaps.length>0){X.__webglFramebuffer=[];for(let Y=0;Y<E.mipmaps.length;Y++)X.__webglFramebuffer[Y]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Ee)for(let Y=0,re=le.length;Y<re;Y++){let Se=n.get(le[Y]);Se.__webglTexture===void 0&&(Se.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&ye(D)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Y=0;Y<le.length;Y++){let re=le[Y];X.__webglColorRenderbuffer[Y]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[Y]);let Se=r.convert(re.format,re.colorSpace),F=r.convert(re.type),ie=w(re.internalFormat,Se,F,re.normalized,re.colorSpace,D.isXRRenderTarget===!0),te=Ke(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,te,ie,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Y,s.RENDERBUFFER,X.__webglColorRenderbuffer[Y])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),Qe(X.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(be){t.bindTexture(s.TEXTURE_CUBE_MAP,me.__webglTexture),Ve(s.TEXTURE_CUBE_MAP,E);for(let Y=0;Y<6;Y++)if(E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Te(X.__webglFramebuffer[Y][re],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,re);else Te(X.__webglFramebuffer[Y],D,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);S(E)?y(s.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let Y=0,re=le.length;Y<re;Y++){let Se=le[Y],F=n.get(Se),ie=s.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ie=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ie,F.__webglTexture),Ve(ie,Se),Te(X.__webglFramebuffer,D,Se,s.COLOR_ATTACHMENT0+Y,ie,0),S(Se)&&y(ie)}t.unbindTexture()}else{let Y=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Y=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Y,me.__webglTexture),Ve(Y,E),E.mipmaps.length>0)for(let re=0;re<E.mipmaps.length;re++)Te(X.__webglFramebuffer[re],D,E,s.COLOR_ATTACHMENT0,Y,re);else Te(X.__webglFramebuffer,D,E,s.COLOR_ATTACHMENT0,Y,0);S(E)?y(Y):E.mipmaps.length>0&&s.texParameteri(Y,s.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&ze(D)}function H(D){let E=D.textures;for(let X=0,me=E.length;X<me;X++){let le=E[X];if(S(le)&&le.mipmapsAutoUpdate===!0){let be=T(D),Ee=n.get(le).__webglTexture;t.bindTexture(be,Ee),y(be),t.unbindTexture()}}}let mt=[];function it(D){if(D.samples>0){if(ye(D)===!1){let E=D.textures,X=D.width,me=D.height,le=s.COLOR_BUFFER_BIT,be=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ee=n.get(D),Y=E.length>1;if(Y)for(let Se=0;Se<E.length;Se++)t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Se=0;Se<E.length;Se++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(le|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(le|=s.STENCIL_BUFFER_BIT)),Y){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let F=n.get(E[Se]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,F,0)}s.blitFramebuffer(0,0,X,me,0,0,X,me,le,s.NEAREST),l===!0&&(mt.length=0,mt.push(s.COLOR_ATTACHMENT0+Se),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&mt.push(be),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,mt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Y)for(let Se=0;Se<E.length;Se++){t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,Ee.__webglColorRenderbuffer[Se]);let F=n.get(E[Se]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ee.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,F,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let E=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Ke(D){return Math.min(i.maxSamples,D.samples)}function ye(D){let E=n.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Mt(D){let E=o.render.frame;h.get(D)!==E&&(h.set(D,E),D.update())}function Xe(D,E){let X=D.colorSpace,me=D.format,le=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==ho&&X!==hs&&(At.getTransfer(X)===Ft?(me!==Vi||le!==Ei)&&st("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ot("WebGLTextures: Unsupported texture color space:",X)),E}function tt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=Pe,this.resetTextureUnits=C,this.getTextureUnits=J,this.setTextureUnits=de,this.setTexture2D=Q,this.setTexture2DArray=se,this.setTexture3D=ce,this.setTextureCube=he,this.rebindTextures=rt,this.setupRenderTarget=at,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=ze,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=ye,this.dispose=z}function wA(s,e){function t(n,i=hs){let r,o=At.getTransfer(i);if(n===Ei)return s.UNSIGNED_BYTE;if(n===Gu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Wu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===im)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===sm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===tm)return s.BYTE;if(n===nm)return s.SHORT;if(n===Ra)return s.UNSIGNED_SHORT;if(n===Vu)return s.INT;if(n===cs)return s.UNSIGNED_INT;if(n===ns)return s.FLOAT;if(n===Sn)return s.HALF_FLOAT;if(n===rm)return s.ALPHA;if(n===om)return s.RGB;if(n===Vi)return s.RGBA;if(n===Xs)return s.DEPTH_COMPONENT;if(n===er)return s.DEPTH_STENCIL;if(n===Xu)return s.RED;if(n===qu)return s.RED_INTEGER;if(n===Lr)return s.RG;if(n===Yu)return s.RG_INTEGER;if(n===Zu)return s.RGBA_INTEGER;if(n===xc||n===vc||n===yc||n===Sc)if(o===Ft)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Sc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ju||n===$u||n===Ku||n===Qu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ju)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===$u)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ku)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ju||n===ef||n===tf||n===nf||n===sf||n===Mc||n===rf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ju||n===ef)return o===Ft?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===tf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===nf)return r.COMPRESSED_R11_EAC;if(n===sf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Mc)return r.COMPRESSED_RG11_EAC;if(n===rf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===of||n===af||n===lf||n===cf||n===hf||n===uf||n===ff||n===df||n===pf||n===mf||n===gf||n===_f||n===xf||n===vf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===of)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===af)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===cf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ff)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===df)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===pf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===mf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===gf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_f)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===xf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===vf)return o===Ft?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yf||n===Sf||n===Mf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===yf)return o===Ft?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Sf)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bf||n===Tf||n===bc||n===wf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===bf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Tf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function CA(s,e){function t(m,_){m.matrixAutoUpdate===!0&&m.updateMatrix(),_.value.copy(m.matrix)}function n(m,_){_.color.getRGB(m.fogColor.value,mm(s)),_.isFog?(m.fogNear.value=_.near,m.fogFar.value=_.far):_.isFogExp2&&(m.fogDensity.value=_.density)}function i(m,_,v,S,y){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(m,_):_.isMeshLambertMaterial?(r(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(m,_),d(m,_)):_.isMeshPhongMaterial?(r(m,_),h(m,_),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(m,_),f(m,_),_.isMeshPhysicalMaterial&&u(m,_,y)):_.isMeshMatcapMaterial?(r(m,_),p(m,_)):_.isMeshDepthMaterial?r(m,_):_.isMeshDistanceMaterial?(r(m,_),g(m,_)):_.isMeshNormalMaterial?r(m,_):_.isLineBasicMaterial?(o(m,_),_.isLineDashedMaterial&&a(m,_)):_.isPointsMaterial?l(m,_,v,S):_.isSpriteMaterial?c(m,_):_.isShadowMaterial?(m.color.value.copy(_.color),m.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(m,_){m.opacity.value=_.opacity,_.color&&m.diffuse.value.copy(_.color),_.emissive&&m.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.bumpMap&&(m.bumpMap.value=_.bumpMap,t(_.bumpMap,m.bumpMapTransform),m.bumpScale.value=_.bumpScale,_.side===Xn&&(m.bumpScale.value*=-1)),_.normalMap&&(m.normalMap.value=_.normalMap,t(_.normalMap,m.normalMapTransform),m.normalScale.value.copy(_.normalScale),_.side===Xn&&m.normalScale.value.negate()),_.displacementMap&&(m.displacementMap.value=_.displacementMap,t(_.displacementMap,m.displacementMapTransform),m.displacementScale.value=_.displacementScale,m.displacementBias.value=_.displacementBias),_.emissiveMap&&(m.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,m.emissiveMapTransform)),_.specularMap&&(m.specularMap.value=_.specularMap,t(_.specularMap,m.specularMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest);let v=e.get(_),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(RA.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(av),m.reflectivity.value=_.reflectivity,m.ior.value=_.ior,m.refractionRatio.value=_.refractionRatio),_.lightMap&&(m.lightMap.value=_.lightMap,m.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,m.lightMapTransform)),_.aoMap&&(m.aoMap.value=_.aoMap,m.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,m.aoMapTransform))}function o(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform))}function a(m,_){m.dashSize.value=_.dashSize,m.totalSize.value=_.dashSize+_.gapSize,m.scale.value=_.scale}function l(m,_,v,S){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.size.value=_.size*v,m.scale.value=S*.5,_.map&&(m.map.value=_.map,t(_.map,m.uvTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function c(m,_){m.diffuse.value.copy(_.color),m.opacity.value=_.opacity,m.rotation.value=_.rotation,_.map&&(m.map.value=_.map,t(_.map,m.mapTransform)),_.alphaMap&&(m.alphaMap.value=_.alphaMap,t(_.alphaMap,m.alphaMapTransform)),_.alphaTest>0&&(m.alphaTest.value=_.alphaTest)}function h(m,_){m.specular.value.copy(_.specular),m.shininess.value=Math.max(_.shininess,1e-4)}function d(m,_){_.gradientMap&&(m.gradientMap.value=_.gradientMap)}function f(m,_){m.metalness.value=_.metalness,_.metalnessMap&&(m.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,m.metalnessMapTransform)),m.roughness.value=_.roughness,_.roughnessMap&&(m.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,m.roughnessMapTransform)),_.envMap&&(m.envMapIntensity.value=_.envMapIntensity)}function u(m,_,v){m.ior.value=_.ior,_.diffuseRoughness>0&&(m.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),_.sheen>0&&(m.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),m.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(m.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,m.sheenColorMapTransform)),_.sheenRoughnessMap&&(m.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,m.sheenRoughnessMapTransform))),_.clearcoat>0&&(m.clearcoat.value=_.clearcoat,m.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(m.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,m.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(m.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Xn&&m.clearcoatNormalScale.value.negate())),_.dispersion>0&&(m.dispersion.value=_.dispersion),_.retroreflectivity>0&&(m.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(m.iridescence.value=_.iridescence,m.iridescenceIOR.value=_.iridescenceIOR,m.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(m.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,m.iridescenceMapTransform)),_.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),_.transmission>0&&(m.transmission.value=_.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),_.transmissionMap&&(m.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,m.transmissionMapTransform)),m.thickness.value=_.thickness,_.thicknessMap&&(m.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=_.attenuationDistance,m.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(m.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(m.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=_.specularIntensity,m.specularColor.value.copy(_.specularColor),_.specularColorMap&&(m.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,m.specularColorMapTransform)),_.specularIntensityMap&&(m.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,_){_.matcap&&(m.matcap.value=_.matcap)}function g(m,_){let v=e.get(_).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function PA(s,e,t,n){let i={},r={};function o(v,S){let y=S.program;n.uniformBlockBinding(v,y,i[v.id])}function a(v,S){let y=i[v.id];y===void 0&&(p(v),y=l(v),i[v.id]=y,v.addEventListener("dispose",m));let T=S.program;n.updateUBOMapping(v,T);let w=e.render.frame;r[v.id]!==w&&(c(v),r[v.id]=w)}function l(v){let S=s.createBuffer(),y=v.__size,T=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,S),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),S}function c(v){let S=i[v.id],y=v.uniforms,T=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,S);for(let w=0,x=y.length;w<x;w++){let M=y[w];if(Array.isArray(M))for(let A=0,b=M.length;A<b;A++)h(M[A],w,A,T);else h(M,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(v,S,y,T){if(f(v,S,y,T)===!0){let w=v.__offset,x=v.value;if(Array.isArray(x)){let M=0;for(let A=0;A<x.length;A++){let b=x[A],P=g(b,!0);d(b,v.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,v.__data)}}function d(v,S,y){typeof v=="number"||typeof v=="boolean"?S[y]=v:v.isMatrix3?(S[y]=v.elements[0],S[y+1]=v.elements[1],S[y+2]=v.elements[2],S[y+3]=0,S[y+4]=v.elements[3],S[y+5]=v.elements[4],S[y+6]=v.elements[5],S[y+7]=0,S[y+8]=v.elements[6],S[y+9]=v.elements[7],S[y+10]=v.elements[8],S[y+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-y),y):v.toArray(S,y)}function f(v,S,y,T){let w=v.value,x=S+"_"+y;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let M=T[x],A=!1;for(let b=0;b<w.length;b++)u(w[b],M,b)===!0&&(A=!0);return A}return u(w,T,x)}function u(v,S,y){if(S[y]===void 0)return typeof v=="number"||typeof v=="boolean"?S[y]=v:ArrayBuffer.isView(v)?S[y]=v.slice():S[y]=v.clone(),!0;{let T=S[y];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return S[y]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(T.equals(v)===!1)return T.copy(v),!0}}return!1}function p(v){let S=v.uniforms,y=0,T=16;for(let x=0,M=S.length;x<M;x++){let A=Array.isArray(S[x])?S[x]:[S[x]];for(let b=0,P=A.length;b<P;b++){let L=A[b],O=Array.isArray(L.value)?L.value:[L.value],I=Array.isArray(S[x])||Array.isArray(L.value),z=y;for(let k=0,K=O.length;k<K;k++){let G=O[k],C=g(G,I),J=y%T,de=J%C.boundary,Pe=J+de;y+=de,Pe!==0&&T-Pe<C.storage&&(y+=T-Pe),k===0&&(z=y),y+=C.storage}let W=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new W((y-z)/Float32Array.BYTES_PER_ELEMENT),L.__offset=z}}let w=y%T;return w>0&&(y+=T-w),v.__size=y,v.__cache={},this}function g(v,S){let y={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(y.boundary=4,y.storage=4):v.isVector2?(y.boundary=8,y.storage=8):v.isVector3||v.isColor?(y.boundary=16,y.storage=12):v.isVector4?(y.boundary=16,y.storage=16):v.isMatrix3?(y.boundary=16,y.storage=48):v.isMatrix4?(y.boundary=16,y.storage=64):v.isTexture?st("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(y.boundary=16,y.storage=v.byteLength):st("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(v){let S=v.target;S.removeEventListener("dispose",m),s.deleteBuffer(i[S.id]),delete i[S.id],delete r[S.id]}function _(){for(let v in i)s.deleteBuffer(i[v]);i={},r={}}return{bind:o,update:a,dispose:_}}function DA(){return ws===null&&(ws=new kl(IA,16,16,Lr,Sn),ws.name="DFG_LUT",ws.minFilter=An,ws.magFilter=An,ws.wrapS=Bi,ws.wrapT=Bi,ws.generateMipmaps=!1,ws.needsUpdate=!0),ws}var J1,$1,K1,Q1,j1,eb,tb,nb,ib,sb,rb,ob,ab,lb,cb,hb,ub,fb,db,pb,mb,gb,_b,xb,vb,yb,Sb,Mb,bb,Tb,wb,Eb,Ab,Rb,Cb,Pb,Ib,Db,Lb,Nb,Fb,Ub,Ob,Bb,zb,kb,Hb,Vb,Gb,Wb,Xb,qb,Yb,Zb,Jb,$b,Kb,Qb,jb,eT,tT,nT,iT,sT,rT,oT,aT,lT,cT,hT,uT,fT,dT,pT,mT,gT,_T,xT,vT,yT,ST,MT,bT,TT,wT,ET,AT,RT,CT,PT,IT,DT,LT,NT,FT,UT,OT,BT,zT,kT,HT,VT,GT,WT,XT,qT,YT,ZT,JT,$T,KT,QT,jT,ew,tw,nw,iw,sw,rw,ow,aw,lw,cw,hw,uw,fw,dw,pw,mw,gw,_w,xw,vw,yw,Sw,Mw,bw,Tw,ww,Ew,Aw,St,He,Es,Af,Rw,Qx,Ec,Px,Nw,Fw,jx,ev,Uw,Ow,Bw,Ia,Jw,tv,nv,iv,sv,rv,ov,Nx,Fx,Ux,Ox,Bx,Am,Rm,Cm,wm,Pa,BE,zE,Hx,GE,Rf,JE,KE,jE,tA,iA,oA,Im,Dm,pA,xA,vA,yA,SA,$x,Tc,Em,EA,AA,Lm,Nm,RA,av,IA,ws,Da,us=Jt(()=>{Tm();Tm();J1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,j1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,tb=`#ifdef USE_AOMAP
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
#endif`,nb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ib=`#ifdef USE_BATCHING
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
#endif`,sb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ob=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ab=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lb=`#ifdef USE_IRIDESCENCE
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
#endif`,cb=`#ifdef USE_BUMPMAP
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
#endif`,hb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ub=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,db=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_b=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,xb=`#define PI 3.141592653589793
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
} // validated`,vb=`vec3 transformedNormal = objectNormal;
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
#endif`,yb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Sb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tb="gl_FragColor = linearToOutputTexel( gl_FragColor );",wb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Eb=`#ifdef USE_ENVMAP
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
#endif`,Ab=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Rb=`#ifdef USE_ENVMAP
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
#endif`,Cb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pb=`#ifdef USE_ENVMAP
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
#endif`,Ib=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Db=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Fb=`#ifdef USE_GRADIENTMAP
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
}`,Ub=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ob=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zb=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xb=`PhysicalMaterial material;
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
#endif`,qb=`uniform sampler2D dfgLUT;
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
}`,Yb=`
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
#endif`,Zb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jb=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$b=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Kb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qb=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jb=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,tT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,nT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,iT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sT=`#if defined( USE_POINTS_UV )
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
#endif`,rT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,aT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lT=`#if defined( USE_MORPHCOLORS )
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
#endif`,cT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hT=`#ifdef USE_MORPHTARGETS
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
#endif`,uT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,dT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_T=`#ifdef USE_NORMALMAP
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
#endif`,xT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ST=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,MT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ET=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,AT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,CT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,PT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,IT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,DT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,LT=`float getShadowMask() {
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
}`,NT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,FT=`#ifdef USE_SKINNING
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
#endif`,UT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OT=`#ifdef USE_SKINNING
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
#endif`,BT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,kT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,HT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,VT=`#ifdef USE_TRANSMISSION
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
#endif`,GT=`#ifdef USE_TRANSMISSION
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
#endif`,WT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ZT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,JT=`uniform sampler2D t2D;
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
}`,$T=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KT=`uniform float backgroundBlurriness;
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
}`,QT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`#include <common>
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
}`,tw=`#if DEPTH_PACKING == 3200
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
}`,nw=`#define DISTANCE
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
}`,iw=`#define DISTANCE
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
}`,sw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ow=`uniform float scale;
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
}`,aw=`uniform vec3 diffuse;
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
}`,lw=`#include <common>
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
}`,cw=`uniform vec3 diffuse;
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
}`,hw=`#define LAMBERT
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
}`,uw=`#define LAMBERT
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
}`,fw=`#define MATCAP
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
}`,dw=`#define MATCAP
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
}`,pw=`#define NORMAL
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
}`,mw=`#define NORMAL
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
}`,gw=`#define PHONG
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
}`,_w=`#define PHONG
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
}`,xw=`#define STANDARD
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
}`,vw=`#define STANDARD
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
}`,yw=`#define TOON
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
}`,Sw=`#define TOON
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
}`,Mw=`uniform float size;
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
}`,bw=`uniform vec3 diffuse;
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
}`,Tw=`#include <common>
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
}`,ww=`uniform vec3 color;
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
}`,Ew=`uniform float rotation;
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
}`,Aw=`uniform vec3 diffuse;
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
}`,St={alphahash_fragment:J1,alphahash_pars_fragment:$1,alphamap_fragment:K1,alphamap_pars_fragment:Q1,alphatest_fragment:j1,alphatest_pars_fragment:eb,aomap_fragment:tb,aomap_pars_fragment:nb,batching_pars_vertex:ib,batching_vertex:sb,begin_vertex:rb,beginnormal_vertex:ob,bsdfs:ab,iridescence_fragment:lb,bumpmap_pars_fragment:cb,clipping_planes_fragment:hb,clipping_planes_pars_fragment:ub,clipping_planes_pars_vertex:fb,clipping_planes_vertex:db,color_fragment:pb,color_pars_fragment:mb,color_pars_vertex:gb,color_vertex:_b,common:xb,defaultnormal_vertex:vb,displacementmap_pars_vertex:yb,displacementmap_vertex:Sb,emissivemap_fragment:Mb,emissivemap_pars_fragment:bb,colorspace_fragment:Tb,colorspace_pars_fragment:wb,envmap_fragment:Eb,envmap_common_pars_fragment:Ab,envmap_pars_fragment:Rb,envmap_pars_vertex:Cb,envmap_physical_pars_fragment:kb,envmap_vertex:Pb,fog_vertex:Ib,fog_pars_vertex:Db,fog_fragment:Lb,fog_pars_fragment:Nb,gradientmap_pars_fragment:Fb,lightmap_pars_fragment:Ub,lights_lambert_fragment:Ob,lights_lambert_pars_fragment:Bb,lights_pars_begin:zb,lights_toon_fragment:Hb,lights_toon_pars_fragment:Vb,lights_phong_fragment:Gb,lights_phong_pars_fragment:Wb,lights_physical_fragment:Xb,lights_physical_pars_fragment:qb,lights_fragment_begin:Yb,lights_fragment_maps:Zb,lights_fragment_end:Jb,lightprobes_pars_fragment:$b,logdepthbuf_fragment:Kb,logdepthbuf_pars_fragment:Qb,logdepthbuf_pars_vertex:jb,logdepthbuf_vertex:eT,map_fragment:tT,map_pars_fragment:nT,map_particle_fragment:iT,map_particle_pars_fragment:sT,metalnessmap_fragment:rT,metalnessmap_pars_fragment:oT,morphinstance_vertex:aT,morphcolor_vertex:lT,morphnormal_vertex:cT,morphtarget_pars_vertex:hT,morphtarget_vertex:uT,normal_fragment_begin:fT,normal_fragment_maps:dT,normal_pars_fragment:pT,normal_pars_vertex:mT,normal_vertex:gT,normalmap_pars_fragment:_T,clearcoat_normal_fragment_begin:xT,clearcoat_normal_fragment_maps:vT,clearcoat_pars_fragment:yT,iridescence_pars_fragment:ST,opaque_fragment:MT,packing:bT,premultiplied_alpha_fragment:TT,project_vertex:wT,dithering_fragment:ET,dithering_pars_fragment:AT,roughnessmap_fragment:RT,roughnessmap_pars_fragment:CT,shadowmap_pars_fragment:PT,shadowmap_pars_vertex:IT,shadowmap_vertex:DT,shadowmask_pars_fragment:LT,skinbase_vertex:NT,skinning_pars_vertex:FT,skinning_vertex:UT,skinnormal_vertex:OT,specularmap_fragment:BT,specularmap_pars_fragment:zT,tonemapping_fragment:kT,tonemapping_pars_fragment:HT,transmission_fragment:VT,transmission_pars_fragment:GT,uv_pars_fragment:WT,uv_pars_vertex:XT,uv_vertex:qT,worldpos_vertex:YT,background_vert:ZT,background_frag:JT,backgroundCube_vert:$T,backgroundCube_frag:KT,cube_vert:QT,cube_frag:jT,depth_vert:ew,depth_frag:tw,distance_vert:nw,distance_frag:iw,equirect_vert:sw,equirect_frag:rw,linedashed_vert:ow,linedashed_frag:aw,meshbasic_vert:lw,meshbasic_frag:cw,meshlambert_vert:hw,meshlambert_frag:uw,meshmatcap_vert:fw,meshmatcap_frag:dw,meshnormal_vert:pw,meshnormal_frag:mw,meshphong_vert:gw,meshphong_frag:_w,meshphysical_vert:xw,meshphysical_frag:vw,meshtoon_vert:yw,meshtoon_frag:Sw,points_vert:Mw,points_frag:bw,shadow_vert:Tw,shadow_frag:ww,sprite_vert:Ew,sprite_frag:Aw},He={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},Es={basic:{uniforms:si([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:St.meshbasic_vert,fragmentShader:St.meshbasic_frag},lambert:{uniforms:si([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},envMapIntensity:{value:1}}]),vertexShader:St.meshlambert_vert,fragmentShader:St.meshlambert_frag},phong:{uniforms:si([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:St.meshphong_vert,fragmentShader:St.meshphong_frag},standard:{uniforms:si([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag},toon:{uniforms:si([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Ge(0)}}]),vertexShader:St.meshtoon_vert,fragmentShader:St.meshtoon_frag},matcap:{uniforms:si([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:St.meshmatcap_vert,fragmentShader:St.meshmatcap_frag},points:{uniforms:si([He.points,He.fog]),vertexShader:St.points_vert,fragmentShader:St.points_frag},dashed:{uniforms:si([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:St.linedashed_vert,fragmentShader:St.linedashed_frag},depth:{uniforms:si([He.common,He.displacementmap]),vertexShader:St.depth_vert,fragmentShader:St.depth_frag},normal:{uniforms:si([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:St.meshnormal_vert,fragmentShader:St.meshnormal_frag},sprite:{uniforms:si([He.sprite,He.fog]),vertexShader:St.sprite_vert,fragmentShader:St.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:St.background_vert,fragmentShader:St.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:St.backgroundCube_vert,fragmentShader:St.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:St.cube_vert,fragmentShader:St.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:St.equirect_vert,fragmentShader:St.equirect_frag},distance:{uniforms:si([He.common,He.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:St.distance_vert,fragmentShader:St.distance_frag},shadow:{uniforms:si([He.lights,He.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:St.shadow_vert,fragmentShader:St.shadow_frag}};Es.physical={uniforms:si([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:St.meshphysical_vert,fragmentShader:St.meshphysical_frag};Af={r:0,b:0,g:0},Rw=new It,Qx=new ut;Qx.set(-1,0,0,0,1,0,0,0,1);Ec=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Gl(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mi(5,5,5),r=new en({name:"CubemapFromEquirect",uniforms:yo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xn,blending:Qs});r.uniforms.tEquirect.value=t;let o=new pt(i,r),a=t.minFilter;return t.minFilter===js&&(t.minFilter=An),new Ta(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Px=256,Nw=3,Fw=20,jx=256,ev=16,Uw=3,Ow=new U,Bw=new Ge,Ia=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ta(1,10,null),this._boxMesh=new pt(new mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=Ow}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,g=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(e.background=l.getClearColor(Bw));let m=new Ta(n,i,h);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=u,l.autoClearStencil=p,e.background=g,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Dx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Px,Mx(e))}_fromTexture(e,t){e.mapping===xo||e.mapping===Aa?this._setSize(e.image.length===0?Px:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ix(e,!1,!1),n=Math.log2(e)-Nw;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ix(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===xo||e.mapping===Aa?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lx()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Dx()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=zw(),this._integrationMaterial=kw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ev);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-Uw)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(jx*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Hw());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};Jw={[uc]:"LINEAR_TONE_MAPPING",[fc]:"REINHARD_TONE_MAPPING",[dc]:"CINEON_TONE_MAPPING",[_o]:"ACES_FILMIC_TONE_MAPPING",[mc]:"AGX_TONE_MAPPING",[gc]:"NEUTRAL_TONE_MAPPING",[pc]:"CUSTOM_TONE_MAPPING"};tv=new Gn,nv=new $s(1,1),iv=new Xl(1),sv=new Ul,rv=new mu,ov=new Gl,Nx=[],Fx=[],Ux=new Float32Array(16),Ox=new Float32Array(9),Bx=new Float32Array(4);Am=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=gE(t.type)}},Rm=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=UE(t.type)}},Cm=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},wm=/(\w+)(\])?(\[|\.)?/g;Pa=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);OE(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};BE=37297,zE=0;Hx=new ut;GE={[uc]:"Linear",[fc]:"Reinhard",[dc]:"Cineon",[_o]:"ACESFilmic",[mc]:"AgX",[gc]:"Neutral",[pc]:"Custom"};Rf=new U;JE=/^[ \t]*#include +<([\w\d./]+)>/gm;KE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;jE={[cc]:"SHADOWMAP_TYPE_PCF",[wa]:"SHADOWMAP_TYPE_VSM"};tA={[Aa]:"ENVMAP_MODE_REFRACTION"};iA={[jp]:"ENVMAP_BLENDING_MULTIPLY",[ox]:"ENVMAP_BLENDING_MIX",[ax]:"ENVMAP_BLENDING_ADD"};oA=0,Im=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dm(e),t.set(e,n)),n}},Dm=class{constructor(e){this.id=oA++,this.code=e,this.usedTimes=0}};pA=0;xA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vA=`uniform sampler2D shadow_pass;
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
}`,yA=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],SA=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],$x=new It,Tc=new U,Em=new U;EA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AA=`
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

}`,Lm=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ql(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new en({vertexShader:EA,fragmentShader:AA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nm=class extends Ms{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,d=null,f=null,u=null,p=null,g=typeof XRWebGLBinding<"u",m=new Lm,_={},v=t.getContextAttributes(),S=null,y=null,T=[],w=[],x=new ue,M=null,A=null,b=new pi;b.viewport=new $t;let P=new pi;P.viewport=new $t;let L=[b,P],O=new Ou,I=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let Q=T[N];return Q===void 0&&(Q=new ga,T[N]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(N){let Q=T[N];return Q===void 0&&(Q=new ga,T[N]=Q),Q.getGripSpace()},this.getHand=function(N){let Q=T[N];return Q===void 0&&(Q=new ga,T[N]=Q),Q.getHandSpace()};function W(N){let Q=w.indexOf(N.inputSource);if(Q===-1)return;let se=T[Q];se!==void 0&&(se.update(N.inputSource,N.frame,c||o),se.dispatchEvent({type:N.type,data:N.inputSource}))}function k(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",K);for(let N=0;N<T.length;N++){let Q=w[N];Q!==null&&(w[N]=null,T[N].disconnect(Q))}I=null,z=null,m.reset();for(let N in _)delete _[N];if(e.setRenderTarget(S),u=null,f=null,d=null,i=null,y=null,Pe.stop(),n.isPresenting=!1,e.setPixelRatio(M),e.setSize(x.width,x.height,!1),A!==null){let N=A.camera;N.fov=A.fov,N.zoom=A.zoom,N.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){r=N,n.isPresenting===!0&&st("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,n.isPresenting===!0&&st("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(N){if(i=N,i!==null){if(S=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",k),i.addEventListener("inputsourceschange",K),v.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ce=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=v.stencil?er:Xs,ce=v.stencil?vo:cs);let Re={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Re),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new fn(f.textureWidth,f.textureHeight,{format:Vi,type:Ei,depthTexture:new $s(f.textureWidth,f.textureHeight,ce,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let se={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,t,se),i.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),y=new fn(u.framebufferWidth,u.framebufferHeight,{format:Vi,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Pe.setContext(i),Pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function K(N){for(let Q=0;Q<N.removed.length;Q++){let se=N.removed[Q],ce=w.indexOf(se);ce>=0&&(w[ce]=null,T[ce].disconnect(se))}for(let Q=0;Q<N.added.length;Q++){let se=N.added[Q],ce=w.indexOf(se);if(ce===-1){for(let Re=0;Re<T.length;Re++)if(Re>=w.length){w.push(se),ce=Re;break}else if(w[Re]===null){w[Re]=se,ce=Re;break}if(ce===-1)break}let he=T[ce];he&&he.connect(se)}}function G(N,Q){Q===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(Q.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(i===null)return;let Q=N.near,se=N.far;m.texture!==null&&(m.depthNear>0&&(Q=m.depthNear),m.depthFar>0&&(se=m.depthFar)),O.near=P.near=b.near=Q,O.far=P.far=b.far=se,(I!==O.near||z!==O.far)&&(i.updateRenderState({depthNear:O.near,depthFar:O.far}),I=O.near,z=O.far),O.layers.mask=N.layers.mask|6,b.layers.mask=O.layers.mask&-5,P.layers.mask=O.layers.mask&-3;let ce=N.parent,he=O.cameras;G(O,ce);for(let Re=0;Re<he.length;Re++)G(he[Re],ce);O.projectionMatrix.copy(b.projectionMatrix),O.projectionMatrixInverse.copy(b.projectionMatrixInverse),A===null&&N.isPerspectiveCamera&&(A={camera:N,fov:N.fov,zoom:N.zoom}),C(N,O,ce)};function C(N,Q,se){se===null?N.matrix.copy(Q.matrixWorld):(N.matrix.copy(se.matrixWorld),N.matrix.invert(),N.matrix.multiply(Q.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(Q.projectionMatrix),N.projectionMatrixInverse.copy(Q.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=fu*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(f===null&&u===null))return l},this.setFoveation=function(N){l=N,f!==null&&(f.fixedFoveation=N),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=N)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(N){return _[N]};let J=null;function de(N,Q){if(h=Q.getViewerPose(c||o),p=Q,h!==null){let se=h.views;u!==null&&(e.setRenderTargetFramebuffer(y,u.framebuffer),e.setRenderTarget(y));let ce=!1;se.length!==O.cameras.length&&(O.cameras.length=0,ce=!0);for(let Ue=0;Ue<se.length;Ue++){let Ve=se[Ue],Le=null;if(u!==null)Le=u.getViewport(Ve);else{let pe=d.getViewSubImage(f,Ve);Le=pe.viewport,Ue===0&&(e.setRenderTargetTextures(y,pe.colorTexture,pe.depthStencilTexture),e.setRenderTarget(y))}let j=L[Ue];j===void 0&&(j=new pi,j.layers.enable(Ue),j.viewport=new $t,L[Ue]=j),j.matrix.fromArray(Ve.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ve.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Le.x,Le.y,Le.width,Le.height),Ue===0&&(O.matrix.copy(j.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),ce===!0&&O.cameras.push(j)}let he=i.enabledFeatures;if(he&&he.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&g){d=n.getBinding();let Ue=d.getDepthInformation(se[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,i.renderState)}if(he&&he.includes("camera-access")&&g){e.state.unbindTexture(),d=n.getBinding();for(let Ue=0;Ue<se.length;Ue++){let Ve=se[Ue].camera;if(Ve){let Le=_[Ve];Le||(Le=new ql,_[Ve]=Le);let j=d.getCameraImage(Ve);Le.sourceTexture=j}}}}for(let se=0;se<T.length;se++){let ce=w[se],he=T[se];ce!==null&&he!==void 0&&he.update(ce,Q,c||o)}J&&J(N,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),p=null}let Pe=new Kx;Pe.setAnimationLoop(de),this.setAnimationLoop=function(N){J=N},this.dispose=function(){}}},RA=new It,av=new ut;av.set(-1,0,0,0,1,0,0,0,1);IA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ws=null;Da=class{constructor(e={}){let{canvas:t=xx(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:u=Ei}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=u,m=new Set([Zu,Yu,qu]),_=new Set([Ei,cs,Ra,vo,Gu,Wu]),v=new Uint32Array(4),S=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,x=[],M=[],A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,L=null,O=null,I=null,z=null;this._outputColorSpace=di;let W=0,k=0,K=null,G=-1,C=null,J=new $t,de=new $t,Pe=null,N=new Ge(0),Q=0,se=t.width,ce=t.height,he=1,Re=null,et=null,Ue=new $t(0,0,se,ce),Ve=new $t(0,0,se,ce),Le=!1,j=new Ar,pe=new gu,xe=!1,V=!1,Te=new It,Qe=new U,Oe=new $t,ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function at(){return K===null?he:1}let H=n;function mt(R,B){return t.getContext(R,B)}let it,Ke,ye,Mt,Xe,tt,D,E,X,me,le,be,Ee,Y,re,Se,F,ie,te,Ce,ge,Ae,ve;try{let R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",oe,!1),H===null){let B="webgl2";if(H=mt(B,R),H===null)throw mt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}fe()}catch(R){throw t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),ot("WebGLRenderer: "+R.message),R}function fe(){it=new Gw(H),it.init(),ge=new wA(H,it),Ke=new Dw(H,it,e,ge),ye=new bA(H,it),Ke.reversedDepthBuffer&&f&&ye.buffers.depth.setReversed(!0),O=H.createFramebuffer(),I=H.createFramebuffer(),z=H.createFramebuffer(),Mt=new qw(H),Xe=new cA,tt=new TA(H,it,ye,Xe,Ke,ge,Mt),D=new Vw(b),E=new Z1(H),Ae=new Pw(H,E),X=new Ww(H,E,Mt,Ae),me=new Zw(H,X,E,Ae,Mt),ie=new Yw(H,Ke,tt),re=new Lw(Xe),le=new lA(b,D,it,Ke,Ae,re),be=new CA(b,Xe),Ee=new uA,Y=new _A(it),F=new Cw(b,D,ye,me,p,l),Se=new MA(b,me,Ke),ve=new PA(H,Mt,Ke,ye),te=new Iw(H,it,Mt),Ce=new Xw(H,it,Mt),Mt.programs=le.programs,b.capabilities=Ke,b.extensions=it,b.properties=Xe,b.renderLists=Ee,b.shadowMap=Se,b.state=ye,b.info=Mt}g!==Ei&&(A=new $w(g,t.width,t.height,a,i,r));let ee=new Nm(b,H);this.xr=ee,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=it.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=it.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return he},this.setPixelRatio=function(R){R!==void 0&&(he=R,this.setSize(se,ce,!1))},this.getSize=function(R){return R.set(se,ce)},this.setSize=function(R,B,$=!0){if(ee.isPresenting){st("WebGLRenderer: Can't change size while VR device is presenting.");return}se=R,ce=B,t.width=Math.floor(R*he),t.height=Math.floor(B*he),$===!0&&(t.style.width=R+"px",t.style.height=B+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,R,B)},this.getDrawingBufferSize=function(R){return R.set(se*he,ce*he).floor()},this.setDrawingBufferSize=function(R,B,$){se=R,ce=B,he=$,t.width=Math.floor(R*$),t.height=Math.floor(B*$),this.setViewport(0,0,R,B)},this.setEffects=function(R){if(g===Ei){ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let B=0;B<R.length;B++)if(R[B].isOutputPass===!0){st("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(J)},this.getViewport=function(R){return R.copy(Ue)},this.setViewport=function(R,B,$,q){R.isVector4?Ue.set(R.x,R.y,R.z,R.w):Ue.set(R,B,$,q),ye.viewport(J.copy(Ue).multiplyScalar(at()).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,B,$,q){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,B,$,q),ye.scissor(de.copy(Ve).multiplyScalar(at()).round())},this.getScissorTest=function(){return Le},this.setScissorTest=function(R){ye.setScissorTest(Le=R)},this.setOpaqueSort=function(R){Re=R},this.setTransparentSort=function(R){et=R},this.getClearColor=function(R){return R.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(R=!0,B=!0,$=!0){let q=0;if(R){let Z=!1;if(K!==null){let Ne=K.texture.format;Z=m.has(Ne)}if(Z){let Ne=K.texture.type,qe=_.has(Ne),Fe=F.getClearColor(),Be=F.getClearAlpha(),$e=Fe.r,Ye=Fe.g,Et=Fe.b;qe?(v[0]=$e,v[1]=Ye,v[2]=Et,v[3]=Be,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=$e,S[1]=Ye,S[2]=Et,S[3]=Be,H.clearBufferiv(H.COLOR,0,S))}else q|=H.COLOR_BUFFER_BIT}B&&(q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&H.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),L=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),F.dispose(),Ee.dispose(),Y.dispose(),tt.dispose(),Xe.dispose(),D.dispose(),me.dispose(),X.dispose(),Ae.dispose(),ve.dispose(),le.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",Ut),ee.removeEventListener("sessionend",Me),lt.stop()};function ae(R){R.preventDefault(),fm("WebGLRenderer: Context Lost."),P=!0}function Ie(){fm("WebGLRenderer: Context Restored."),P=!1;let R=Mt.autoReset,B=Se.enabled,$=Se.autoUpdate,q=Se.needsUpdate,Z=Se.type;fe(),Mt.autoReset=R,Se.enabled=B,Se.autoUpdate=$,Se.needsUpdate=q,Se.type=Z}function oe(R){ot("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function ke(R){let B=R.target;B.removeEventListener("dispose",ke),gt(B)}function gt(R){nt(R),Xe.remove(R)}function nt(R){let B=Xe.get(R).programs;B!==void 0&&(B.forEach(function($){le.releaseProgram($)}),R.isShaderMaterial&&le.releaseShaderCache(R))}this.renderBufferDirect=function(R,B,$,q,Z,Ne){B===null&&(B=ze);let qe=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Fe=Ai(R,B,$,q,Z);ye.setMaterial(q,qe);let Be=$.index,$e=1;if(q.wireframe===!0){if(Be=X.getWireframeAttribute($),Be===void 0)return;$e=2}let Ye=$.drawRange,Et=$.attributes.position,Ze=Ye.start*$e,_t=(Ye.start+Ye.count)*$e;Ne!==null&&(Ze=Math.max(Ze,Ne.start*$e),_t=Math.min(_t,(Ne.start+Ne.count)*$e)),Be!==null?(Ze=Math.max(Ze,0),_t=Math.min(_t,Be.count)):Et!=null&&(Ze=Math.max(Ze,0),_t=Math.min(_t,Et.count));let ne=_t-Ze;if(ne<0||ne===1/0)return;Ae.setup(Z,q,Fe,$,Be);let De,_e=te;if(Be!==null&&(De=E.get(Be),_e=Ce,_e.setIndex(De)),Z.isMesh)q.wireframe===!0?(ye.setLineWidth(q.wireframeLinewidth*at()),_e.setMode(H.LINES)):_e.setMode(H.TRIANGLES);else if(Z.isLine){let ct=q.linewidth;ct===void 0&&(ct=1),ye.setLineWidth(ct*at()),Z.isLineSegments?_e.setMode(H.LINES):Z.isLineLoop?_e.setMode(H.LINE_LOOP):_e.setMode(H.LINE_STRIP)}else Z.isPoints?_e.setMode(H.POINTS):Z.isSprite&&_e.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(it.get("WEBGL_multi_draw"))_e.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let ct=Z._multiDrawStarts,we=Z._multiDrawCounts,Pt=Z._multiDrawCount,dt=Be?E.get(Be).bytesPerElement:1,kt=Xe.get(q).currentProgram.getUniforms();for(let Lt=0;Lt<Pt;Lt++)kt.setValue(H,"_gl_DrawID",Lt),_e.render(ct[Lt]/dt,we[Lt])}else if(Z.isInstancedMesh)_e.renderInstances(Ze,ne,Z.count);else if($.isInstancedBufferGeometry){let ct=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,we=Math.min($.instanceCount,ct);_e.renderInstances(Ze,ne,we)}else _e.render(Ze,ne)};function qt(R,B,$,q){L!==null&&R.isNodeMaterial&&L.setObject(q,R),xe===!0&&re.setState(R,$,!1),R.transparent===!0&&R.side===wi&&R.forceSinglePass===!1?(R.side=Xn,R.needsUpdate=!0,Rn(R,B,q),R.side=Dr,R.needsUpdate=!0,Rn(R,B,q),R.side=wi):Rn(R,B,q)}this.compile=function(R,B,$=null){$===null&&($=R),L!==null&&L.renderStart(R,B,$),w=Y.get($),w.init(B),M.push(w),$.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),R!==$&&R.traverseVisible(function(Z){Z.isLight&&Z.layers.test(B.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),L!==null&&L.updateLights(w.state.lightsArray),V=this.localClippingEnabled,xe=re.init(this.clippingPlanes,V),xe===!0&&re.setGlobalState(this.clippingPlanes,B),L!==null&&Se.render(w.state.shadowsArray,$,B);let q=new Set;return R.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Ne=Z.material;if(Ne)if(Array.isArray(Ne))for(let qe=0;qe<Ne.length;qe++){let Fe=Ne[qe];qt(Fe,$,B,Z),q.add(Fe)}else qt(Ne,$,B,Z),q.add(Ne)}),w=M.pop(),L!==null&&L.renderEnd(),q},this.compileAsync=function(R,B,$=null){let q=this.compile(R,B,$);return new Promise(Z=>{function Ne(){if(q.forEach(function(qe){let Be=Xe.get(qe).currentProgram;(Be===void 0||Be.isReady())&&q.delete(qe)}),q.size===0){Z(R);return}setTimeout(Ne,10)}it.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let tn=null;function Rt(R){tn&&tn(R)}function Ut(){lt.stop()}function Me(){lt.start()}let lt=new Kx;lt.setAnimationLoop(Rt),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(R){tn=R,ee.setAnimationLoop(R),R===null?lt.stop():lt.start()},ee.addEventListener("sessionstart",Ut),ee.addEventListener("sessionend",Me),this.render=function(R,B){if(B!==void 0&&B.isCamera!==!0){ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;L!==null&&L.renderStart(R,B);let $=ee.enabled===!0&&ee.isPresenting===!0,q=A!==null&&(K===null||$)&&A.begin(b,K);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(B),B=ee.getCamera()),R.isScene===!0&&R.onBeforeRender(b,R,B,K),w=Y.get(R,M.length),w.init(B),w.state.textureUnits=tt.getTextureUnits(),M.push(w),Te.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?pe.setFromArrayCamera(B):j.setFromProjectionMatrix(Te,ji,B.reversedDepth),V=this.localClippingEnabled,xe=re.init(this.clippingPlanes,V),T=Ee.get(R,x.length),T.init(),x.push(T),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let qe=b.xr.getDepthSensingMesh();qe!==null&&Ct(qe,B,-1/0,b.sortObjects)}Ct(R,B,0,b.sortObjects),T.finish(),L!==null&&L.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(Re,et),rt=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,rt&&F.addToRenderList(T,R),this.info.autoReset===!0&&this.info.reset(),xe===!0&&re.beginShadows();let Z=w.state.shadowsArray;if(Se.render(Z,R,B),xe===!0&&re.endShadows(),(q&&A.hasRenderPass())===!1){let qe=T.opaque,Fe=T.transmissive;if(w.setupLights(),B.isArrayCamera){let Be=B.cameras;if(Fe.length>0)for(let $e=0,Ye=Be.length;$e<Ye;$e++){let Et=Be[$e];Nn(qe,Fe,R,Et)}rt&&F.render(R);for(let $e=0,Ye=Be.length;$e<Ye;$e++){let Et=Be[$e];ft(T,R,Et,Et.viewport)}}else Fe.length>0&&Nn(qe,Fe,R,B),rt&&F.render(R),ft(T,R,B)}K!==null&&k===0&&(tt.updateMultisampleRenderTarget(K),tt.updateRenderTargetMipmap(K)),q&&A.end(b),R.isScene===!0&&R.onAfterRender(b,R,B),Ae.resetDefaultState(),G=-1,C=null,M.pop(),M.length>0?(w=M[M.length-1],tt.setTextureUnits(w.state.textureUnits),xe===!0&&re.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,L!==null&&L.renderEnd()};function Ct(R,B,$,q){if(R.visible===!1)return;if(R.layers.test(B.layers)){if(R.isGroup)$=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(B);else if(R.isLight)w.pushLight(R),R.castShadow&&w.pushShadow(R);else if(R.isSprite){let qe=B.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(qe)){q&&Oe.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Te);let Fe=me.update(R),Be=R.material;Be.visible&&T.push(R,Fe,Be,$,Oe.z,null,B)}}else if(R.isMesh||R.isLine||R.isPoints){let qe=B.isArrayCamera?pe:j;if(!R.frustumCulled||R.intersectsFrustum(qe)){let Fe=me.update(R),Be=R.material;if(q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Oe.copy(R.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),Oe.copy(Fe.boundingSphere.center)),Oe.applyMatrix4(R.matrixWorld).applyMatrix4(Te)),Array.isArray(Be)){let $e=Fe.groups;for(let Ye=0,Et=$e.length;Ye<Et;Ye++){let Ze=$e[Ye],_t=Be[Ze.materialIndex];_t&&_t.visible&&T.push(R,Fe,_t,$,Oe.z,Ze,B)}}else Be.visible&&T.push(R,Fe,Be,$,Oe.z,null,B)}}}let Ne=R.children;for(let qe=0,Fe=Ne.length;qe<Fe;qe++)Ct(Ne[qe],B,$,q)}function ft(R,B,$,q){let{opaque:Z,transmissive:Ne,transparent:qe}=R;w.setupLightsView($),xe===!0&&re.setGlobalState(b.clippingPlanes,$),q&&ye.viewport(J.copy(q)),Z.length>0&&Kt(Z,B,$),Ne.length>0&&Kt(Ne,B,$),qe.length>0&&Kt(qe,B,$),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Nn(R,B,$,q){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[q.id]===void 0){let Ze=it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[q.id]=new fn(1,1,{generateMipmaps:!0,type:Ze?Sn:Ei,minFilter:js,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:At.workingColorSpace})}let Ne=w.state.transmissionRenderTarget[q.id],qe=q.viewport||J;Ne.setSize(qe.z*b.transmissionResolutionScale,qe.w*b.transmissionResolutionScale);let Fe=b.getRenderTarget(),Be=b.getActiveCubeFace(),$e=b.getActiveMipmapLevel();b.setRenderTarget(Ne),b.getClearColor(N),Q=b.getClearAlpha(),Q<1&&b.setClearColor(16777215,.5),b.clear(),rt&&F.render($);let Ye=b.toneMapping;b.toneMapping=Ts;let Et=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),w.setupLightsView(q),xe===!0&&re.setGlobalState(b.clippingPlanes,q),Kt(R,$,q),tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne),it.has("WEBGL_multisampled_render_to_texture")===!1){let Ze=!1;for(let _t=0,ne=B.length;_t<ne;_t++){let De=B[_t],{object:_e,geometry:ct,material:we,group:Pt}=De;if(we.side===wi&&_e.layers.test(q.layers)){let dt=we.side;we.side=Xn,we.needsUpdate=!0,Qt(_e,$,q,ct,we,Pt),we.side=dt,we.needsUpdate=!0,Ze=!0}}Ze===!0&&(tt.updateMultisampleRenderTarget(Ne),tt.updateRenderTargetMipmap(Ne))}b.setRenderTarget(Fe,Be,$e),b.setClearColor(N,Q),Et!==void 0&&(q.viewport=Et),b.toneMapping=Ye}function Kt(R,B,$){let q=B.isScene===!0?B.overrideMaterial:null;for(let Z=0,Ne=R.length;Z<Ne;Z++){let qe=R[Z],{object:Fe,geometry:Be,group:$e}=qe,Ye=qe.material;Ye.allowOverride===!0&&q!==null&&(Ye=q),Fe.layers.test($.layers)&&Qt(Fe,B,$,Be,Ye,$e)}}function Qt(R,B,$,q,Z,Ne){L!==null&&Z.isNodeMaterial&&L.setObject(R,Z),R.onBeforeRender(b,B,$,q,Z,Ne),R.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),Z.onBeforeRender(b,B,$,q,R,Ne),Z.transparent===!0&&Z.side===wi&&Z.forceSinglePass===!1?(Z.side=Xn,Z.needsUpdate=!0,b.renderBufferDirect($,B,q,Z,R,Ne),Z.side=Dr,Z.needsUpdate=!0,b.renderBufferDirect($,B,q,Z,R,Ne),Z.side=wi):b.renderBufferDirect($,B,q,Z,R,Ne),R.onAfterRender(b,B,$,q,Z,Ne)}function Ot(R){let B=0;for(let $ of R)$.texture!==null&&B++;return B}function Rn(R,B,$){B.isScene!==!0&&(B=ze);let q=Xe.get(R),Z=w.state.lights,Ne=w.state.shadowsArray,qe=Z.state.version,Fe=le.getParameters(R,Z.state,Ne,B,$,w.state.lightProbeGridArray),Be=le.getProgramCacheKey(Fe),$e=q.programs;q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?B.environment:null,q.fog=B.fog;let Ye=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;q.envMap=D.get(R.envMap||q.environment,Ye),q.envMapRotation=q.environment!==null&&R.envMap===null?B.environmentRotation:R.envMapRotation,$e===void 0&&(R.addEventListener("dispose",ke),$e=new Map,q.programs=$e,q.programVariants=new Map);let Et=$e.get(Be);if(Et!==void 0){if(q.currentProgram===Et&&q.lightsStateVersion===qe)return Yt(R,Fe),Et}else Fe.uniforms=le.getUniforms(R),L!==null&&R.isNodeMaterial&&L.build(R,$,Fe),R.onBeforeCompile(Fe,b),Et=le.acquireProgram(Fe,Be),$e.set(Be,Et),q.uniforms=Fe.uniforms;let Ze=q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ze.clippingPlanes=re.uniform),Yt(R,Fe),q.needsLights=rr(R),q.lightsStateVersion=qe,q.needsLights&&(Ze.ambientLightColor.value=Z.state.ambient,Ze.lightProbe.value=Z.state.probe,Ze.sunLights.value=Z.state.sun,Ze.sunLightShadows.value=Z.state.sunShadow,Ze.directionalLights.value=Z.state.directional,Ze.directionalLightShadows.value=Z.state.directionalShadow,Ze.spotLights.value=Z.state.spot,Ze.spotLightShadows.value=Z.state.spotShadow,Ze.rectAreaLights.value=Z.state.rectArea,Ze.ltc_1.value=Z.state.rectAreaLTC1,Ze.ltc_2.value=Z.state.rectAreaLTC2,Ze.pointLights.value=Z.state.point,Ze.pointLightShadows.value=Z.state.pointShadow,Ze.hemisphereLights.value=Z.state.hemi,Ze.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ze.sunShadowCascade.value=Z.state.sunShadowCascade,Ze.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ze.spotLightMatrix.value=Z.state.spotLightMatrix,Ze.spotLightMap.value=Z.state.spotLightMap,Ze.pointShadowMatrix.value=Z.state.pointShadowMatrix),q.numLightProbeGrids=Ot(w.state.lightProbeGridArray),q.currentProgram=Et,q.uniformsList=null,Et}function Rs(R,B,$,q,Z){let Ne=Xe.get(R),qe=Ne.currentProgram.id+","+q+","+Z,Fe=Ne.programVariants.get(qe);return Fe===void 0?(Fe=Rn(R,B,$),Ne.programVariants.set(qe,Fe)):(Ne.currentProgram=Fe,Ne.uniformsList=null,Ne.outputColorSpace=q,Ne.toneMapping=Z),Fe}function dn(R){if(R.uniformsList===null){let B=R.currentProgram.getUniforms();R.uniformsList=Pa.seqWithValue(B.seq,R.uniforms)}return R.uniformsList}function Yt(R,B){let $=Xe.get(R);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function Ai(R,B,$,q,Z){B.isScene!==!0&&(B=ze),tt.resetTextureUnits();let Ne=B.fog,qe=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?B.environment:null,Fe=K===null?b.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:At.workingColorSpace,Be=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,$e=D.get(q.envMap||qe,Be),Ye=q.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Et=!!$.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ze=!!$.morphAttributes.position,_t=!!$.morphAttributes.normal,ne=!!$.morphAttributes.color,De=Ts;q.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(De=b.toneMapping);let _e=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,ct=_e!==void 0?_e.length:0,we=Xe.get(q),Pt=w.state.lights;if(xe===!0&&(V===!0||R!==C)){let Zt=R===C&&q.id===G;re.setState(q,R,Zt)}let dt=!1,kt=!1;q.version===we.__version?we.needsLights&&we.lightsStateVersion!==Pt.state.version||Z.isBatchedMesh&&we.batching===!1||!Z.isBatchedMesh&&we.batching===!0||Z.isBatchedMesh&&we.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&we.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&we.instancing===!1||!Z.isInstancedMesh&&we.instancing===!0||Z.isSkinnedMesh&&we.skinning===!1||!Z.isSkinnedMesh&&we.skinning===!0||Z.isInstancedMesh&&we.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&we.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&we.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&we.instancingMorph===!1&&Z.morphTexture!==null||we.envMap!==$e||q.fog===!0&&we.fog!==Ne||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==re.numPlanes||we.numIntersection!==re.numIntersection)||we.vertexAlphas!==Ye||we.vertexTangents!==Et||we.morphTargets!==Ze||we.morphNormals!==_t||we.morphColors!==ne||we.morphTargetsCount!==ct||we.numLightProbeGrids!==Ot(w.state.lightProbeGridArray)?dt=!0:(we.outputColorSpace!==Fe||we.toneMapping!==De)&&(kt=!0):(dt=!0,we.__version=q.version);let Lt=we.currentProgram;(dt===!0||kt===!0)&&(Lt=kt===!0?Rs(q,B,Z,Fe,De):Rn(q,B,Z),L&&q.isNodeMaterial&&L.onUpdateProgram(q,Lt,we));let pn=!1,Cn=!1,Ri=!1,xt=Lt.getUniforms(),vn=we.uniforms;if(ye.useProgram(Lt.program)&&(pn=!0,Cn=!0,Ri=!0),q.id!==G&&(G=q.id,Cn=!0),pn||C!==R){ye.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),xt.setValue(H,"projectionMatrix",R.projectionMatrix),xt.setValue(H,"viewMatrix",R.matrixWorldInverse);let bn=xt.map.cameraPosition;bn!==void 0&&bn.setValue(H,Qe.setFromMatrixPosition(R.matrixWorld)),Ke.logarithmicDepthBuffer&&xt.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&xt.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,Cn=!0,Ri=!0)}if(we.needsLights&&(Pt.state.sunShadowMap.length>0&&xt.setValue(H,"sunShadowMap",Pt.state.sunShadowMap,tt),Pt.state.directionalShadowMap.length>0&&xt.setValue(H,"directionalShadowMap",Pt.state.directionalShadowMap,tt),Pt.state.spotShadowMap.length>0&&xt.setValue(H,"spotShadowMap",Pt.state.spotShadowMap,tt),Pt.state.pointShadowMap.length>0&&xt.setValue(H,"pointShadowMap",Pt.state.pointShadowMap,tt)),Z.isSkinnedMesh){xt.setOptional(H,Z,"bindMatrix"),xt.setOptional(H,Z,"bindMatrixInverse");let Zt=Z.skeleton;Zt&&(Zt.boneTexture===null&&Zt.computeBoneTexture(),xt.setValue(H,"boneTexture",Zt.boneTexture,tt))}Z.isBatchedMesh&&(xt.setOptional(H,Z,"batchingTexture"),xt.setValue(H,"batchingTexture",Z._matricesTexture,tt),xt.setOptional(H,Z,"batchingIdTexture"),xt.setValue(H,"batchingIdTexture",Z._indirectTexture,tt),xt.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&xt.setValue(H,"batchingColorTexture",Z._colorsTexture,tt));let qn=$.morphAttributes;if((qn.position!==void 0||qn.normal!==void 0||qn.color!==void 0)&&ie.update(Z,$,Lt),(Cn||we.receiveShadow!==Z.receiveShadow)&&(we.receiveShadow=Z.receiveShadow,xt.setValue(H,"receiveShadow",Z.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&B.environment!==null&&(vn.envMapIntensity.value=B.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=DA()),Cn){if(xt.setValue(H,"toneMappingExposure",b.toneMappingExposure),we.needsLights&&ds(vn,Ri),Ne&&q.fog===!0&&be.refreshFogUniforms(vn,Ne),be.refreshMaterialUniforms(vn,q,he,ce,w.state.transmissionRenderTarget[R.id]),we.needsLights&&we.numLightProbeGrids>0){let Zt=y,bn=0;for(let _i of w.state.lightProbeGridArray)_i.texture!==null&&(Zt.textures[bn]=_i.texture,Zt.min[bn]=_i.boundingBox.min,Zt.max[bn]=_i.boundingBox.max,Zt.resolution[bn]=_i.resolution,bn++);for(let _i in Zt)Zt[_i].length=bn;vn.probesSH.value=Zt.textures,vn.probesMin.value=Zt.min,vn.probesMax.value=Zt.max,vn.probesResolution.value=Zt.resolution}Pa.upload(H,dn(we),vn,tt)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(Pa.upload(H,dn(we),vn,tt),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&xt.setValue(H,"center",Z.center),xt.setValue(H,"modelViewMatrix",Z.modelViewMatrix),xt.setValue(H,"normalMatrix",Z.normalMatrix),xt.setValue(H,"modelMatrix",Z.matrixWorld),q.uniformsGroups!==void 0){let Zt=q.uniformsGroups;for(let bn=0,_i=Zt.length;bn<_i;bn++){let on=Zt[bn];ve.update(on,Lt),ve.bind(on,Lt)}}return Lt}function ds(R,B){R.ambientLightColor.needsUpdate=B,R.lightProbe.needsUpdate=B,R.sunLights.needsUpdate=B,R.sunLightShadows.needsUpdate=B,R.directionalLights.needsUpdate=B,R.directionalLightShadows.needsUpdate=B,R.pointLights.needsUpdate=B,R.pointLightShadows.needsUpdate=B,R.spotLights.needsUpdate=B,R.spotLightShadows.needsUpdate=B,R.rectAreaLights.needsUpdate=B,R.hemisphereLights.needsUpdate=B}function rr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return K},this.setRenderTargetTextures=function(R,B,$){let q=Xe.get(R);q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),Xe.get(R.texture).__webglTexture=B,Xe.get(R.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:$,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,B){let $=Xe.get(R);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(R,B=0,$=0){K=R,W=B,k=$;let q=null,Z=!1,Ne=!1;if(R){let Fe=Xe.get(R);if(Fe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(H.FRAMEBUFFER,Fe.__webglFramebuffer),J.copy(R.viewport),de.copy(R.scissor),Pe=R.scissorTest,ye.viewport(J),ye.scissor(de),ye.setScissorTest(Pe),G=-1;return}else if(Fe.__webglFramebuffer===void 0)tt.setupRenderTarget(R);else if(Fe.__hasExternalTextures)tt.rebindTextures(R,Xe.get(R.texture).__webglTexture,Xe.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let Ye=R.depthTexture;if(Fe.__boundDepthTexture!==Ye){if(Ye!==null&&Xe.has(Ye)&&(R.width!==Ye.image.width||R.height!==Ye.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(R)}}let Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ne=!0);let $e=Xe.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray($e[B])?q=$e[B][$]:q=$e[B],Z=!0):R.samples>0&&tt.useMultisampledRTT(R)===!1?q=Xe.get(R).__webglMultisampledFramebuffer:Array.isArray($e)?q=$e[$]:q=$e,J.copy(R.viewport),de.copy(R.scissor),Pe=R.scissorTest}else J.copy(Ue).multiplyScalar(he).floor(),de.copy(Ve).multiplyScalar(he).floor(),Pe=Le;if($!==0&&(q=O),ye.bindFramebuffer(H.FRAMEBUFFER,q)&&ye.drawBuffers(R,q),ye.viewport(J),ye.scissor(de),ye.setScissorTest(Pe),Z){let Fe=Xe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,Fe.__webglTexture,$)}else if(Ne){let Fe=B;for(let Be=0;Be<R.textures.length;Be++){let $e=Xe.get(R.textures[Be]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Be,$e.__webglTexture,$,Fe)}}else if(R!==null&&$!==0){let Fe=Xe.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Fe.__webglTexture,$)}G=-1};function ps(R){let B=Xe.get(R);return(B.__readFormat!==R.format||B.__readType!==R.type)&&(B.__readFormat=R.format,B.__readType=R.type,B.__formatReadable=Ke.textureFormatReadable(R.format),B.__typeReadable=Ke.textureTypeReadable(R.type)),B}this.readRenderTargetPixels=function(R,B,$,q,Z,Ne,qe,Fe=0){if(!(R&&R.isWebGLRenderTarget)){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Be=Be[qe],Array.isArray(Be)&&(Be=Be[0])),Be){ye.bindFramebuffer(H.FRAMEBUFFER,Be);try{let $e=R.textures[Fe],Ye=$e.format,Et=$e.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let Ze=ps($e);if(Ze.__formatReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ze.__typeReadable===!1){ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=R.width-q&&$>=0&&$<=R.height-Z&&H.readPixels(B,$,q,Z,ge.convert(Ye),ge.convert(Et),Ne)}finally{let $e=K!==null?Xe.get(K).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(R,B,$,q,Z,Ne,qe,Fe=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=Xe.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&qe!==void 0&&(Be=Be[qe],Array.isArray(Be)&&(Be=Be[0])),Be)if(B>=0&&B<=R.width-q&&$>=0&&$<=R.height-Z){ye.bindFramebuffer(H.FRAMEBUFFER,Be);let $e=R.textures[Fe],Ye=$e.format,Et=$e.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Fe);let Ze=ps($e);if(Ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.bufferData(H.PIXEL_PACK_BUFFER,Ne.byteLength,H.STREAM_READ),H.readPixels(B,$,q,Z,ge.convert(Ye),ge.convert(Et),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ne=K!==null?Xe.get(K).__webglFramebuffer:null;ye.bindFramebuffer(H.FRAMEBUFFER,ne);let De=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await yx(H,De,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,_t),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Ne),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(_t),H.deleteSync(De),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,B=null,$=0){let q=Math.pow(2,-$),Z=Math.floor(R.image.width*q),Ne=Math.floor(R.image.height*q),qe=B!==null?B.x:0,Fe=B!==null?B.y:0;tt.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,$,0,0,qe,Fe,Z,Ne),ye.unbindTexture()},this.copyTextureToTexture=function(R,B,$=null,q=null,Z=0,Ne=0){let qe,Fe,Be,$e,Ye,Et,Ze,_t,ne,De=R.isCompressedTexture?R.mipmaps[Ne]:R.image;if($!==null)qe=$.max.x-$.min.x,Fe=$.max.y-$.min.y,Be=$.isBox3?$.max.z-$.min.z:1,$e=$.min.x,Ye=$.min.y,Et=$.isBox3?$.min.z:0;else{let xt=Math.pow(2,-Z);qe=Math.floor(De.width*xt),Fe=Math.floor(De.height*xt),R.isDataArrayTexture?Be=De.depth:R.isData3DTexture?Be=Math.floor(De.depth*xt):Be=1,$e=0,Ye=0,Et=0}q!==null?(Ze=q.x,_t=q.y,ne=q.z):(Ze=0,_t=0,ne=0);let _e=ge.convert(B.format),ct=ge.convert(B.type),we;B.isData3DTexture?(tt.setTexture3D(B,0),we=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(tt.setTexture2DArray(B,0),we=H.TEXTURE_2D_ARRAY):(tt.setTexture2D(B,0),we=H.TEXTURE_2D),ye.activeTexture(H.TEXTURE0),ye.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),ye.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ye.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);let Pt=ye.getParameter(H.UNPACK_ROW_LENGTH),dt=ye.getParameter(H.UNPACK_IMAGE_HEIGHT),kt=ye.getParameter(H.UNPACK_SKIP_PIXELS),Lt=ye.getParameter(H.UNPACK_SKIP_ROWS),pn=ye.getParameter(H.UNPACK_SKIP_IMAGES);ye.pixelStorei(H.UNPACK_ROW_LENGTH,De.width),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,De.height),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,$e),ye.pixelStorei(H.UNPACK_SKIP_ROWS,Ye),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,Et);let Cn=R.isDataArrayTexture||R.isData3DTexture,Ri=B.isDataArrayTexture||B.isData3DTexture;if(R.isDepthTexture){let xt=Xe.get(R),vn=Xe.get(B),qn=Xe.get(xt.__renderTarget),Zt=Xe.get(vn.__renderTarget);ye.bindFramebuffer(H.READ_FRAMEBUFFER,qn.__webglFramebuffer),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,Zt.__webglFramebuffer);for(let bn=0;bn<Be;bn++)Cn&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(R).__webglTexture,Z,Et+bn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Xe.get(B).__webglTexture,Ne,ne+bn)),H.blitFramebuffer($e,Ye,$e+qe,Ye+Fe,Ze,_t,Ze+qe,_t+Fe,H.DEPTH_BUFFER_BIT,H.NEAREST);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||R.isRenderTargetTexture||Xe.has(R)){let xt=Xe.get(R),vn=Xe.get(B);ye.bindFramebuffer(H.READ_FRAMEBUFFER,I),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,z);for(let qn=0;qn<Be;qn++)Cn?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,xt.__webglTexture,Z,Et+qn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,xt.__webglTexture,Z),Ri?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,vn.__webglTexture,Ne,ne+qn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,vn.__webglTexture,Ne),Z!==0?H.blitFramebuffer($e,Ye,$e+qe,Ye+Fe,Ze,_t,Ze+qe,_t+Fe,H.COLOR_BUFFER_BIT,H.NEAREST):Ri?H.copyTexSubImage3D(we,Ne,Ze,_t,ne+qn,$e,Ye,qe,Fe):H.copyTexSubImage2D(we,Ne,Ze,_t,$e,Ye,qe,Fe);ye.bindFramebuffer(H.READ_FRAMEBUFFER,null),ye.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Ri?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(we,Ne,Ze,_t,ne,qe,Fe,Be,_e,ct,De.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(we,Ne,Ze,_t,ne,qe,Fe,Be,_e,De.data):H.texSubImage3D(we,Ne,Ze,_t,ne,qe,Fe,Be,_e,ct,De):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Ne,Ze,_t,qe,Fe,_e,ct,De.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Ne,Ze,_t,De.width,De.height,_e,De.data):H.texSubImage2D(H.TEXTURE_2D,Ne,Ze,_t,qe,Fe,_e,ct,De);ye.pixelStorei(H.UNPACK_ROW_LENGTH,Pt),ye.pixelStorei(H.UNPACK_IMAGE_HEIGHT,dt),ye.pixelStorei(H.UNPACK_SKIP_PIXELS,kt),ye.pixelStorei(H.UNPACK_SKIP_ROWS,Lt),ye.pixelStorei(H.UNPACK_SKIP_IMAGES,pn),Ne===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(we),ye.unbindTexture()},this.initRenderTarget=function(R){Xe.get(R).__webglFramebuffer===void 0&&tt.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?tt.setTextureCube(R,0):R.isData3DTexture?tt.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?tt.setTexture2DArray(R,0):tt.setTexture2D(R,0),ye.unbindTexture()},this.resetState=function(){W=0,k=0,K=null,ye.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ji}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}});function cv({renderer:s,maxDpr:e=Math.min(window.devicePixelRatio||1,1.75),minDpr:t=1,minFps:n=42,onLevel:i=()=>{},warmup:r=900,maxLevel:o=4}={}){let a=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,l=a?Math.max(t,e*.8):e,c=a?1:0,h=()=>{s.setPixelRatio(l),i(c,l)};a&&h();let d=0,f=0,u=0,p=0,g=0,m=0;return{get level(){return c},get dpr(){return l},weak:a,frame(v=performance.now()){if(!p){p=v,u=v;return}let S=v-u;if(u=v,document.hidden||S>250){d=0,f=0,m=0;return}if(!(v-p<r||c>=o)){if(!d){d=v,f=0;return}if(f++,v-d>1200){let y=f*1e3/(v-d);if(d=v,f=0,m=y<n?m+1:0,g>=6&&m===1&&y>=n*.7)return;y<n&&l>t+.01?(l=Math.max(t,l*.75),c++,g=0,h()):y<n*.7&&c<o?(c++,g=0,i(c,l)):g=Math.min(7,g+1)}}}}}var hv=Jt(()=>{});var uv,fv=Jt(()=>{us();uv={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ue(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`}});var Na,Fm=Jt(()=>{Na={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Gi,LA,Um,NA,Nr,Fa=Jt(()=>{us();Gi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},LA=new ls(-1,1,1,-1,0,1),Um=class extends sn{constructor(){super(),this.setAttribute("position",new yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new yt([0,2,0,0,2,0],2))}},NA=new Um,Nr=class{constructor(e){this._mesh=new pt(NA,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,LA)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var So,Om=Jt(()=>{us();Fa();So=class extends Gi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof en?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=tr.clone(e.uniforms),this.material=new en({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Nr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Rc,If,dv=Jt(()=>{Fa();Rc=class extends Gi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},If=class extends Gi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var Df,pv=Jt(()=>{us();Fm();Om();dv();Df=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ue);this._width=n.width,this._height=n.height,t=new fn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Sn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new So(Na),this.copyPass.material.blending=Qs,this.timer=new ac}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Rc!==void 0&&(o instanceof Rc?n=!0:o instanceof If&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var Lf,mv=Jt(()=>{us();Fa();Lf=class extends Gi{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ge}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var gv,_v=Jt(()=>{us();gv={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ge(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Ua,xv=Jt(()=>{us();Fa();Fm();_v();Ua=class s extends Gi{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new ue(e.x,e.y):new ue(256,256),this.clearColor=new Ge(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new fn(r,o,{type:Sn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new fn(r,o,{type:Sn,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new fn(r,o,{type:Sn,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=gv;this.highPassUniforms=tr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new en({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ue(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1),new U(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=tr.clone(Na.uniforms),this.blendMaterial=new en({uniforms:this.copyUniforms,vertexShader:Na.vertexShader,fragmentShader:Na.fragmentShader,premultipliedAlpha:!0,blending:hc,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ge,this._oldClearAlpha=1,this._basic=new Er,this._fsQuad=new Nr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new ue(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new en({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new ue(.5,.5)},direction:{value:new ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new en({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Ua.BlurDirectionX=new ue(1,0);Ua.BlurDirectionY=new ue(0,1)});var Cc,vv=Jt(()=>{Cc={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`}});var Nf,yv=Jt(()=>{us();Fa();vv();Nf=class extends Gi{constructor(){super(),this.isOutputPass=!0,this.uniforms=tr.clone(Cc.uniforms),this.material=new Ma({name:Cc.name,uniforms:this.uniforms,vertexShader:Cc.vertexShader,fragmentShader:Cc.fragmentShader}),this._fsQuad=new Nr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},At.getTransfer(this._outputColorSpace)===Ft&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===uc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===fc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===mc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===gc?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===pc&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});function Oa(s){s=As(s,0,1);let e=0;for(;e<nr.length-2&&s>nr[e+1].p;)e++;let t=nr[e],n=nr[e+1],i=(s-t.p)/(n.p-t.p),r=Nt(.12,.88,i),o={i:e,t:r,raw:i};for(let a of FA)o[a]=zn(t[a],n[a],r);if(o.land=zn(t.land,n.land,e===3||e===4?Nt(0,1,i):r),o.cam=t.cam.map((a,l)=>zn(a,n.cam[l],r)),o.tgt=t.tgt.map((a,l)=>zn(a,n.tgt[l],r)),(e===1||e===2)&&(o.cam[1]+=Math.sin(Math.PI*r)*(e===1?4.7:2)),o.pan=zn([0,.34,-.36,.32,-.35,.35][e],[.34,-.36,.32,-.35,.35,-.32][e],r),o.race=As((s-.76)/.14,0,1),o.rival=o.buoys=Nt(.693,.757,s)*(1-Nt(.914,.975,s)),s>.64){let a=[[.64,...nr[4].cam,...nr[4].tgt,40,40,-.35],[.705,-15,5,7,0,1,-1,42,50,.03],[.763,-16,10,14,-1,.3,-5,46,76,.32],[.815,-4,19,21,.4,0,-5.5,42,77,.36],[.864,10,20,16,1.9,0,-5.5,44,74,.25],[.9,2,28,8,0,0,-5.5,44,84,0],[.945,-9,14,-14,-2,0,-4,43,60,-.32],[1,-17,4.2,-17,1,1.3,1,38,61,-.32]],l=0;for(;l<a.length-2&&s>a[l+1][0];)l++;let c=a[l],h=a[l+1],d=Nt(c[0],h[0],s),f=c.map((p,g)=>zn(p,h[g],d));o.cam=f.slice(1,4),o.tgt=f.slice(4,7),o.fov=f[7],o.mfov=f[8],o.pan=f[9];let u=Nt(.902,1,s);o.rest=u,o.rate=(22+16*Nt(.68,.77,s))*(1-u),o.speed=zn(4.4+1.6*Nt(.68,.77,s),.7,u),o.land=15-335*Nt(.64,.81,s)-122*Nt(.81,1,s)}return o.ca=0,o.blur=0,o.bloom*=.62,o}function Fr(s,e,t){let n=e<1?0:1,i=As(e-n,0,1);return Sv.setHex(Uf[n][s]),Mv.setHex(Uf[n+1][s]),t.copy(Sv).lerp(Mv,i)}function bv(s,e){let t=e<1?0:1,n=As(e-t,0,1);return zn(Uf[t][s],Uf[t+1][s],n)}function UA(s,e,t,n,i){let a=[],l=[],c=[],h=new Ge(n),d=new Ge(i);for(let u=0;u<=110;u++){let p=u/110,g=-s/2+p*s,m=Math.sin(Math.PI*Math.pow(p,.92)),_=e*Math.pow(m,.62),v=t*Math.pow(m,.42);for(let S=0;S<=14;S++){let y=S/14*Math.PI;a.push(g,-v*Math.sin(y),_*Math.cos(y));let w=y<.32||y>Math.PI-.32?h:d;l.push(w.r,w.g,w.b)}}for(let u=0;u<110;u++)for(let p=0;p<14;p++){let g=u*15+p,m=g+14+1;c.push(g,g+1,m,m,g+1,m+1)}let f=new sn;return f.setAttribute("position",new yt(a,3)),f.setAttribute("color",new yt(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function OA(s,e,t,n,i,r){let a=[],l=[],c=[],h=new Ge(i),d=new Ge(r);for(let u=0;u<=110;u++){let p=u/110,g=-s/2+p*s,m=Math.sin(Math.PI*Math.pow(p,.92)),_=e*Math.pow(m,.62)*.98,v=p>t&&p<n?d:h;a.push(g,.002,_,g,.002,-_),l.push(v.r,v.g,v.b,v.r,v.g,v.b)}for(let u=0;u<110;u++){let p=u*2;c.push(p,p+2,p+1,p+1,p+2,p+3)}let f=new sn;return f.setAttribute("position",new yt(a,3)),f.setAttribute("color",new yt(l,3)),f.setIndex(c),f.computeVertexNormals(),f}function BA(s){return s.onBeforeCompile=e=>{e.uniforms.uRim=Av,e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 uRim;
void main() {`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
 totalEmissiveRadiance += uRim * pow(1.0 - clamp(dot(normal, normalize(vViewPosition)), 0., 1.), 4.0) * .54;`)},s}function bo(s,e,t,n,i,r,o,a,l={}){let h=[],d=[];for(let u=0;u<=260;u++){let p=zn(s,e,u/260),g=0,m=1,_=r;g=.62*Math.sin(p*_*.8+o)+.28*Math.sin(p*_*1.9+o*2.3)+.1*Math.sin(p*_*4.1+o*3.7),g=g*.9+.1*Math.cos(p*_*.31+o*5);let v=n+i*(.55+.45*g);l.taper&&(v*=l.taper(p)),h.push(p,v,t+(l.zw?Math.sin(p*.004+o)*l.zw:0),p,-4,t)}for(let u=0;u<260;u++){let p=u*2;d.push(p,p+1,p+2,p+1,p+3,p+2)}let f=new sn;return f.setAttribute("position",new yt(h,3)),f.setIndex(d),f.computeVertexNormals(),new pt(f,new Er({color:a,side:wi,fog:!0}))}function HA(s,e){let t=new ni,n=(o,a,l,c,h,d,f=s)=>{let u=new pt(new mi(o,a,l),f);return u.position.set(c,h+a/2,d),t.add(u),u},i=(o,a,l,c,h,d)=>{let f=new Rr;f.moveTo(-o/2,0),f.lineTo(-o/2+o*.12,a*.35),f.lineTo(-o*.28,a*.35),f.lineTo(-o*.2,a*.7),f.lineTo(0,a),f.lineTo(o*.2,a*.7),f.lineTo(o*.28,a*.35),f.lineTo(o/2-o*.12,a*.35),f.lineTo(o/2,0),f.lineTo(-o/2,0);let u=new pt(new po(f,{depth:l,bevelEnabled:!1}),s);u.position.set(c,h,d-l/2),t.add(u)};n(150,26,34,0,0,0),i(26,18,6,-30,26,-14),i(26,18,6,-2,26,-14),i(22,15,6,24,26,-14),n(46,14,30,-55,0,2);let r=(o,a,l,c,h)=>{let d=new pt(new Ks(o,o*1.05,a,18),s);if(d.position.set(l,a/2,c),t.add(d),h){let f=new pt(new va(o*1.1,o*1.6,16),e);f.position.set(l,a+o*.8,c),t.add(f)}};return r(13,40,78,4,!1),r(7,58,-18,10,!0),n(12,50,12,40,0,12),n(10,34,10,-78,0,-4),t}function VA(s,e){let t=new ni,n=new Rr,i=118,r=12.5;n.moveTo(-i,-3),n.lineTo(-i,r),n.lineTo(i,r),n.lineTo(i,-3),n.lineTo(-i,-3);let o=[-69,-46,-23,0,23,46,69];for(let f of o){let g=new uo;g.moveTo(f-9,-3),g.lineTo(f+9,-3),g.lineTo(f+9,2.2),g.absarc(f,2.2,9,0,Math.PI,!1),g.lineTo(f-9,-3),n.holes.push(g)}let a=new po(n,{depth:9,bevelEnabled:!1,curveSegments:24});a.translate(0,0,-4.5);let l=new pt(a,s);l.rotation.y=Math.PI/2,t.add(l);let c=new pt(new mi(.7,1.2,236),s);c.position.set(4.2,r+.6,0),t.add(c);let h=c.clone();h.position.x=-4.2,t.add(h);for(let f=0;f<o.length+1;f++){let u=f===0?-80.5:f===o.length?80.5:(o[f-1]+o[f])/2,p=new pt(new Ks(2.4,2.6,5,3),s);p.position.set(-6.2,-.5,u),p.rotation.y=Math.PI/2,t.add(p)}for(let f of[-5.5,5.5]){let u=new pt(new Ks(3.6,3.8,26,20),s);u.position.set(f,13,112),t.add(u);let p=new pt(new tc([new ue(3.9,0),new ue(4.2,1.5),new ue(3,3.8),new ue(1.2,5.2),new ue(1.6,6.4),new ue(.6,7.6),new ue(.15,10)],20),e);p.position.set(f,26,112),t.add(p)}let d=new pt(new mi(9,20,6),s);return d.position.set(0,10,112),t.add(d),t}function Rv(s,e={}){let t=!!e.mobile,n=!!e.reduced,i=new Da({canvas:s,antialias:!1,powerPreference:"high-performance",alpha:!1});i.toneMapping=_o,i.toneMappingExposure=1,i.outputColorSpace=di;let r=e.maxDpr||(t?1.5:1.6),o=1,a=1,l=1,c=new qs;c.fog=new Ol(8947848,.003);let h=new pi(38,1,.1,6e3),d=h.clone(),f=new rc(8425648,2105378,.9);c.add(f);let u=new ba(16762512,1.4);c.add(u),c.add(u.target);let p=new ba(9414358,.35);p.position.set(-1,.6,-.4),c.add(p);let g=new U,m={uZen:{value:new Ge},uHor:{value:new Ge},uGlow:{value:new Ge},uSunCol:{value:new Ge},uSunDir:{value:g},uTime:{value:0},uGlare:{value:1}},_={value:new Ge};Av=_;let v=new en({uniforms:m,side:Xn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vD; void main(){ vD = normalize((modelMatrix * vec4(position,1.)).xyz - cameraPosition); vec4 p = projectionMatrix * viewMatrix * modelMatrix * vec4(position,1.); gl_Position = p.xyww; }",fragmentShader:Bm+Tv+"varying vec3 vD; void main(){ vec3 d = normalize(vD); gl_FragColor = vec4(skyCol(d), 1.); }"}),S=new pt(new mo(3e3,48,24),v);S.frustumCulled=!1,S.renderOrder=-10,c.add(S);let y=new ni;c.add(y),y.add(bo(-700,3200,-520,40,150,.0042,1.3,2765638,{taper:ne=>Nt(-900,-200,ne)})),y.add(bo(-700,3200,-300,15,95,.0065,2.7,3357002,{taper:ne=>Nt(-800,-150,ne)})),y.add(bo(-600,3200,560,60,210,.0036,4.1,2765638,{taper:ne=>Nt(-900,-100,ne)})),y.add(bo(-600,3200,330,20,120,.006,5.9,3488331,{taper:ne=>Nt(-700,-50,ne)}));let T=bo(-900,900,0,30,120,.006,7.7,2896967);T.rotation.y=Math.PI/2,T.position.x=2600,y.add(T);let w=new xn({color:2962214,roughness:1});for(let ne of[-1,1]){let De=new pt(new ts(6e3,900),w);De.rotation.x=-Math.PI/2,De.position.set(1e3,.7,ne*516),c.add(De)}let x=t?350:540,M=147,A=()=>(M=M*16807%2147483647)/2147483647,b=new sn,P=[],L=[],O=[],I=new ec(1,0),z=I.attributes.position;function W(ne,De,_e,ct,we,Pt,dt){for(let kt=0;kt<z.count;kt++){let Lt=z.getX(kt),pn=z.getY(kt),Cn=z.getZ(kt),Ri=1+.14*Math.sin(Lt*4+pn*7+Cn*13+ne*11);P.push(ne+Ri*ct*Lt,De+Ri*we*pn,_e+Ri*Pt*Cn),O.push(Lt,pn,Cn);let xt=dt*(.92+.19*pn+.09*Lt);L.push(xt,xt*1.04,xt*.95)}}W(0,.1,0,.53,.52,.56,.73),W(0,-.37,0,.048,.55,.048,.4);for(let ne=0;ne<20;ne++){let De=ne/20,_e=ne*2.39996,ct=.64*Math.sqrt(1-De*De),we=.26+.14*A();W(ct*Math.cos(_e),-.18+De*.88+A()*.11,ct*Math.sin(_e),we,we*1.24,we,.82+De*.25+A()*.21)}I.dispose();for(let[ne,De]of[["position",P],["color",L],["normal",O]])b.setAttribute(ne,new yt(De,3));let k=new Js(b,new xn({roughness:1,vertexColors:!0}),x),K=new pt(new mi(2300,2.4,6),new xn({color:6050124}));K.position.set(0,-.27,67),c.add(K);let G=K.clone();G.position.z=-67,c.add(G);let C=bo(-560,1400,102,4,5,.054,3.8,2701350);c.add(C),k.frustumCulled=!1,c.add(k);let J=[];{let ne=new Ge,De=[2042652,2503455,2898468,1779225,3226406];for(let _e=0;_e<x;_e++){let ct=_e%2?1:-1,we=A()<.12,Pt=A();J.push({x:_e/x*900-300+A()*5,z:ct*(82+Pt*36),sx:we?1.6+A()*.8:3+A()*3.4,sy:we?5.4+A()*2.8:3.2+A()*2.9,rot:A()*6}),k.setColorAt(_e,ne.setHex(De[_e%De.length]))}}let de=new xn({color:9852490,roughness:.95}),Pe=new xn({color:15130836,roughness:.6}),N=new ni;c.add(N);let Q=VA(de,Pe);N.add(Q);let se=HA(new xn({color:10115664,roughness:1}),new xn({color:3881792,roughness:.8}));se.position.set(340,66,300),se.rotation.y=-.15,N.add(se);let ce=bo(-300,1100,272,52,30,.008,3.3,3291208);N.add(ce);let he=new mi(1,1,1);he.translate(0,.5,0);let Re=new Rr;Re.moveTo(-.52,0),Re.lineTo(.52,0),Re.lineTo(0,1),Re.lineTo(-.52,0);let et=new po(Re,{depth:1,bevelEnabled:!1});et.translate(0,0,-.5);let Ue=120,Ve=new Js(he,new xn({roughness:1}),Ue),Le=new Js(et,new xn({color:7223856,roughness:.9}),Ue);{let ne=new It,De=new ii,_e=new Ge,ct=[14207925,13218970,14866114,12166284,13678752,15260872];for(let we=0;we<Ue;we++){let Pt=we%3,dt=18+Math.floor(we/3)*10.5+Math.random()*3,kt=80+Pt*13+Math.random()*3,Lt=7+Math.random()*3,pn=8+Math.random()*7+Pt*2,Cn=9;ne.compose(new U(dt,.7,kt),De.identity(),new U(Lt,pn,Cn)),Ve.setMatrixAt(we,ne),Ve.setColorAt(we,_e.setHex(ct[we%ct.length])),ne.compose(new U(dt,.7+pn,kt),De.identity(),new U(Lt,4+Math.random()*3,Cn)),Le.setMatrixAt(we,ne)}}N.add(Ve,Le);let j=new ni,pe=new pt(new mi(46,22,16),new xn({color:10378576,roughness:1}));pe.position.set(0,11,0),j.add(pe);let xe=new pt(new mi(9,50,9),pe.material);xe.position.set(-24,25,0),j.add(xe);let V=new pt(new va(5.5,16,8),new xn({color:3099204,roughness:.7}));V.position.set(-24,58,0),j.add(V),j.position.set(150,.7,104),N.add(j);let Te=90,Qe=new Js(new mo(.2,12,8),new xn({color:16738874,roughness:.4,emissive:4198400}),Te);Qe.frustumCulled=!1,c.add(Qe);let Oe=new Of(c,{hull:15722972,stripe:7216683,deck:15262162,suit:1582138,blade:"#6e1e2b",bladeStripe:"#efe6d2",phase:.05}),ze=new Of(c,{hull:15909424,stripe:1976900,deck:15325600,suit:3100478,blade:"#e9e2cf",bladeStripe:"#2f4f3e",phase:.62,z:-11});ze.setVisible(!1);let rt=new Set;for(let ne of[ze.boat,...ze.parts])ne.traverse(De=>{if(De.isMesh)for(let _e of[De.material].flat())rt.add(_e)});let at=new ni;c.add(at);let H=new xn({color:16446425}),mt=new xn({color:12921882});for(let ne of[-16.5,-5.5,5.5]){for(let _e=0;_e<5;_e++){let ct=new pt(new Ks(_e?.07:.32,_e?.07:.4,_e?.35:.36,16),_e%2?H:mt);ct.position.set(0,_e*.35,ne),at.add(ct)}let De=new pt(new mi(.8,.36,.025),mt);De.position.set(-.39,1.41,ne),at.add(De)}let it=t?192:448,Ke=new Float32Array(it*3),ye=new Float32Array(it*3),Mt=new sn;Ke.fill(-5),Mt.setAttribute("position",new zi(Ke,3));let Xe=new Vl(Mt,new xa({color:15333887,size:t?.055:.035,opacity:.68,transparent:!0,depthWrite:!1}));Xe.frustumCulled=!1,c.add(Xe);let tt=0;function D(ne,De){for(let _e=0;_e<Ke.length;_e+=3)Ke[_e+1]>0&&(Ke[_e]+=(ye[_e]-De)*ne,ye[_e+1]-=9.81*ne,Ke[_e+1]+=ye[_e+1]*ne,Ke[_e+2]+=ye[_e+2]*ne,Ke[_e+1]<0&&(Ke[_e+1]=-5));for(let _e of[Oe,ze])if(_e.visible)for(let ct of _e.seats){if(ct.ev!=="exit"&&ct.ev!=="catch")continue;let we=ct.bladeCenter,Pt=ct.bladeDir;for(let dt=0;dt<it/16;dt++){let kt=tt++%it*3,Lt=(Math.random()-.5)*.49;Ke[kt]=we.x+Pt.x*Lt,Ke[kt+1]=.025,Ke[kt+2]=we.z+Pt.z*Lt,ye[kt]=Math.random()*1.8-1,ye[kt+1]=.45+Math.random()*(ct.ev==="exit"?1.65:1),ye[kt+2]=Pt.z*(Math.random()*1.5-.55)}}Mt.attributes.position.needsUpdate=!0}let E=t?256:384,X=84,me=X/E,le={type:Sn,format:Vi,minFilter:An,magFilter:An,depthBuffer:!1,stencilBuffer:!1,wrapS:Bi,wrapT:Bi},be=new fn(E,E,le),Ee=new fn(E,E,le),Y=28,re=[];for(let ne=0;ne<Y;ne++)re.push(new $t);let Se=new en({uniforms:{uPrev:{value:null},uTexel:{value:new ue(1/E,1/E)},uShift:{value:new ue},uDrops:{value:re},uCount:{value:0},uSize:{value:X},uC2:{value:.05},uDamp:{value:.9965}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform sampler2D uPrev; uniform vec2 uTexel, uShift; uniform vec4 uDrops[${Y}]; uniform int uCount; uniform float uSize, uC2, uDamp;
      void main(){
        vec2 uv = vUv + uShift;
        float inside = step(0., uv.x) * step(uv.x, 1.) * step(0., uv.y) * step(uv.y, 1.);
        vec4 c = texture2D(uPrev, uv) * inside;
        float h = c.r, hp = c.g;
        float n = texture2D(uPrev, uv + vec2(uTexel.x, 0.)).r + texture2D(uPrev, uv - vec2(uTexel.x, 0.)).r + texture2D(uPrev, uv + vec2(0., uTexel.y)).r + texture2D(uPrev, uv - vec2(0., uTexel.y)).r;
        float nh = (2. * h - hp + uC2 * (n - 4. * h)) * uDamp;
        vec2 wp = (vUv - .5) * uSize;
        for (int i = 0; i < ${Y}; i++) { if (i >= uCount) break; vec4 d = uDrops[i]; vec2 dd = wp - d.xy; nh += d.w * exp(-dot(dd, dd) / (d.z * d.z)); }
        vec2 e = min(vUv, 1. - vUv); float edge = smoothstep(0., .05, min(e.x, e.y));
        gl_FragColor = vec4(clamp(nh, -2., 2.) * edge, h * edge, 0., 1.);
      }`}),F=new ts(2,2),ie=new qs,te=new pt(F,Se);te.frustumCulled=!1,ie.add(te);let Ce=new ls(-1,1,1,-1,0,1),ge=!0,Ae=new fn(4,4,{type:Sn,samples:0}),ve=new It,fe=new Wl(document.createElement("canvas")),ee=Object.assign({},m,{uSim:{value:null},uSimOff:{value:0},uSimSize:{value:X},uSimTexel:{value:me},uSimOn:{value:1},uXR:{value:0},uRefl:{value:Ae.texture},uTexMat:{value:ve},uTravel:{value:0},uDeep:{value:new Ge},uFogC:{value:new Ge},uFogD:{value:.003},uRes:{value:new ue(1,1)},uRace:{value:new U},uWord:{value:fe},uWordA:{value:0},uWordBase:{value:.4},uWordCol:{value:new Ge(15986146)},uWind:{value:.3}}),ae=new en({uniforms:ee,fog:!1,vertexShader:"uniform mat4 uTexMat; varying vec3 vW; varying vec4 vRC; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; vRC = uTexMat * w; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Bm+Tv+`
      uniform sampler2D uSim, uRefl, uWord; uniform float uXR, uSimOff, uSimSize, uSimTexel, uSimOn, uTravel, uFogD, uWordA, uWordBase, uWind;
      uniform vec3 uDeep, uFogC, uWordCol, uRace;
      float bowTrain(vec2 b,float jitter){
        float age=8.62-b.x;
        float flank=abs(b.y)-.24-.303*age;
        float wave=flank+(jitter-.48)*.24;
        float lead=exp(-abs(wave)*8./(1.+.13*max(age,0.)));
        float inner=exp(-abs(wave+.44)*6.);
        return (lead+.35*inner)*smoothstep(0.,2.2,age)*(1.-smoothstep(8.,34.,age));
      }
      float stern(vec2 at,float jitter){
        float age=-at.x-7.9;
        float offset=abs(at.y)-.17-.155*age+(jitter-.5)*.32;
        float band=exp(-abs(offset)*5./(1.+.064*max(0.,age)));
        return smoothstep(0.,1.4,age)*(1.-smoothstep(5.,46.,age))*band;
      } uniform vec2 uRes;
      varying vec3 vW; varying vec4 vRC;
      float simH(vec2 uv){ return texture2D(uSim, uv).r; }
      void main(){
        vec3 p = vW; vec3 toC = cameraPosition - p; float dist = length(toC); vec3 V = toC / dist;
        vec2 q = vec2(p.x + uTravel, p.z);
        // feine Kr\xE4uselung (analytische Ableitung von Sinuswellen) + Rauschen
        vec2 g = vec2(0.);
        vec2 d1 = normalize(vec2(1., .35)), d2 = normalize(vec2(.6, -1.)), d3 = normalize(vec2(-.3, 1.)), d4 = normalize(vec2(1., -.15));
        g += d1 * 1.7 * 0.010 * cos(dot(d1, q) * 1.7 - uTime * 1.6);
        g += d2 * 2.9 * 0.006 * cos(dot(d2, q) * 2.9 - uTime * 2.1);
        g += d3 * 5.3 * 0.003 * cos(dot(d3, q) * 5.3 - uTime * 2.8);
        g += d4 * 9.1 * 0.0016 * cos(dot(d4, q) * 9.1 - uTime * 3.7);
        float e = 0.35; float n0 = fbm(q * .55 + uTime * .05);
        g += vec2(fbm(q * .55 + vec2(e, 0.) + uTime * .05) - n0, fbm(q * .55 + vec2(0., e) + uTime * .05) - n0) / e * 0.05;
        g *= uWind * (1. - smoothstep(60., 600., dist) * .8);
        // Simulation (Puddles, Bugwelle, Finger)
        vec2 suv = vec2((p.x - uSimOff) / uSimSize + .5, p.z / uSimSize + .5);
        if (uSimOn > .5 && suv.x > 0. && suv.x < 1. && suv.y > 0. && suv.y < 1.) {
          float tx = 1. / ${E}.;
          float hx = simH(suv + vec2(tx, 0.)) - simH(suv - vec2(tx, 0.));
          float hz = simH(suv + vec2(0., tx)) - simH(suv - vec2(0., tx));
          vec2 ee = min(suv, 1. - suv); float edge = smoothstep(0., .08, min(ee.x, ee.y));
          g += vec2(hx, hz) / (2. * uSimTexel) * 0.55 * edge;
        }
        float wash=(stern(p.xz,n0)+uRace.y*stern(p.xz-vec2(uRace.x,-11.),n0))*uRace.z;
        float train=(bowTrain(p.xz,n0)+uRace.y*bowTrain(p.xz-vec2(uRace.x,-11.),n0))*uRace.z;
        g+=vec2(.043,.079)*train*cos(4.5*q.x+3.1*p.z+n0*3.);
        g+=vec2(.036,.16)*wash*sin(19.*p.z+uTime*4.+n0*11.);
        vec3 n = normalize(vec3(-g.x, 1., -g.y));
        float ndv = max(dot(n, V), 0.);
        float fres = 0.02 + 0.98 * pow(1. - ndv, 5.);
        // Short cross-ripples deform the image of the hull and rowers.
        // Fade sub-pixel waves before they alias near the horizon.
        float resolve = 1. - smoothstep(.042,.23,length(fwidth(q)));
        vec2 crosswind = vec2(q.x*1.8+q.y*2., q.y*6.-q.x*.65) + vec2(.37,-.69)*uTime;
        float capillary = (vnoise(crosswind + n0*4.)-.5)*resolve;
        vec2 ruv = vRC.xy / vRC.w + n.xz * vec2(.105,.205) * (1. - smoothstep(17., 160., dist) * .76);
        ruv += vec2(.017,.068)*capillary;
        ruv = clamp(ruv,vec2(.003),vec2(.997));
        vec3 refl = uXR > .5 ? skyCol(normalize(reflect(-V, n) * vec3(1., 1., 1.))) * 0.9 : texture2D(uRefl, ruv).rgb;
        // Suspended sediment scatters skylight. Keep the low sun at grazing angles.
        float fetch = smoothstep(5., 95., dist);
        if(uXR<.5){
          vec2 offset=vec2(.0016,.0032+.009*resolve+.011*abs(capillary));
          refl = refl*.42 + .29*(texture2D(uRefl, ruv+offset).rgb+texture2D(uRefl,ruv-offset).rgb);
        }
        // Preserve the dawn colour without reflecting the entire bank into the foreground.
        float glancing = .143 + .304*fres + .112*fetch;
        glancing *= 1. - .105*resolve*abs(capillary);
        float scatter = .78 + .3*n0 + .20*clamp(g.y*5.,-.65,.65);
        vec3 river = uDeep*vec3(1.09,1.24,1.22)*scatter + uFogC*.056;
        vec3 col = mix(river, refl, glancing*(1.-.24*wash));
        col=mix(col,vec3(.69,.85,.86),wash*(.055+.16*n0)*(.6+.4*sin(11.*p.z+uTime*2.+n0*15.)));
        float foam=clamp(train*(.075+.117*n0)*(.74+.26*sin(q.x*4.+p.z*6.)),0.,.26);
        // The bow wave breaks into scalloped, short-lived crests downwind.
        float crest = smoothstep(.47,.81,vnoise(crosswind*1.52 + n0*1.74));
        float aeration = clamp((train*.086+wash*.057)*resolve*crest,0.,.122);
        col=mix(col,vec3(.69,.80,.78),foam+aeration);
        // Sonnenglitzern
        vec3 R = reflect(-V, n); float sd = max(dot(R, uSunDir), 0.);
        // Keep the low dawn glow, filtering the sun lobe across distant ripples.
        float roughWater = clamp(.4 * wash + .26 * train,0.,1.);
        float specularWidth = min(1., (1.-resolve)*.55 + roughWater + 56.*fwidth(sd));
        float highlight = pow(sd,mix(392.,142.,specularWidth)) * mix(.672,.152,specularWidth);
        float skyGlow = pow(sd,63.) * (.094-.038*roughWater);
        col += uSunCol * (highlight + skyGlow) * smoothstep(-.05,.03,uSunDir.y);
        // Spiegelung der Wortmarke
        if (uWordA > 0.001) {
          vec2 sc = gl_FragCoord.xy / uRes; float dy = uWordBase - sc.y;
          if (dy > 0.) {
            vec2 wuv = vec2(sc.x + n.x * .05 + sin(sc.y * 160. + uTime * 2.) * .0016 * (1. + dy * 8.), uWordBase + dy * 1.02 + n.z * .02);
            float wa = texture2D(uWord, wuv).a;
            col = mix(col, uWordCol * (0.6 + 0.4 * refl), wa * uWordA * exp(-dy * 5.2) * 0.38);
          }
        }
        // Dunst
        float f = 1. - exp(-pow(dist * uFogD, 2.));
        // Only the distant horizon scatters sunlight. The nadir has no azimuth.
        vec3 horizon = normalize(vec3(-V.x,.015,-V.z));
        float lowAngle = (1.-smoothstep(.085,.42,V.y))*smoothstep(24.,156.,dist);
        vec3 fc = mix(uFogC,min(skyCol(horizon),uHor+uSunCol*.94),lowAngle);
        col = mix(col, mix(uFogC, fc, .6), f);
        gl_FragColor = vec4(col, 1.);
      }`}),Ie=new pt(new ts(6e3,6e3,1,1),ae);Ie.rotation.x=-Math.PI/2,Ie.frustumCulled=!1,c.add(Ie);let oe=Object.assign({},m,{uDens:{value:1},uTravel:ee.uTravel,uFogC:ee.uFogC,uH:{value:0}}),ke=new en({uniforms:oe,transparent:!0,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vW; void main(){ vec4 w = modelMatrix * vec4(position,1.); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:Bm+`uniform float uDens, uTravel, uTime, uH; uniform vec3 uFogC, uSunCol, uSunDir; varying vec3 vW;
      void main(){ vec2 q = vec2(vW.x + uTravel * 0.8, vW.z) * 0.018 + vec2(uTime * 0.012, uH);
        float n = fbm(q) * fbm(q * 2.3 + 4.);
        float d = length(vW - cameraPosition);
        vec3 Vv = normalize(vW - cameraPosition); float a = smoothstep(0.12, 0.5, n) * uDens * smoothstep(4., 30., d) * (1. - smoothstep(500., 1400., d)) * (1. - smoothstep(0.12, 0.45, abs(Vv.y)));
        vec3 V = normalize(vW - cameraPosition); float fw = pow(max(dot(V, uSunDir), 0.), 4.);
        gl_FragColor = vec4(mix(uFogC * 1.05, uSunCol * 1.2, fw * 0.6), a * 0.55); }`}),gt=[.9,2.6].map((ne,De)=>{let _e=new pt(new ts(3e3,3e3),ke.clone());return _e.material.uniforms=Object.assign({},oe,{uH:{value:De*3.7},uDens:{value:1}}),_e.rotation.x=-Math.PI/2,_e.position.y=ne,_e.frustumCulled=!1,_e.renderOrder=2,c.add(_e),_e}),nt=new Df(i);nt.renderTarget1.texture.type=Sn;let qt=new Lf(c,h);nt.addPass(qt);let tn=new Ua(new ue(256,256),.5,.65,.82);nt.addPass(tn);let Rt=new So({uniforms:{tDiffuse:{value:null},uSun:{value:new ue(.5,.5)},uSunVis:{value:0},uSunCol:{value:new Ge},uRays:{value:.5},uCA:{value:0},uBlur:{value:0},uVig:{value:.4},uTime:{value:0},uExpo:{value:1},uAspect:{value:1},uFade:{value:0}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }",fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 uSun; uniform float uSunVis, uRays, uCA, uBlur, uVig, uTime, uExpo, uAspect, uFade; uniform vec3 uSunCol; varying vec2 vUv;
      float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
      void main(){
        vec2 uv = vUv; vec2 c = uv - .5;
        float ca = uCA * 0.006 * (0.4 + length(c) * 2.);
        vec3 col;
        if (uBlur > .001) {
          vec3 acc = vec3(0.); float wsum = 0.;
          float band = smoothstep(.05, .5, abs(c.y) + abs(c.x) * .3);
          for (int i = 0; i < 9; i++) { float o = (float(i) / 8. - .5) * uBlur * 0.028 * band; float w = 1. - abs(float(i) / 8. - .5);
            vec2 su = uv + vec2(o, 0.);
            acc += vec3(texture2D(tDiffuse, su + c * ca).r, texture2D(tDiffuse, su).g, texture2D(tDiffuse, su - c * ca).b) * w; wsum += w; }
          col = acc / wsum;
        } else {
          col = vec3(texture2D(tDiffuse, uv + c * ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv - c * ca).b);
        }
        if (uRays * uSunVis > .001) {
          vec2 d = (uSun - uv) / 28. * .92; vec2 st = uv; float dec = 1., acc = 0.;
          float off = h(uv * 300. + uTime) ;
          st += d * off;
          for (int i = 0; i < 28; i++) { st += d; vec3 s = texture2D(tDiffuse, clamp(st, 0., 1.)).rgb; acc += max(dot(s, vec3(.3, .59, .11)) - .85, 0.) * dec; dec *= .955; }
          col += uSunCol * acc * uRays * uSunVis * .055;
        }
        col *= uExpo;
        float v = 1. - smoothstep(.2, .85, length(c * vec2(uAspect * .8, 1.)));
        col *= mix(1., v, uVig);
        col += (h(uv * 731.) - .5) * .004;
        col = mix(col, vec3(0.), uFade);
        gl_FragColor = vec4(col, 1.);
      }`});nt.addPass(Rt),nt.addPass(new Nf);let Ut=new So(uv);nt.addPass(Ut);let Me={p:0,ps:0,target:0,time:0,travel:0,mx:0,my:0,mxs:0,mys:0,running:!1,rate:17,speed:3,catchCb:null,heave:0},lt=Oa(0),Ct=[],ft={has:!1,x:0,z:0,px:0,pz:0,splash:0},Nn=new lc,Kt=new Ti(new U(0,1,0),0),Qt=new ue,Ot=new U,Rn=new Ge,Rs=new Ge,dn=0,Yt=0,Ai=0,ds=performance.now(),rr=0,ps=.4,R=new Ti(new U(0,1,0),0),B=null;function $(){let ne=s.getBoundingClientRect();o=Math.max(1,ne.width),a=Math.max(1,ne.height),l=Math.min(window.devicePixelRatio||1,r),i.setPixelRatio(l),i.setSize(o,a,!1),nt.setPixelRatio(l),nt.setSize(o,a),h.aspect=o/a,h.updateProjectionMatrix();let De=B&&B.level>=2?.32:.5;Ae.setSize(Math.max(1,Math.round(o*l*De)),Math.max(1,Math.round(a*l*De))),tn.setSize(Math.round(o*l*.5),Math.round(a*l*.5)),Ut.uniforms.resolution.value.set(1/(o*l),1/(a*l)),ee.uRes.value.set(o*l,a*l),Rt.uniforms.uAspect.value=o/a}function q(ne,De){let _e=ne.tod,ct=bv("el",_e),we=.24;g.set(Math.cos(ct)*Math.cos(we),Math.sin(ct),Math.cos(ct)*Math.sin(we)).normalize(),Fr("zen",_e,m.uZen.value),Fr("hor",_e,m.uHor.value),Fr("glow",_e,m.uGlow.value),Fr("sun",_e,Rn),m.uSunCol.value.copy(Rn),m.uGlare.value=1-Nt(1,2,_e)*.55,_.value.copy(Rn).multiplyScalar(.35+.25*Math.min(_e,1)),Fr("deep",_e,ee.uDeep.value),Fr("fogc",_e,ee.uFogC.value),c.fog.color.copy(ee.uFogC.value),c.fog.density=ne.fog,ee.uFogD.value=ne.fog*.85,f.color.copy(Fr("hemi",_e,Rs)),f.groundColor.copy(Fr("ground",_e,Rs)),f.intensity=1.24+_e*.34,u.color.copy(Rn),u.intensity=bv("sunI",_e),u.position.copy(g).multiplyScalar(100),u.target.position.set(0,0,0),tn.strength=ne.bloom,Rt.uniforms.uRays.value=ne.rays,Rt.uniforms.uCA.value=n?0:ne.ca,Rt.uniforms.uBlur.value=n?0:ne.blur,Rt.uniforms.uVig.value=ne.vig,Rt.uniforms.uExpo.value=ne.expo,Rt.uniforms.uSunCol.value.copy(Rn);for(let Pt of gt)Pt.material.uniforms.uDens.value=ne.mist;ee.uWordA.value=ne.word,ee.uWind.value=.59+Math.min(ne.speed/6,1)*.36}function Z(ne){Me.time+=ne,m.uTime.value=Me.time,Rt.uniforms.uTime.value=Me.time;let De=n?1:1-Math.exp(-ne*12);Me.ps+=(Me.target-Me.ps)*De,lt=Oa(Me.ps),Me.rate=lt.rate,Me.speed+=(lt.speed-Me.speed)*(1-Math.exp(-ne*1.5)),q(lt,ne),Me.mxs+=(Me.mx-Me.mxs)*(1-Math.exp(-ne*2.5)),Me.mys+=(Me.my-Me.mys)*(1-Math.exp(-ne*2.5));let _e=n?0:1,ct=lt.i===3||lt.i===2&&lt.t>.5,we=Math.sin(Pc*Oe.phase-.6),Pt=!ct&&_e?Math.min(1,Math.max(0,Me.speed/4)):0,dt=h.aspect<.95&&lt.i===0?-9*(1-lt.t)*Math.min((.95-h.aspect)/.5,1):0;if(Ye.on||h.position.set(lt.cam[0]+Math.sin(Me.time*.31)*.075*_e+Pt*.092*we,lt.cam[1]+Math.sin(Me.time*.47)*.035*_e+Pt*.015*Math.sin(Pc*Oe.phase)+Me.mys*.25,lt.cam[2]+dt+Me.mxs*.6),!Ye.on){let on=h.aspect<.95?Math.min((.95-h.aspect)/.45,1):0;h.fov=lt.fov+(lt.mfov-lt.fov)*on,h.updateProjectionMatrix();let an=o<=760&&a>520;h.projectionMatrix.elements[8]=an?0:-lt.pan,h.projectionMatrix.elements[9]=an?-(.305-.24*Nt(.854,.893,Me.ps)*(1-Nt(.907,.94,Me.ps)))*Nt(0,.1,Me.ps):-.045,h.projectionMatrixInverse.copy(h.projectionMatrix).invert()}Ye.on||h.lookAt(lt.tgt[0]+Me.mxs*.8,lt.tgt[1]-Me.mys*.3,lt.tgt[2]);let kt=Oe.phase,Lt=1+.16*Math.sin(Pc*kt-.6),pn=Me.speed*(n?0:1)*(Me.rate>1?Lt:1);Me.travel+=pn*ne,ee.uTravel.value=Me.travel,Me.heave=Math.sin(Pc*kt)*.008*Math.min(Me.rate/20,1),Ct.length=0;let Cn=n?0:Me.rate,Ri=Oe.phase;Oe.update(ne,Cn,lt.rest,Me.heave,Ct,ge&&!n),Me.catchCb&&Cn>1&&Ri>.9&&Oe.phase<.1&&Me.catchCb(Me.rate);let xt=lt.rival;if(ze.setVisible(xt>.02),ze.visible){ze.x=zn(44,1.65-1.42*Nt(.1,.53,lt.race)+.34*Nt(.53,.67,lt.race)-1.12*Nt(.67,.985,lt.race),Nt(.693,.757,Me.ps));let on=1-Nt(.916,.971,Me.ps);if(on<1||ze.wasFading)for(let an of rt)an.opacity=on,an.transparent=!0,an.depthWrite=on>.5;ze.wasFading=on<1,ze.update(ne,Cn*(.965+.022*Math.sin(Me.time)),lt.rest,Me.heave,Ct,ge&&!n)}if(at.visible=Me.ps>.793&&Me.ps<.955,at.position.x=8.8+(.9-Me.ps)*250/.14,ee.uRace.value.set(ze.x,xt,Math.min(1,Me.speed/5)),n||D(ne,pn),ge&&!n&&pn>.2){let on=.034*Math.min(pn/4,1.5)*(1+.21*we);Ct.push([Oe.x+8.6,Oe.z,.45,on],[Oe.x+4,Oe.z+.42,.5,on*.5],[Oe.x+4,Oe.z-.42,.5,on*.5],[Oe.x-8.4,Oe.z,.6,-on*.6]),ze.visible&&Ct.push([ze.x+8.6,ze.z,.45,on])}if(ft.has&&ge&&!n){let on=ft.x-ft.px,an=ft.z-ft.pz,Xi=Math.min(Math.hypot(on,an)*2.5,1.2);Xi>.01&&Ct.push([ft.x,ft.z,.6+Xi*.3,.05+Xi*.12]),ft.px=ft.x,ft.pz=ft.z}ft.splash>0&&(Ct.push([ft.x,ft.z,.9,.55]),ft.splash=0);let vn=900,qn=new It,Zt=new ii,bn=new es;for(let on=0;on<J.length;on++){let an=J[on],Xi=((an.x-Me.travel)%vn+vn)%vn-300;qn.compose(new U(Xi,.7+an.sy*.78,an.z),Zt.setFromEuler(bn.set(0,an.rot,0)),new U(an.sx,an.sy,an.sx)),k.setMatrixAt(on,qn)}k.instanceMatrix.needsUpdate=!0;let _i=lt.buoys;if(Qe.visible=_i>.02,Qe.visible){let an=Te/3;for(let Xi=0;Xi<Te;Xi++){let dy=Math.floor(Xi/an),py=((Xi%an*12.5-(Me.ps-.9)*250/.14)%(an*12.5)+an*12.5)%(an*12.5)-an*12.5*.45,my=[5.5,-5.5,-16.5][dy];qn.compose(new U(py,.05+Math.sin(Me.time*2+Xi)*.02,my),Zt.identity(),new U(_i,_i,_i)),Qe.setMatrixAt(Xi,qn)}Qe.instanceMatrix.needsUpdate=!0}N.position.x=lt.land}function Ne(){if(!ge)return;let ne=Me.travel/me,De=Math.floor(ne),_e=De-dn;dn=De,Yt=-(ne-De)*me;let ct=n?0:2;for(let we=0;we<ct;we++){Se.uniforms.uPrev.value=be.texture,Se.uniforms.uShift.value.set(we===0?Math.min(_e,40)/E:0,0);let Pt=we===0?Math.min(Ct.length,Y):0;for(let Lt=0;Lt<Pt;Lt++){let pn=Ct[Lt];re[Lt].set(pn[0]-Yt,pn[1],pn[2],pn[3]*.5)}Se.uniforms.uCount.value=Pt;let dt=i.xr.enabled;i.xr.enabled=!1,i.setRenderTarget(Ee),i.render(ie,Ce),i.xr.enabled=dt;let kt=be;be=Ee,Ee=kt}i.setRenderTarget(null),ee.uSim.value=be.texture,ee.uSimOff.value=Yt}let qe=new U;function Fe(){d.copy(h),d.position.set(h.position.x,-h.position.y,h.position.z);let ne=qe;h.getWorldDirection(ne),ne.y=-ne.y,ne.add(d.position),d.up.set(0,1,0),d.lookAt(ne),d.updateMatrixWorld(),d.projectionMatrix.copy(h.projectionMatrix),ve.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ve.multiply(d.projectionMatrix).multiply(d.matrixWorldInverse),Ie.visible=!1;for(let De of gt)De.visible=!1;i.clippingPlanes=[R],i.setRenderTarget(Ae),i.clear(),i.render(c,d),i.setRenderTarget(null),i.clippingPlanes=[],Ie.visible=!0;for(let De of gt)De.visible=!0}let Be=new U;function $e(ne){Z(ne),Ne(),Fe(),Be.copy(g).multiplyScalar(2e3).add(h.position).project(h);let De=Be.z<1,_e=Be.x*.5+.5,ct=Be.y*.5+.5;Rt.uniforms.uSun.value.set(_e,ct),Rt.uniforms.uSunVis.value=De?As(1.4-Math.hypot(_e-.5,ct-.5)*1.3,0,1):0,nt.render(ne),B||(B=cv({renderer:i,maxDpr:l,minDpr:Math.min(1,l),onLevel:(we,Pt)=>{r=Pt,$()}})),B.frame(performance.now())}let Ye={on:!1,session:null,rig:null};async function Et(){if(Ye.on||!navigator.xr)return!1;let ne=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});Ze(),Ye.on=!0,Ye.session=ne,ee.uXR.value=1,ee.uWordA.value=0,Me.target=Me.ps=.4,Ye.rig=new ni,Ye.rig.position.set(-1.5,.15,6.2),Ye.rig.rotation.y=-.15,c.add(Ye.rig),h.position.set(0,0,0),h.rotation.set(0,0,0),h.fov=70,h.updateProjectionMatrix(),Ye.rig.add(h),i.xr.enabled=!0,i.xr.setReferenceSpaceType("local-floor"),await i.xr.setSession(ne);let De=performance.now();return i.setAnimationLoop(()=>{let _e=performance.now(),ct=Math.min((_e-De)/1e3,1/20);De=_e,Z(ct),ee.uWordA.value=0,Ne(),i.setRenderTarget(null),i.render(c,h)}),ne.addEventListener("end",()=>{i.setAnimationLoop(null),i.xr.enabled=!1,Ye.rig.remove(h),c.remove(Ye.rig),Ye.on=!1,Ye.session=null,ee.uXR.value=0,$(),Me.running&&(ds=performance.now(),_t()),Ye.onEnd&&Ye.onEnd()}),!0}function Ze(){cancelAnimationFrame(rr)}function _t(){if(Ye.on)return;rr=requestAnimationFrame(_t);let ne=performance.now(),De=Math.min((ne-ds)/1e3,1/20);ds=ne,$e(De)}$();try{i.setRenderTarget(be),i.clear(),i.setRenderTarget(Ee),i.clear(),i.setRenderTarget(null)}catch{ge=!1,ee.uSimOn.value=0}try{let ne=new Ia(i),De=new qs,_e=new pt(new mo(100,32,16),v);De.add(_e),q(Oa(.6),0),m.uTime.value=0,c.environment=ne.fromScene(De,.04).texture,c.environmentIntensity=.55,ne.dispose()}catch{}return Z(.016),{resize:$,setProgress(ne){Me.target=As(ne,0,1),n&&(Me.ps=Me.target)},jump(ne){Me.target=Me.ps=As(ne,0,1),Me.rate=Oa(Me.ps).rate},setPointer(ne,De,_e){if(Me.mx=ne,Me.my=De,!_e){ft.has=!1;return}Qt.set(ne,-De),Nn.setFromCamera(Qt,h),Nn.ray.intersectPlane(Kt,Ot)&&Ot.distanceTo(h.position)<140?(ft.has||(ft.px=Ot.x,ft.pz=Ot.z),ft.has=!0,ft.x=Ot.x,ft.z=Ot.z):ft.has=!1},splash(ne,De){return Qt.set(ne,-De),Nn.setFromCamera(Qt,h),Nn.ray.intersectPlane(Kt,Ot)&&Ot.distanceTo(h.position)<160?(ft.x=Ot.x,ft.z=Ot.z,ft.splash=1,!0):!1},setWord(ne,De){(fe.image!==ne||fe.image.width!==fe.__w||fe.image.height!==fe.__h)&&fe.dispose(),fe.image=ne,fe.__w=ne.width,fe.__h=ne.height,fe.needsUpdate=!0,ps=De,ee.uWordBase.value=De},wordDirty(){let ne=fe.image;ne&&(ne.width!==fe.__w||ne.height!==fe.__h)&&(fe.dispose(),fe.__w=ne.width,fe.__h=ne.height),fe.needsUpdate=!0},onCatch(ne){Me.catchCb=ne},get state(){return{rate:Me.rate,speed:Me.speed,k:lt,ps:Me.ps,lead:ze.visible?-ze.x:null,finish:at.position.x}},async xrSupported(){try{return!!(navigator.xr&&window.isSecureContext&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}},enterXR:Et,exitXR(){Ye.session&&Ye.session.end()},onXREnd(ne){Ye.onEnd=ne},start(){Me.running||(Me.running=!0,ds=performance.now(),_t())},stop(){Me.running=!1,cancelAnimationFrame(rr)},renderOnce(){$e(1/60)},get running(){return Me.running},setFade(ne){Rt.uniforms.uFade.value=ne}}}var zn,As,Nt,Pc,nr,FA,Uf,Sv,Mv,Bm,Tv,Av,zA,kA,wv,Ev,Mo,Ff,Of,Cv=Jt(()=>{us();hv();fv();pv();mv();xv();Om();yv();zn=(s,e,t)=>s+(e-s)*t,As=(s,e,t)=>Math.min(t,Math.max(e,s)),Nt=(s,e,t)=>{let n=As((t-s)/(e-s),0,1);return n*n*(3-2*n)},Pc=Math.PI*2,nr=[{p:0,cam:[-46,3,15],tgt:[40,4.6,-2],fov:38,mfov:38,tod:.22,rate:17,speed:3,rest:0,word:1,land:520,rival:0,buoys:0,ca:0,blur:0,vig:.42,rays:.55,bloom:.55,fog:.003,mist:1,expo:.92},{p:.16,cam:[-12.5,.55,3.4],tgt:[3,.85,-.6],fov:42,mfov:50,tod:.42,rate:20,speed:3.8,rest:0,word:0,land:430,rival:0,buoys:0,ca:0,blur:0,vig:.38,rays:.5,bloom:.5,fog:.0028,mist:.9,expo:.95},{p:.32,cam:[-.4,1.2,-9.4],tgt:[-.9,.95,0],fov:32,mfov:54,tod:.58,rate:24,speed:4.6,rest:0,word:0,land:330,rival:0,buoys:0,ca:0,blur:0,vig:.4,rays:.35,bloom:.45,fog:.0084,mist:1,expo:.98},{p:.48,cam:[-11.2,28.5,9],tgt:[-2,0,0],fov:44,mfov:59,tod:.78,rate:24,speed:4.8,rest:0,word:0,land:210,rival:0,buoys:0,ca:0,blur:0,vig:.4,rays:0,bloom:.4,fog:.0022,mist:.55,expo:1.02},{p:.64,cam:[-9,1.55,3.4],tgt:[12,3.2,-1.6],fov:40,mfov:40,tod:1,rate:22,speed:4.4,rest:0,word:0,land:15,rival:0,buoys:0,ca:0,blur:0,vig:.45,rays:.9,bloom:.42,fog:.0024,mist:.7,expo:.86},{p:.81,cam:[10.5,1.9,9.5],tgt:[-2,.7,-4.2],fov:30,mfov:42,tod:1.25,rate:38,speed:6,rest:0,word:0,land:-320,rival:1,buoys:1,ca:1,blur:1,vig:.4,rays:.15,bloom:.5,fog:.0022,mist:.35,expo:1},{p:1,cam:[-24,4.6,-22],tgt:[40,13,62],fov:40,mfov:40,tod:1.45,rate:0,speed:.7,rest:1,word:0,land:-130,rival:0,buoys:0,ca:0,blur:0,vig:.4,rays:.45,bloom:.32,fog:.0017,mist:.45,expo:.76}],FA=["tod","rate","speed","rest","word","land","rival","buoys","ca","blur","vig","rays","bloom","fog","mist","expo","fov","mfov"];Uf=[{zen:1582397,hor:9274006,glow:7297651,sun:16757370,deep:858652,fogc:7105148,hemi:5924488,ground:1776930,sunI:.25,el:-.035},{zen:3428474,hor:15774860,glow:16095850,sun:16762512,deep:1253919,fogc:13213838,hemi:8885944,ground:2762274,sunI:1.6,el:.07},{zen:6131650,hor:15327697,glow:16043936,sun:16773334,deep:1781034,fogc:13224902,hemi:11913182,ground:3420202,sunI:2.4,el:.24}],Sv=new Ge,Mv=new Ge;Bm=`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
  return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0., a = .5; for(int i=0;i<5;i++){ s += a*vnoise(p); p = p*2.03 + vec2(17.1, 9.2); a *= .5; } return s; }
`,Tv=`
uniform vec3 uZen; uniform vec3 uHor; uniform vec3 uGlow; uniform vec3 uSunCol; uniform vec3 uSunDir; uniform float uTime; uniform float uGlare;
vec3 skyCol(vec3 d){
  float h = d.y;
  float sd = max(dot(d, uSunDir), 0.);
  vec3 c = mix(uHor, uZen, pow(smoothstep(-0.03, 0.55, h), 0.55));
  c += uGlow * exp(-max(h, 0.) * 9.) * (0.35 + 0.9 * pow(sd, 3.));
  c += uSunCol * (pow(sd, 10.) * 0.35 + pow(sd, 90.) * 0.9) * uGlare;
  c += uSunCol * smoothstep(0.99955, 0.99975, sd) * 14. * uGlare;
  // Federwolken
  vec2 cp = d.xz / (max(h, 0.) + 0.09);
  float cl = fbm(cp * vec2(0.45, 1.7) + vec2(uTime * 0.004, 0.));
  float m = smoothstep(0.52, 0.82, cl) * smoothstep(0.02, 0.18, h) * (1. - smoothstep(0.5, 0.9, h));
  vec3 cc = mix(uHor * 1.05, uSunCol * 1.25, pow(sd, 2.) * 0.8 + 0.2);
  c = mix(c, cc, m * 0.55);
  return c;
}
`;Av=null;zA=5.6,kA=1.36,wv=-.45,Ev=.86,Mo=1.15,Ff=2.62,Of=class{constructor(e,t){this.o=t,this.phase=t.phase||0,this.x=0,this.z=t.z||0,this.visible=!0;let n=17.6;this.hull=new pt(UA(n,.3,.27,t.stripe,t.hull),new nc({vertexColors:!0,roughness:.28,clearcoat:1,clearcoatRoughness:.16})),this.deck=new pt(OA(n,.3,.106,.844,t.deck,1316896),new xn({vertexColors:!0,roughness:.57,side:wi})),this.boat=new ni,this.boat.add(this.hull,this.deck),this.boat.position.y=.13,e.add(this.boat),this.parts=[],this.m=new It,this.q=new ii,this.angle=new es,this.sc=new U,this.up=new U(0,1,0),this.side=new U(0,0,1),this.v=new U,this.ax=new U,this.bend=new U,this.elbow=new U,this.bodyQ=new ii,this.pool=Array.from({length:15},()=>new U),this.seats=Array.from({length:8},(A,b)=>({x:zA-b*kA,s:b%2?-1:1,jitter:Math.sin(b*8.34)*.004,prev:this.phase,bladeCenter:new U,bladeDir:new U,feather:0}));let i=16777215,r=1514275,o=12174021,a=15723488,l=()=>{let A=[],b=[],P=[],L=new Ge,O=new U,I=(K,G,C=10,J=null)=>{let de=A.length/3;for(let Pe=0;Pe<K.length;Pe++){let[N,Q,se,ce=0,he=0,Re=G]=K[Pe];L.set(Re);for(let et=0;et<C;et++){let Ue=Pc*et/C;if(O.set(ce+Q*Math.cos(Ue),N,he+se*Math.sin(Ue)),J&&O.applyMatrix4(J),A.push(O.x,O.y,O.z),b.push(L.r,L.g,L.b),Pe){let Ve=de+(Pe-1)*C+et,Le=de+(Pe-1)*C+(et+1)%C;P.push(Ve,Ve+C,Le,Le,Ve+C,Le+C)}}}};return{loft:I,oval:(K,G,C,J,de,Pe,N,Q=8)=>I([[-1,.001],[-.7,.7],[0,1],[.7,.7],[1,.001]].map(([se,ce])=>[G+de*se,J*ce,Pe*ce,K,C]),N,Q),rod:(K,G,C,J,de=6)=>{let Pe=new U(...K),N=new U(...G).sub(Pe),Q=N.length(),se=new It().makeRotationFromQuaternion(new ii().setFromUnitVectors(this.up,N.normalize()));se.setPosition(Pe),I([[0,C,C],[Q,C,C]],J,de,se)},geometry:()=>{let K=new sn;return K.setAttribute("position",new yt(A,3)),K.setAttribute("color",new yt(b,3)),K.setIndex(P),K.computeVertexNormals(),K}}},c=(A,b,P=.68,L=0,O=!0)=>{let I=new xn({vertexColors:!0,roughness:P,metalness:L}),z=new Js(A.geometry(),O?BA(I):I,b);return z.frustumCulled=!1,z.instanceMatrix.setUsage(hm),this.parts.push(z),e.add(z),z},h=[13538673,15118487,9855043,14393216,12617313,15317401,8540729,13934973,13206887],d=t.suit,f=t.z?15778382:10038593,u=(A,b)=>{let P=new Ge;for(let L=0;L<A.count;L++)A.setColorAt(L,P.setHex(h[Math.floor(L/b)]));return A},p=l();p.loft([[-.103,.04,.058,.018],[-.074,.095,.132,.023],[.015,.123,.155,.018],[.105,.111,.14,.006],[.19,.102,.136,.004],[.27,.112,.151],[.37,.136,.177,-.007],[.43,.144,.186,-.014],[.444,.141,.192,-.011,0,f],[.473,.135,.199,-.007,0,f],[.479,.133,.2,-.005,0,a],[.493,.127,.201,-.003,0,a],[.498,.123,.2],[.534,.101,.167],[.56,.079,.102],[.566,.076,.085,0,0,f],[.576,.068,.07,0,0,f],[.577,.022,.03]],d,16);for(let A of[-1,1])p.rod([.005,.101,A*.138],[0,.267,A*.148],.009,f),p.rod([0,.267,A*.148],[0,.421,A*.187],.009,f);this.torso=c(p,9),p=l(),p.loft([[-.085,.06,.053],[.004,.072,.062],[.092,.057,.055,-.015],[.154,.071,.061,-.024]],i),this.neck=u(c(p,9),1);let g=(A,b)=>{let P=l();P.loft([[-.106,.013,.024,-.062],[-.095,.043,.043,-.043],[-.061,.071,.059,-.023],[-.032,.089,.073,-.006],[.002,.092,.076],[.025,.096,.073],[.057,.092,.071,.004],[.086,.074,.063,.01],[.101,.048,.045,.009],[.11,.006,.008,.01]],i,14),P.loft([[-.037,.003,.008,-.09],[-.026,.018,.016,-.097],[-.016,.016,.013,-.1],[.017,.006,.008,-.091]],16772581,7),P.oval(-.093,-.055,0,.005,.004,.024,10047046);for(let O of[-1,1])P.oval(.008,-.01,.073*O,.017,.029,.012,15845045),P.oval(-.084,.019,.034*O,.009,.006,.022,5847600),P.oval(-.085,.007,.034*O,.007,.0035,.013,4075564);let L=b?4665893:2958625;return P.loft([[-.06,.01,.036,.059],[-.03,.026,.057,.058],[.015,.06,.076,.041],[.047,.09,.078,.013],[.07,.098,.075,.005],[.104,.068,.062,.007],[.121,.012,.014]],L,12),b&&P.oval(.097,.058,0,.052,.054,.05,L,10),A&&(P.loft([[.027,.1,.082],[.032,.105,.085,0,0,15329770],[.042,.105,.085,0,0,15329770],[.047,.105,.085],[.085,.093,.076],[.114,.061,.05],[.124,.004,.006]],2503492,14),P.oval(-.107,.032,0,.069,.008,.081,2239804,12)),P};this.head=c(g(!1,!1),4),this.cap=c(g(!0,!1),3),this.bun=c(g(!1,!0),2),this.heads=[this.head,this.cap,this.bun,this.head,this.head,this.bun,this.cap,this.head,this.cap];let m=new Map,_=new Ge;this.headSlots=this.heads.map((A,b)=>{let P=m.get(A)||0;return m.set(A,P+1),A.setColorAt(P,_.setHex(h[b])),P});let v=(A,b=i)=>{let P=l();P.loft(A.map(([O,I,z=I])=>[O,I,z]),b,10);let L=c(P,18);return b===i?u(L,2):L};this.arm=v([[-.19,.009],[-.12,.05],[.01,.076,.072],[.15,.074,.069],[.35,.057,.053],[.53,.061,.053],[.72,.054,.047],[.94,.04],[1.04,.04],[1.11,.008]]),this.forearm=v([[-.104,.009],[-.052,.035],[.058,.046],[.2,.049,.044],[.38,.043,.04],[.7,.032],[.92,.025,.03],[1.065,.025],[1.1,.005]]),this.thigh=v([[-.13,.028],[-.04,.089],[.14,.095,.086],[.37,.091,.077],[.52,.083,.073],[.68,.072,.067],[.71,.072,.067]],d),this.knee=v([[.64,.069,.062],[.76,.063,.059],[.94,.06,.052],[1.03,.051,.048],[1.1,.023],[1.11,.004]]),this.shin=v([[-.095,.009],[-.044,.045],[.1,.053,.049],[.22,.058,.05],[.37,.06,.049],[.52,.051,.044],[.8,.032,.03],[1.04,.031],[1.09,.005]]),p=l(),p.oval(0,.015,0,.05,.028,.041,i,10);for(let A=0;A<4;A++){let b=(A-1.5)*.021;p.oval(b,-.004,-.024,.011,.028,.014,16772060,6),p.oval(b,-.022,-.009,.01,.012,.022,15978426,6)}p.oval(-.027,-.003,.022,.026,.032,.015,i),this.hand=u(c(p,18),2),p=l(),p.loft([[-.063,.127,.044,-.061],[-.049,.135,.049,-.061],[-.043,.133,.049,-.061,0,r],[-.01,.124,.047,-.057,0,d],[.018,.066,.042,-.011,0,d],[.043,.045,.038],[.067,.038,.036],[.07,.029,.028]],a,10),p.rod([-.08,.002,-.04],[-.08,.002,.04],.012,a),this.shoe=c(p,18),p=l(),p.loft([[-.023,.098,.153],[-.01,.108,.16],[.014,.109,.161],[.022,.094,.145],[.024,.001,.005]],r);for(let A of[-1,1])p.oval(0,-.033,.098*A,.064,.03,.018,o);this.slide=c(p,8,.35,.15,!1),p=l();let S=A=>.3*Math.pow(Math.sin(Math.PI*Math.pow(.5+A/n,.92)),.62);for(let A of[-1,1])for(let b=0;b<50;b++){let P=-8.72+17.44*b/50,L=-8.72+17.44*(b+1)/50;p.rod([P,0,S(P)*A],[L,0,S(L)*A],.012,t.stripe)}for(let A of this.seats){let b=A.x,P=A.s,L=b+wv,O=Ev*P;for(let I of[-1,1])p.rod([b-.622,.046,I*.098],[b+.11,.046,I*.098],.013,o),p.rod([b-.622,.008,I*.098],[b-.622,.046,I*.098],.019,r),p.rod([b+.11,.008,I*.098],[b+.11,.046,I*.098],.019,r);p.rod([b-.907,.034,-.173],[b-.907,.034,.173],.033,r);for(let I of[-.47,.38])p.rod([L+I,.008,P*S(L+I)*.94],[L,.21,O],.019,r,8),p.rod([L+I*.17,.176,O*.88],[L,.21,O],.021,o);p.rod([L-.55,.008,P*S(L-.55)],[L,.367,O+.045*P],.011,o),p.rod([L,.203,O],[L,.374,O],.017,r),p.rod([L,.373,O-.038],[L,.373,O+.038],.008,o),p.oval(L,.271,O,.032,.019,.034,f)}p.rod([6.05,.014,0],[8.65,.014,0],.014,t.stripe),p.rod([-8.65,.014,0],[-7,.014,0],.014,t.stripe),p.oval(8.776,.015,0,.048,.045,.045,i,10),p.oval(-6.48,.023,0,.16,.054,.152,r);for(let A of[-1,1])p.rod([-6.165,.345,A*.12],[-6.165,.345,A*.218],.016,r),p.rod([-6.165,.345,A*.218],[-6.3,.016,A*.18],.006,a),p.rod([-6.3,.016,A*.18],[-8.37,.014,A*.045],.005,a);this.rig=new pt(p.geometry(),new xn({vertexColors:!0,roughness:.36,metalness:.28})),this.boat.add(this.rig),p=l(),p.loft([[-Mo-.049,.001,.001],[-Mo-.048,.024,.024],[-Mo-.026,.023,.023],[-Mo-.023,.021,.021,0,0,13145435],[-Mo+.29,.021,.021,0,0,13145435],[-Mo+.295,.022,.022],[-.13,.026,.026],[-.126,.028,.028,0,0,f],[-.059,.028,.028,0,0,f],[-.056,.043,.043,0,0,a],[-.035,.043,.043,0,0,a],[-.031,.03,.03,0,0,f],[.105,.03,.03,0,0,f],[.11,.026,.026],[.29,.026,.026],[.296,.026,.026,0,0,a],[.355,.026,.026,0,0,a],[.36,.026,.026],[Ff-.22,.016,.016],[Ff-.105,.008,.008]],r,10),this.shaft=c(p,8,.31,.16,!1);let y=[],T=[],w=[];[[-.3,.017,.016],[-.236,.05,.055],[-.163,.09,.113],[.025,.1,.132],[.032,.1,.132],[.098,.1,.132],[.105,.1,.132],[.22,.099,.13],[.245,.085,.118]].forEach(([A,b,P],L)=>{_.set(L===4||L===5?t.bladeStripe:t.blade);for(let O=0;O<=8;O++){let I=O/8;if(y.push(A,zn(-P,b,I),.021*Math.pow(I*2-1,2)+.016*Math.pow(4*A,2)),T.push(_.r,_.g,_.b),O&&L){let z=L*9+O;w.push(z-10,z-1,z-9,z-9,z-1,z)}}});let M=new sn;M.setAttribute("position",new yt(y,3)),M.setAttribute("color",new yt(T,3)),M.setIndex(w),M.computeVertexNormals(),this.blade=c({geometry:()=>M},8,.31,0,!1),this.blade.material.side=wi}setVisible(e){this.visible=e,this.boat.visible=e;for(let t of this.parts)t.visible=e}put(e,t,n,i,r=1,o=1,a=1){this.m.compose(n,i,this.sc.set(r,o,a)),e.setMatrixAt(t,this.m)}seg(e,t,n,i){let r=this.v.subVectors(i,n),o=r.length()||1e-5;this.q.setFromUnitVectors(this.up,r.multiplyScalar(1/o)),this.put(e,t,n,this.q,1,o,1)}armIK(e,t,n,i,r){let o=this.ax.subVectors(n,t),a=Math.max(.001,o.length());o.divideScalar(a);let l=.329,c=.338,h=As((a*a+l*l-c*c)/(2*a),0,a),d=this.bend.set(.11+.45*r,-.21+.19*r,i*(.95+.42*r));d.addScaledVector(o,-d.dot(o)).normalize();let f=this.elbow.copy(t).addScaledVector(o,h).addScaledVector(d,Math.sqrt(Math.max(5e-5,l*l-h*h)));this.seg(this.arm,e,t,f),this.seg(this.forearm,e,f,n)}pose(e,t){let n=e<.38,i=n?e/.38:(e-.38)/.62,r=n?Nt(0,1,i):1-Nt(0,1,i),o=zn(r,.562,t),a=zn(.835,-.437,o),l=.548+(n?.036:0)*(1-t)*4*r*(1-r),c=Math.pow(1-Math.min(1,o/l),1.18),h=zn(-.277,.305,Nt(.395,.91,o)),d=n?-.117*Nt(0,.046,e)+.117*Nt(.323,.38,e):.175*Nt(.38,.455,e)*(1-Nt(.91,1,e)),f=n?0:Nt(.39,.462,e)*(1-Nt(.835,.935,e)),u=zn(.35,-.125,o)*(1-t);return d=zn(d,-.005,t),f=zn(f,1,t),h=zn(h,-.02,t*t),{th:a,by:d,fe:f,comp:c,lean:h,yaw:u,pull:Nt(.44,.93,r)*(1-t)}}update(e,t,n,i,r,o){if(!this.visible)return;this.phase=(this.phase+e*t/60)%1;let a=this.x,l=this.z,c=.13+i;this.boat.position.set(a,c,l);let[h,d,f,u,p,g,m,_,v,S,y,T,w,x,M]=this.pool;for(let A=0;A<9;A++){let b=A===8,P=this.seats[A],L=b?1:P.s,O=b?0:(this.phase+P.jitter+1)%1,I=b?{comp:0,lean:.082,yaw:0,pull:.46}:this.pose(O,n),z=a+(b?-6.5:P.x);if(!b){P.ev=null,t>1&&n<.5&&(P.prev>.9&&O<.1?P.ev="catch":P.prev<.37&&O>=.37?P.ev="exit":O<.36&&(P.ev="drive")),P.prev=O,h.set(z+wv,c+.321,l+L*Ev);let J=P.bladeDir,de=As((I.by-h.y)/Ff,-.99,.99),Pe=Math.sqrt(1-de*de);J.set(Math.sin(I.th)*Pe,de,L*Math.cos(I.th)*Pe);let N=P.bladeCenter.copy(h).addScaledVector(J,Ff);P.feather=I.fe,this.q.setFromUnitVectors(this.up,J),this.put(this.shaft,A,h,this.q),d.copy(this.up).addScaledVector(J,-de).normalize(),f.crossVectors(J,d).normalize();let Q=L*I.fe*Math.PI/2;if(f.multiplyScalar(Math.cos(Q)).addScaledVector(d,Math.sin(Q)),u.crossVectors(f,J),this.m.makeBasis(J,u,f),this.m.setPosition(N),this.blade.setMatrixAt(A,this.m),o&&P.ev){let se=P.ev==="catch",ce=P.ev==="exit";r.push([N.x,N.z,se?.42:ce?.55:.4,se?.11:ce?-.16:-.012])}}let W=b?Math.PI:L*I.yaw,k=b?I.lean:-I.lean,K=b?0:L*.074*I.comp,G=this.bodyQ.setFromEuler(this.angle.set(K/.52,W,k,"YXZ")),C=b?.91:1+.018*Math.sin(A*2.7);m.set(z-.522*I.comp,c+(b?.158:.203),l),b||(T.copy(m),T.y=c+.097,this.put(this.slide,A,T,this.q.identity())),this.put(this.torso,A,m,G,1,C,1),M.set(-.011,.54*C,0).applyQuaternion(G).add(m),this.put(this.neck,A,M,G),_.set(-.042,.668*C,0).applyQuaternion(G).add(m),this.q.setFromEuler(this.angle.set(0,b?Math.PI:W*.42,b?.03:.038-.24*I.lean,"YZX")),this.put(this.heads[A],this.headSlots[A],_,this.q);for(let J=0;J<2;J++){let de=J?-1:1,Pe=2*A+J;if(g.set(-.018,.489*C,de*.174).applyQuaternion(G).add(m),b)p.set(z+.335,c+.345,l+de*.173),this.q.setFromAxisAngle(this.up,Math.PI*.5);else{let se=P.bladeDir;p.copy(h).addScaledVector(se,-Mo+(de===L?.207:.017)),this.m.makeBasis(se,d,this.v.crossVectors(se,d)),this.q.setFromRotationMatrix(this.m)}this.put(this.hand,Pe,p,this.q),this.armIK(Pe,g,p,de,I.pull),v.copy(m),v.z+=.093*de,y.set(z+(b?.742:-.896),c+.073,l+.087*de);let N=w.subVectors(y,v).length();w.divideScalar(N),x.copy(this.up).addScaledVector(w,-w.y).normalize();let Q=b?.412:.463;S.copy(v).addScaledVector(w,N*.5).addScaledVector(x,Math.sqrt(Math.max(1e-4,Q*Q-N*N*.25))),S.z+=de*.017*I.comp,this.seg(this.thigh,Pe,v,S),this.seg(this.knee,Pe,v,S),this.seg(this.shin,Pe,S,y),this.q.setFromEuler(this.angle.set(0,b?Math.PI:0,b?-.05:-.16-.17*I.comp,"YZX")),this.put(this.shoe,Pe,y,this.q)}}for(let A of this.parts)A.instanceMatrix.needsUpdate=!0;return 7}}});function Pv(s,e,t={}){let n=new Da({canvas:s,antialias:!1,alpha:!1});n.outputColorSpace=ho;let i=new qs,r=new ls(-1,1,1,-1,0,1),o=e.map(()=>null),a=e.map(()=>new ue(16,9)),l={uT0:{value:null},uT1:{value:null},uI0:{value:new ue(16,9)},uI1:{value:new ue(16,9)},uRes:{value:new ue(1,1)},uProg:{value:1},uOrigin:{value:new ue(.5,.5)},uTime:{value:0},uHover:{value:new ue(.5,.5)},uHoverA:{value:0},uVel:{value:0}},c=new en({uniforms:l,vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp float; varying vec2 vUv; uniform sampler2D uT0, uT1; uniform vec2 uI0, uI1, uRes, uOrigin, uHover; uniform float uProg, uTime, uHoverA, uVel;
      vec2 cover(vec2 uv, vec2 img){ float rs = uRes.x / uRes.y, ri = img.x / img.y; vec2 s = rs < ri ? vec2(rs / ri, 1.) : vec2(1., ri / rs); return (uv - .5) * s * 0.96 + .5; }
      void main(){
        vec2 uv = vUv; vec2 asp = vec2(uRes.x / uRes.y, 1.);
        vec2 dv = (uv - uOrigin) * asp; float d = length(dv); vec2 dir = d > 0. ? dv / d / asp : vec2(0.);
        float R = uProg * 2.1; float ring = exp(-pow((d - R) * 6., 2.)) * (1. - uProg);
        vec2 disp = dir * ring * 0.09;
        vec2 hv = (uv - uHover) * asp; float hd = length(hv);
        vec2 hdisp = (hd > 0. ? hv / hd / asp : vec2(0.)) * sin(hd * 70. - uTime * 5.) * exp(-hd * 7.) * uHoverA * 0.006;
        vec2 u0 = uv - disp + hdisp, u1 = uv + disp * .5 + hdisp;
        float ca = uVel * 0.004 + ring * 0.006;
        vec3 a = vec3(texture2D(uT0, cover(u0 + vec2(ca, 0.), uI0)).r, texture2D(uT0, cover(u0, uI0)).g, texture2D(uT0, cover(u0 - vec2(ca, 0.), uI0)).b);
        vec3 b = vec3(texture2D(uT1, cover(u1 + vec2(ca, 0.), uI1)).r, texture2D(uT1, cover(u1, uI1)).g, texture2D(uT1, cover(u1 - vec2(ca, 0.), uI1)).b);
        float m = smoothstep(R, R - 0.1, d);
        vec3 col = mix(a, b, m) + ring * 0.16;
        gl_FragColor = vec4(col, 1.);
      }`}),h=new pt(new ts(2,2),c);h.frustumCulled=!1,i.add(h);let d=0,f=0,u=!1,p=performance.now(),g=0,m=!1,_=e.map((A,b)=>new Promise(P=>{let L=new Image;L.onload=()=>{let O=new Gn(L);O.colorSpace=hs,O.minFilter=An,O.generateMipmaps=!1,O.needsUpdate=!0,o[b]=O,a[b].set(L.naturalWidth,L.naturalHeight),P()},L.onerror=P,L.src=A}));function v(){let A=s.getBoundingClientRect(),b=Math.min(devicePixelRatio||1,1.75);n.setPixelRatio(b),n.setSize(A.width,A.height,!1),l.uRes.value.set(A.width,A.height),T()}function S(){l.uTime.value=(performance.now()-p)/1e3,n.render(i,r)}function y(){f=requestAnimationFrame(y),S(),performance.now()-g>1800&&l.uProg.value>=1&&l.uHoverA.value<.01&&(u=!1,cancelAnimationFrame(f))}function T(){g=performance.now(),!u&&m&&(u=!0,y())}let w=null;function x(A,b=.5,P=.5){if(A=(A+e.length)%e.length,A===d||!o[A])return;l.uT0.value=o[d],l.uI0.value.copy(a[d]),l.uT1.value=o[A],l.uI1.value.copy(a[A]),l.uOrigin.value.set(b,P),l.uProg.value=0,d=A;let L=performance.now(),O=t.reduced?1:1500;cancelAnimationFrame(w);let I=()=>{let z=Math.min((performance.now()-L)/O,1);l.uProg.value=1-Math.pow(1-z,3),T(),z<1&&(w=requestAnimationFrame(I))};I()}s.addEventListener("pointermove",A=>{let b=s.getBoundingClientRect();l.uHover.value.set((A.clientX-b.left)/b.width,1-(A.clientY-b.top)/b.height),l.uHoverA.value=t.reduced?0:1,T()}),s.addEventListener("pointerleave",()=>{let A=()=>{l.uHoverA.value*=.9,T(),l.uHoverA.value>.01&&requestAnimationFrame(A)};A()});let M=Promise.all(_).then(()=>{m=!0,l.uT0.value=l.uT1.value=o[0],l.uI0.value.copy(a[0]),l.uI1.value.copy(a[0]),v(),S()});return addEventListener("resize",v),{go:x,get index(){return d},ready:M,setVel(A){l.uVel.value=A,T()}}}var Iv=Jt(()=>{us()});function GA(s,e,t){let n=100-s*120,i=`M0 100 L0 ${n.toFixed(2)}`;for(let r=0;r<=24;r++){let o=r/24*100;i+=` L${o.toFixed(2)} ${(n+Math.sin(r/24*Math.PI*2.4+t)*e).toFixed(2)}`}return i+" L100 100 Z"}function Dv(){let s=document.getElementById("curtain");if(!s)return;let e=s.querySelector("path"),t={level:0,amp:6,phase:0},n=()=>e.setAttribute("d",GA(t.level,t.amp,t.phase));document.body.dataset.curtainIn!==void 0&&!Bf&&(s.style.visibility="visible",t.level=1,n(),Wt.to(t,{level:0,phase:4,duration:1.1,ease:"expo.inOut",delay:.05,onUpdate:n,onComplete:()=>{s.style.visibility="hidden"}})),document.addEventListener("click",i=>{let r=i.target.closest("a[data-transition]");if(!r||i.metaKey||i.ctrlKey||i.shiftKey||i.button!==0)return;let o=r.getAttribute("href");if(!(!o||o.startsWith("#"))){if(i.preventDefault(),Bf){location.href=o;return}s.style.visibility="visible",t.level=0,t.phase=0,n(),Wt.to(t,{level:1,phase:5,duration:.95,ease:"expo.inOut",onUpdate:n,onComplete:()=>{location.href=o}})}}),addEventListener("pageshow",i=>{i.persisted&&(s.style.visibility="hidden",t.level=0,n())})}function Lv(){let s=document.querySelector(".cursor");if(!s||Bf||matchMedia("(pointer: coarse)").matches)return;let e=s.querySelector(".cursor__label"),t=innerWidth/2,n=innerHeight/2,i=t,r=n,o=!1;addEventListener("pointermove",a=>{t=a.clientX,n=a.clientY,o||(o=!0,i=t,r=n,s.classList.add("is-on"))},{passive:!0}),document.addEventListener("pointerover",a=>{let l=a.target.closest("[data-cursor]");s.dataset.mode=l?l.dataset.cursorMode||"label":a.target.closest("a,button,label,input,select,textarea,[role=button]")?"link":"",e.textContent=l?l.dataset.cursor:""}),Wt.ticker.add(()=>{i+=(t-i)*.2,r+=(n-r)*.2,s.style.transform=`translate3d(${i}px,${r}px,0)`})}function Nv(){Bf||matchMedia("(pointer: coarse)").matches||document.querySelectorAll(".magnetic").forEach(s=>{s.addEventListener("pointermove",e=>{let t=s.getBoundingClientRect(),n=e.clientX-t.left-t.width/2,i=e.clientY-t.top-t.height/2;Wt.to(s,{x:n*.22,y:i*.3,duration:.5,ease:"power3.out"}),s.style.setProperty("--mx",(e.clientX-t.left)/t.width*100+"%")}),s.addEventListener("pointerleave",()=>Wt.to(s,{x:0,y:0,duration:.9,ease:"elastic.out(1,0.4)"}))})}var Bf,Ba,Fv=Jt(()=>{sh();Bf=matchMedia("(prefers-reduced-motion: reduce)").matches;Ba=(()=>{let s=null,e=null,t=!1;function n(){let i=window.AudioContext||window.webkitAudioContext;if(!i)return!1;s=new i;let r=s.sampleRate*4,o=s.createBuffer(2,r,s.sampleRate);for(let c=0;c<2;c++){let h=o.getChannelData(c),d=0;for(let f=0;f<r;f++){let u=Math.random()*2-1;d=(d+.03*u)/1.03,h[f]=d*2.6+u*.012}}let a=s.createBufferSource();a.buffer=o,a.loop=!0;let l=s.createBiquadFilter();return l.type="lowpass",l.frequency.value=900,e=s.createGain(),e.gain.value=0,a.connect(l).connect(e).connect(s.destination),a.start(),!0}return{toggle(){return!s&&!n()?!1:(t=!t,t&&s.resume(),e.gain.setTargetAtTime(t?.09:0,s.currentTime,.5),t)},get on(){return t},catch(i=20){if(!t||!s)return;let r=s.currentTime,o=s.createOscillator(),a=s.createGain();o.type="sine",o.frequency.setValueAtTime(170,r),o.frequency.exponentialRampToValueAtTime(70,r+.12),a.gain.setValueAtTime(0,r),a.gain.linearRampToValueAtTime(.11,r+.005),a.gain.exponentialRampToValueAtTime(1e-4,r+.22),o.connect(a).connect(s.destination),o.start(r),o.stop(r+.25);let l=s.sampleRate*.25,c=s.createBuffer(1,l,s.sampleRate),h=c.getChannelData(0);for(let p=0;p<l;p++)h[p]=(Math.random()*2-1)*Math.pow(1-p/l,3);let d=s.createBufferSource();d.buffer=c;let f=s.createBiquadFilter();f.type="bandpass",f.frequency.value=2400,f.Q.value=.8;let u=s.createGain();u.gain.value=.035,d.connect(f).connect(u).connect(s.destination),d.start(r+.01)},bell(){if(!t||!s)return;let i=s.currentTime;[[880,.08],[1320,.04],[2210,.02]].forEach(([r,o])=>{let a=s.createOscillator(),l=s.createGain();a.frequency.value=r,l.gain.setValueAtTime(0,i),l.gain.linearRampToValueAtTime(o,i+.005),l.gain.exponentialRampToValueAtTime(1e-4,i+1.6),a.connect(l).connect(s.destination),a.start(i),a.stop(i+1.7)})}}})()});function Uv(s,e={}){if(!s)return null;let t=Object.assign({mode:s.dataset.ffMode||"iris",reduced:!1,curtainMinW:640,curtainMaxH:.85,fitPad:0},e),n=s.querySelector("[data-ff-fit]"),i=[],r=[],o=-1,a=!1,l=0,c=document.createElement("div");c.className="ff-sentinel",c.setAttribute("aria-hidden","true"),s.parentNode.insertBefore(c,s),s.classList.add("ff","ff--js");function h(){if(!n)return;let p=n.firstElementChild||n;n.style.fontSize="100px";let g=getComputedStyle(n),m=n.clientWidth-(parseFloat(g.paddingLeft)||0)-(parseFloat(g.paddingRight)||0)-t.fitPad,_=p.getBoundingClientRect().width||1,v=parseFloat(n.dataset.ffFit)||1;n.style.fontSize=Math.max(32,Math.floor(100*m*v/_*100)/100)+"px"}function d(){h();let p=t.mode;p==="curtain"&&(s.classList.remove("ff--curtain"),innerWidth>=t.curtainMinW&&s.offsetHeight<innerHeight*t.curtainMaxH?s.classList.add("ff--curtain"):p="iris"),s.dataset.ffActive=p,f(!0)}function f(p){l=0;let g=innerHeight,m=c.getBoundingClientRect().top,_=Math.max(1,Math.min(s.offsetHeight,g)*.92),v=t.reduced?1:WA((g-m)/_);!p&&Math.abs(v-o)<.001||(o=v,s.style.setProperty("--ff-p",o.toFixed(4)),s.classList.toggle("is-near",o>0),o>.55&&!a&&(a=!0,s.classList.add("is-in"),r.forEach(S=>S())),i.forEach(S=>S(o)))}let u=()=>{l||(l=requestAnimationFrame(()=>f(!1)))};return addEventListener("scroll",u,{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(d)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(d),d(),{el:s,get progress(){return o},refit:d,onProgress(p){return i.push(p),p(Math.max(0,o)),this},onEnter(p){return a?p():r.push(p),this}}}var WA,Ov=Jt(()=>{WA=(s,e=0,t=1)=>Math.min(t,Math.max(e,s))});function Bv(s,e=document){e.querySelectorAll(s).forEach(t=>{if(t.querySelector(".ba__arr"))return;let n=!1;t.querySelectorAll('span[aria-hidden="true"]').forEach(r=>{let o=r.textContent.trim();(o==="\u2192"||o==="\u2193")&&(n=o==="\u2193",r.remove())});let i=document.createElement("span");i.className="ba__arr",i.setAttribute("aria-hidden","true"),t.classList.add("ba"),(n||t.dataset.ba==="down")&&t.classList.add("ba--down"),t.appendChild(i)})}var zv=Jt(()=>{});function kv(s,e={}){let t=Object.assign({host:s.parentElement,hull:"#f7f9fb",crew:"#13202b",blade:"#FFD23F",rigger:"rgba(19,32,43,.55)",seats:8,scale:1,autopilot:!0,interactive:!0,reduced:!1,dpr:2,onStroke:null},e),n=s.getContext("2d");if(!n)return null;let i=new Image,r=t.host.querySelector(".regatta__hud"),o=matchMedia("(prefers-reduced-motion: reduce)"),a=(N,Q,se)=>Math.min(se,Math.max(Q,N)),l=2*Math.PI,c=[],h=[],d={x:0,y:0,a:0,v:0},f=0,u=0,p=0,g=0,m=0,_=.07,v=0,S=0,y=0,T=null,w=-10,x=!1,M=0,A=()=>g,b=23;function P(){let N=Math.min(devicePixelRatio||1,t.dpr),Q=f,se=u;f=s.clientWidth,u=s.clientHeight,s.width=Math.round(f*N),s.height=Math.round(u*N),n.setTransform(N,0,0,N,0,0),n.imageSmoothingQuality="high",p=Math.max(b+76,Math.min(u-23,(r?.offsetTop||u-23)-8)),g=Math.min(256,Math.max(130,f*.176*t.scale),(p-b)*.98,f*.44);let ce=(b+p)*.5;d.x=Q?d.x*f/Q:Math.max(g*.57,f*.18),d.y=se?a(d.y*u/se,b+g*.18,p-g*.18):ce,M=d.x+g*.46,T=null,c.length=h.length=0,t.reduced&&(d.x=f*.59,d.y=ce,d.a=-.035,_=.19,d.v=0)}function L(N){let Q=Math.abs(Math.cos(d.a)),se=Math.abs(Math.sin(d.a)),ce=Math.max(.46*Q,.33*Q+.175*se)*g,he=Math.max(.46*se,.33*se+.175*Q)*g;N&&(d.x=a(d.x,ce+3,f-ce-3)),d.y=a(d.y,b+he,p-he)}function O(){let N=Math.cos(d.a),Q=Math.sin(d.a);for(let se=0;se<8;se++){let ce=se%2?1:-1,he=(se*.076-.349)*g,Re=ce*.122*g;h.push({x:d.x+N*he-Q*Re,y:d.y+Q*he+N*Re,t:m})}}function I(N){m+=N;let Q=t.autopilot&&(!T||m-w>3.5),se=(b+p)*.5;Q&&T&&(M=d.x+g*.55,T=null);let ce=Math.min(132,Math.max(55,f*.111));Q&&(M+=ce*N,d.x>f+g*.57&&(d.x=-g*.54,M=0,d.a=0,d.y=se,c.length=h.length=0));let he=Q?{x:M,y:se+(p-b)*.125*Math.sin(.63*m)}:T;if(he){let Le=he.x-d.x,j=he.y-d.y,pe=Math.hypot(Le,j),xe=Math.atan2(j,Le)-d.a;pe>5&&(d.a+=Math.atan2(Math.sin(xe),Math.cos(xe))*(1-Math.exp(-N*3.1)));let V=Q?Math.min(ce*1.14,pe*1.52):Math.min(266,pe*2.35);d.v+=(V-d.v)*(1-Math.exp(-N*3.25))}let Re=.36+Math.min(1,d.v/170)*.42,et=_;_=(_+N*Re*a(d.v/18,0,1))%1;let Ue=1+.115*Math.sin(l*(_-.11)),Ve=d.v*Ue;for(d.x+=Math.cos(d.a)*Ve*N,d.y+=Math.sin(d.a)*Ve*N,L(!Q),et<.38&&_>=.38&&d.v>15&&(v++,t.onStroke?.(v),O()),Ve>6&&(!c.length||m-c[c.length-1].t>.028)&&c.push({x:d.x-Math.cos(d.a)*g*.44,y:d.y-Math.sin(d.a)*g*.44,a:d.a,t:m,v:Ve});c.length&&m-c[0].t>3.1;)c.shift();for(;h.length&&m-h[0].t>1.8;)h.shift()}function z(){n.save(),n.beginPath(),n.rect(0,b,f,p-b),n.clip(),n.lineCap="round";for(let N of[-1,1])for(let Q=1;Q<c.length;Q++){let se=c[Q-1],ce=c[Q],he=m-ce.t,Re=.47*(1-he/3.1)**2,et=N*he*(11+ce.v*.095),Ue=N*(m-se.t)*(11+se.v*.095);n.beginPath(),n.moveTo(se.x-Math.sin(se.a)*Ue,se.y+Math.cos(se.a)*Ue),n.lineTo(ce.x-Math.sin(ce.a)*et,ce.y+Math.cos(ce.a)*et),n.strokeStyle="rgba(230,247,247,"+Re+")",n.lineWidth=1.15+Math.min(1.7,he*.63),n.stroke(),Q%4===0&&(n.beginPath(),n.moveTo(ce.x,ce.y),n.quadraticCurveTo(ce.x-Math.cos(ce.a)*Math.abs(et)*.3,ce.y-Math.sin(ce.a)*Math.abs(et)*.3,ce.x-Math.sin(ce.a)*et,ce.y+Math.cos(ce.a)*et),n.strokeStyle="rgba(220,241,245,"+Re*.53+")",n.lineWidth=1,n.stroke())}for(let N of h){let Q=(m-N.t)/1.8,se=1.6+g*.049*Q;n.beginPath(),n.ellipse(N.x,N.y,se,.76*se,0,0,l),n.strokeStyle="rgba(223,245,248,"+.56*(1-Q)**2+")",n.lineWidth=1.2,n.stroke()}n.restore()}function W(){let N=A(),Q=N*.045,se=t.seats,ce=Math.sin(_*Math.PI*2)*.55;n.save(),n.translate(d.x,d.y),n.rotate(d.a);for(let he=0;he<se;he++){let Re=he%2?1:-1,et=(he/(se-1)-.5)*N*.62,Ue=N*.273,Ve=Re*Math.PI/2+(Re>0?-ce:ce),Le=et+Math.cos(Ve)*Ue,j=Math.sin(Ve)*Ue;n.strokeStyle=t.rigger,n.lineWidth=Math.max(1,N*.008),n.beginPath(),n.moveTo(et,0),n.lineTo(Le,j),n.stroke(),n.save(),n.translate(Le,j),n.rotate(Ve),n.scale(N,N*Re),n.beginPath(),n.moveTo(-.029,0),n.lineTo(-.019,-.009),n.lineTo(.027,-.012),n.lineTo(.022,.016),n.lineTo(-.015,.009),n.closePath(),n.fillStyle=t.blade,n.fill(),n.fillStyle=t.hull,n.fillRect(.007,-.009,.005,.02),n.restore()}n.fillStyle=t.hull,n.beginPath(),n.moveTo(N*.5,0),n.quadraticCurveTo(N*.1,-Q,-N*.5,-Q*.35),n.lineTo(-N*.5,Q*.35),n.quadraticCurveTo(N*.1,Q,N*.5,0),n.fill(),n.strokeStyle="rgba(19,32,43,.25)",n.lineWidth=1,n.stroke(),n.fillStyle=t.crew;for(let he=0;he<se;he++){let Re=(he/(se-1)-.5)*N*.62+Math.sin(_*Math.PI*2)*N*.012;n.beginPath(),n.fillStyle=t.crew,n.ellipse(Re,0,N*.026,N*.017,0,0,Math.PI*2),n.fill(),n.fillStyle=he%3?"#ac7556":"#593826",n.beginPath(),n.arc(Re-.01*N,0,N*.012,0,Math.PI*2),n.fill()}n.fillStyle=t.blade,n.beginPath(),n.arc(-N*.42,0,Math.max(1.6,N*.013),0,Math.PI*2),n.fill(),n.restore()}function k(){if(!i.complete)return;if(!i.naturalWidth)return W();let N=Math.floor(_*42),Q=g*120/288;n.save(),n.translate(d.x,d.y),n.rotate(d.a),n.shadowColor="rgba(9,24,32,.5)",n.shadowOffsetY=3,n.shadowBlur=3,n.drawImage(i,N%6*288,Math.floor(N/6)*120,288,120,-g*.5,-Q*.5,g,Q),n.restore(),n.save(),n.translate(d.x,d.y),n.rotate(d.a),n.strokeStyle="rgba(238,247,248,.42)",n.lineWidth=1;for(let se of[-1,1]){let ce=se*g;n.beginPath(),n.moveTo(g*.447,0),n.bezierCurveTo(g*.315,ce*.04,-g*.12,ce*.05,-g*.52,ce*.128),n.stroke()}n.restore()}function K(){n.clearRect(0,0,f,u),z(),k()}function G(N){if(y=0,!x||t.reduced||document.hidden)return;let Q=Math.min(.05,(N-(S||N))/1e3);S=N,I(Q),K(),y=requestAnimationFrame(G)}let C={resize(){P(),K()},get strokes(){return v},start(){if(x=!0,t.reduced){K();return}y||(S=0,y=requestAnimationFrame(G))},stop(){x=!1,cancelAnimationFrame(y),y=0},setVisible(N){N?C.start():C.stop()}};function J(){t.reduced=o.matches||new URLSearchParams(location.search).get("motion")==="reduced";let N=!t.reduced&&t.interactive;t.host.tabIndex=N?0:-1,t.host.setAttribute("role","group"),t.host.setAttribute("aria-label",N?"Achter mit Maus, Finger oder Pfeiltasten steuern":"Achter auf dem Neckar"),r&&(r.hidden=!N),t.reduced&&(cancelAnimationFrame(y),y=0),C.resize(),x&&C.start()}function de(N,Q){!t.interactive||t.reduced||(T={x:a(N,g*.46+4,f-g*.46-4),y:a(Q,b+g*.16,p-g*.16)},w=m)}function Pe(N){if(!N.isPrimary||N.type==="pointermove"&&N.pointerType==="touch"&&!N.buttons)return;let Q=s.getBoundingClientRect();de(N.clientX-Q.left,N.clientY-Q.top)}return t.host.addEventListener("pointermove",Pe,{passive:!0}),t.host.addEventListener("pointerdown",Pe,{passive:!0}),t.host.addEventListener("keydown",N=>{if(t.reduced||!/^Arrow(Left|Right|Up|Down)$/.test(N.key)||N.altKey||N.ctrlKey||N.metaKey)return;N.preventDefault();let Q=N.key==="ArrowLeft"?-1:N.key==="ArrowRight"?1:0,se=N.key==="ArrowUp"?-1:N.key==="ArrowDown"?1:0;de(d.x+Q*g*.72,d.y+se*g*.35)}),document.addEventListener("visibilitychange",()=>{x&&!document.hidden&&C.start()}),addEventListener("resize",()=>requestAnimationFrame(C.resize)),o.addEventListener("change",J),i.onload=i.onerror=K,i.src="assets/img/neckar-eight.webp",J(),"IntersectionObserver"in window?new IntersectionObserver(N=>C.setVisible(N[0].isIntersecting),{rootMargin:"60px"}).observe(s):C.start(),C}var Hv=Jt(()=>{});var Vv=jm(()=>{sh();cp();Wt.registerPlugin(ht);var XA=matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]motion=reduced/.test(location.search),qA=(s,e=document)=>[...e.querySelectorAll(s)],zm=document.querySelector(".stage");zm&&ht.create({trigger:zm,start:"top top",end:()=>"+="+innerHeight*.6,onUpdate:s=>zm.style.setProperty("--ix-lanes",(1-s.progress).toFixed(3))});XA||qA("main > section.sec h2, main > section.sec img").forEach(s=>{Wt.fromTo(s,{x:-12,clipPath:"inset(0% 100% 0% 0%)"},{x:0,clipPath:"inset(0% 0% 0% 0%)",clearProps:"clipPath",duration:1.8,ease:"power2.out",scrollTrigger:{trigger:s,start:"top 90%",once:!0}})})});var vR=jm(()=>{sh();cp();i_();Cv();Iv();Fv();Ov();zv();Hv();var K3=by(Vv());Wt.registerPlugin(ht);var je=(s,e=document)=>e.querySelector(s),Xt=(s,e=document)=>[...e.querySelectorAll(s)],fs=(s,e,t)=>Math.min(t,Math.max(e,s)),Ym=document.documentElement,rn=matchMedia("(prefers-reduced-motion: reduce)").matches,Wm=matchMedia("(max-width: 900px)").matches||matchMedia("(pointer: coarse)").matches,Qv=/OculusBrowser|Quest|Pico|Wolvic|visionOS/i.test(navigator.userAgent),Vf=matchMedia("(pointer: fine) and (hover: hover)").matches&&!Qv;Qv&&document.documentElement.classList.add("xr-browser");rn&&Ym.classList.add("reduced");Vf&&!rn&&document.body.classList.add("has-cursor");var Zm=s=>Math.round(s).toLocaleString("de-DE");function YA(){try{return!!document.createElement("canvas").getContext("webgl2")}catch{return!1}}var Hf=je("#preloader"),ZA=je("#preBar"),JA=je("#preM"),$A=Xt(".pre__cmd span"),km={v:0};function Jm(s){Wt.to(km,{v:s,duration:rn?.01:.8,ease:"power2.out",overwrite:!0,onUpdate:()=>{ZA.style.width=km.v*100+"%",JA.textContent=Zm(km.v*2e3)}})}function $m(s){Hf.dataset.step=s,$A.forEach((e,t)=>{e.classList.toggle("is-on",t===s),e.classList.toggle("is-out",t<s)})}$m(0);Jm(.15);var Mn=null;rn||(Mn=new t_({lerp:.09,smoothWheel:!0,wheelMultiplier:.9}),window.__cfDrive=Mn,Mn.on("scroll",ht.update),Wt.ticker.add(s=>Mn.raf(s*1e3)),Wt.ticker.lagSmoothing(0),Mn.stop());function Hm(s){Mn?Mn.scrollTo(s,{duration:1.8,easing:e=>1-Math.pow(1-e,4)}):window.scrollTo(0,s)}document.addEventListener("click",s=>{let e=s.target.closest('a[href^="#"]');if(!e)return;let t=e.getAttribute("href");if(s.preventDefault(),jv(),e.dataset.scrollChapter){let i=nr[+e.dataset.scrollChapter];Hm(Gf()+i.p*Wf());return}if(t==="#top"){Hm(0);return}let n=je(t);n&&(Hm(n.getBoundingClientRect().top+scrollY-(t==="#termin"?60:0)),t==="#termin"&&setTimeout(()=>je("#bk input")?.focus({preventScroll:!0}),1900))});var zf=je("#nav"),Xm=je(".burger"),Fc=je("#menu");function jv(){Fc.hidden||(Fc.hidden=!0,Xm.setAttribute("aria-expanded","false"),Mn&&Mn.start())}Xm.addEventListener("click",()=>{let s=Fc.hidden;Fc.hidden=!s,Xm.setAttribute("aria-expanded",String(s)),s?(Mn&&Mn.stop(),rn||Wt.from("#menu li",{y:30,opacity:0,stagger:.05,duration:.7,ease:"expo.out"}),je("#menu a").focus()):Mn&&Mn.start()});addEventListener("keydown",s=>{s.key==="Escape"&&jv()});var Vm=0,KA=Xt(".sec--paper, .sec--paper2");function QA(){let s=scrollY;zf.classList.toggle("is-solid",s>innerHeight*.6&&s>Gf()+Wf()),zf.classList.toggle("is-hidden",!rn&&s>Vm+4&&s>innerHeight*1.2&&Fc.hidden&&s>Gf()+Wf()),s<Vm-4&&zf.classList.remove("is-hidden"),Vm=s;let e=40,t=!1;for(let n of KA){let i=n.getBoundingClientRect();if(i.top<=e&&i.bottom>e){t=!0;break}}zf.classList.toggle("is-light",t)}var Gv=je(".sound");Gv.addEventListener("click",()=>{let s=Ba.toggle();Gv.setAttribute("aria-pressed",String(s)),je(".sound__txt").textContent=s?"Ton an":"Ton aus"});var Oc=je(".stage"),Ic=je(".stage__sticky"),Gf=()=>Oc.offsetTop,Wf=()=>Math.max(1,Oc.offsetHeight-innerHeight),jA=Xt(".panel",Oc).map(s=>({el:s,from:+s.dataset.from,in:+s.dataset.in,out:+s.dataset.out,to:+s.dataset.to,kids:[...s.children],right:s.classList.contains("panel--right"),hero:s.classList.contains("hero")})),Wv=je(".stage__scrim"),eR=je("#hudClock"),tR=je("#hudDist"),ey=je("#hudRate"),nR=je("#hudBar"),iR=Xt(".hud__steps li"),Xv=je(".hud__pulse"),sR=Xt(".stage__fallback img"),Vt=null,Xf=YA();if(Xf)try{Vt=Rv(je(".stage__gl"),{mobile:Wm,reduced:rn})}catch{Vt=null,Xf=!1}Xf||Ym.classList.add("no-webgl");window.__KW={get state(){return Vt?.state},jump:s=>Vt&&Vt.jump(s)};Vt&&"xr"in navigator&&Vt.xrSupported().then(s=>{s&&(Ym.classList.add("has-xr"),Xt(".xr-btn").forEach(e=>{e.hidden=!1,e.addEventListener("click",async()=>{try{e.disabled=!0,await Vt.enterXR()}catch{}finally{e.disabled=!1}})}))}).catch(()=>{});function rR(s,e){return s<=e.from||s>=e.to?0:s<e.in?(s-e.from)/(e.in-e.from):s>e.out?1-(s-e.out)/(e.to-e.out):1}var qv=-1,ty=0;function oR(s){let e=0,t=0;for(let g of jA){let m=fs(rR(s,g),0,1),_=m*m*(3-2*m);if(g.hero||(g.right?t=Math.max(t,_):e=Math.max(e,_)),g.el.style.opacity=_.toFixed(3),g.el.classList.toggle("is-vis",_>.001),!g.hero&&_>.001&&_<.999){let v=s>g.out;g.kids.forEach((S,y)=>{S.style.transform=`translate3d(0,${((1-_)*(v?-1:1)*(22+y*14)).toFixed(1)}px,0)`,S.style.filter=`blur(${((1-_)*6).toFixed(2)}px)`})}else!g.hero&&_>=.999&&g.kids.forEach(v=>{v.style.transform="",v.style.filter=""})}Wv.style.setProperty("--sl",(e*.62).toFixed(3)),Wv.style.setProperty("--sr",(t*.62).toFixed(3)),oy(s);let n=[[0,347,0],[.16,352,0],[.32,364,420],[.48,381,925],[.64,398,1480],[.76,414,1750],[.81,415,1839.286],[.9,416,2e3],[1,432,2e3]],i=0;for(;i<n.length-2&&s>n[i+1][0];)i++;let[r,o,a]=n[i],[l,c,h]=n[i+1],d=fs((s-r)/(l-r),0,1),f=a+(h-a)*d,u=Math.round(o+(c-o)*d);eR.textContent=String(Math.floor(u/60)).padStart(2,"0")+":"+String(Math.floor(u%60)).padStart(2,"0"),tR.textContent=Zm(f)+" m",nR.style.width=f/20+"%";let p=0;nr.forEach((g,m)=>{s>=g.p-.06&&(p=m)}),p!==qv&&(iR.forEach((g,m)=>g.classList.toggle("is-on",m===p)),sR.forEach((g,m)=>g.classList.toggle("is-on",m===p)),qv=p),Oc.classList.toggle("is-hero",s<.05),ey.textContent=Math.round(Vt?Vt.state.rate:Oa(s).rate)}Vt&&(Vt.onCatch(s=>{Xv.classList.add("is-hit"),requestAnimationFrame(()=>requestAnimationFrame(()=>Xv.classList.remove("is-hit"))),Ba.catch(s)}),setInterval(()=>{ey.textContent=Math.round(Vt.state.rate)},250));function qm(){return fs((scrollY-Gf())/Wf(),0,1)}if(Vt){let s=je(".stage__gl");Ic.addEventListener("pointermove",e=>{let t=Ic.getBoundingClientRect();Vt.setPointer((e.clientX-t.left)/t.width*2-1,(e.clientY-t.top)/t.height*2-1,!e.target.closest("a,button,.panel--left > *,.panel--right > *"))},{passive:!0}),Ic.addEventListener("pointerleave",()=>Vt.setPointer(0,0,!1)),Ic.addEventListener("pointerdown",e=>{if(e.target.closest("a,button"))return;let t=Ic.getBoundingClientRect();Vt.splash((e.clientX-t.left)/t.width*2-1,(e.clientY-t.top)/t.height*2-1)}),new IntersectionObserver(e=>e.forEach(t=>{t.isIntersecting?Vt.start():Vt.stop()}),{rootMargin:"60px"}).observe(Oc),addEventListener("resize",()=>Vt.resize())}var za=je(".wm"),aR=je(".wm__in"),Yf=Xt(".wm .ch"),ny=je(".wm__base"),Ha=document.createElement("canvas"),ir=Ha.getContext("2d"),ka=.5,Uc=!0,Lc=Yf.map(()=>({w:820,tw:820,y:0,o:1}));function Km(){let s=innerWidth,e=innerHeight;za.style.setProperty("--wm-size","100px");let t=aR.getBoundingClientRect().width||700,n=Math.min(s*(Wm?.9:.86)/t*100,e*.3);za.style.setProperty("--wm-size",n.toFixed(1)+"px"),je(".hero").style.setProperty("--wm-size",n.toFixed(1)+"px"),za.style.setProperty("--wm-top","0px");let i=ny.getBoundingClientRect().top-za.getBoundingClientRect().top,r=e*(Wm?.6:.655);za.style.setProperty("--wm-top",(r-i).toFixed(1)+"px"),je(".hero").style.setProperty("--wm-top",(r-i).toFixed(1)+"px"),Ha.width=Math.round(s*ka),Ha.height=Math.round(e*ka),Uc=!0}function iy(){if(!Vt)return;let s=innerHeight,e=parseFloat(getComputedStyle(za).fontSize),t=ny.getBoundingClientRect().top;ir.setTransform(ka,0,0,ka,0,0),ir.clearRect(0,0,Ha.width/ka,Ha.height/ka),ir.fillStyle="#fff",ir.textBaseline="alphabetic","fontStretch"in ir&&(ir.fontStretch="expanded"),Yf.forEach((n,i)=>{let r=n.getBoundingClientRect(),o=Lc[i];ir.globalAlpha=o.o,ir.font=`${Math.round(o.w)} ${e}px Archivo`,ir.fillText(n.textContent,r.left,t+o.y)}),Vt.setWord(Ha,1-t/s)}var sy=-9999,ry=-9999;Vf&&!rn&&addEventListener("pointermove",s=>{sy=s.clientX,ry=s.clientY},{passive:!0});function lR(){let s=Uc;Uc=!1,Yf.forEach((e,t)=>{let n=Lc[t],i=e.getBoundingClientRect(),r=sy-(i.left+i.width/2),o=ry-(i.top+i.height/2);n.tw=ty<.06?820-560*Math.exp(-(r*r+o*o)/(300*150)):820;let a=n.w+(n.tw-n.w)*.14;Math.abs(a-n.w)>.5&&(n.w=a,e.style.setProperty("--w",Math.round(a)),s=!0)}),s&&iy()}var Yv=-1;function oy(s){let e=fs(s/.065,0,1);if(Math.abs(e-Yv)<5e-4)return;Yv=e,Yf.forEach((n,i)=>{let r=fs(e*1.6-i%5*.08-Math.floor(i/5)*.04,0,1),o=r*r;Lc[i].y=-o*(120+i*10),Lc[i].o=1-o,n.style.transform=`translate3d(0,${Lc[i].y.toFixed(1)}px,0)`,n.style.opacity=(1-o).toFixed(3)}),je(".hero__row").style.opacity=(1-e*1.4).toFixed(3),je(".hero__kicker").style.opacity=(.75-e).toFixed(3),je(".hero__tag").style.opacity=(.62-e).toFixed(3);let t=je(".hero__hint");t&&(t.style.opacity=(.7-e*2).toFixed(3)),Uc=!0}Wt.ticker.add(()=>{let s=qm();ty=s,Vt&&Vt.setProgress(s),oR(Vt?.state.ps??s),QA(),s<.1&&lR()});function cR(s){let e=t=>{[...t.childNodes].forEach(n=>{if(n.nodeType===3){let i=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(r=>{if(!r)return;if(/^\s+$/.test(r)){i.appendChild(document.createTextNode(r));return}let o=document.createElement("span");o.className="line";let a=document.createElement("span");a.textContent=r,o.appendChild(a),i.appendChild(o)}),n.replaceWith(i)}else n.nodeType===1&&e(n)})};return e(s),Xt(".line > span",s)}if(!rn){Xt(".reveal-lines").forEach(i=>{let r=cR(i);Wt.from(r,{yPercent:110,rotate:3,duration:1.2,ease:"expo.out",stagger:.035,scrollTrigger:{trigger:i,start:"top 85%"}})});let s=Xt(".sec .kicker, .sec p:not(.sig):not(.hand), .odo li, .person, .fleet li, .yr, .faq details, .fee, .bk fieldset, .pane dl, address, .visit__dl, .map, .booking__img, .notes__portrait").filter(i=>!i.closest("#anfahrt,#chronik"));s.forEach(i=>i.classList.add("rv")),ht.batch(s,{start:"top 90%",once:!0,onEnter:i=>Wt.to(i,{opacity:1,y:0,duration:1.1,ease:"expo.out",stagger:{amount:.16},overwrite:!0})}),Xt(".brief__img img, .boats__hero img").forEach(i=>Wt.fromTo(i,{yPercent:-8},{yPercent:6,ease:"none",scrollTrigger:{trigger:i.parentElement,start:"top bottom",end:"bottom top",scrub:!0}}));let e=Xt(".h-l"),t=Wt.quickSetter(e,"skewY","deg"),n=0;Wt.ticker.add(()=>{let i=Mn?Mn.velocity:0;n+=(fs(i*-.06,-3,3)-n)*.12,Math.abs(n)>.01&&t(n)})}var ay=new IntersectionObserver(s=>s.forEach(e=>{e.isIntersecting&&(e.target.classList.add("is-in"),ay.unobserve(e.target))}),{threshold:.4});Xt(".sig, .book").forEach(s=>ay.observe(s));var ly=new IntersectionObserver(s=>s.forEach(e=>{e.isIntersecting&&(Xt(".hand.l").forEach((n,i)=>setTimeout(()=>n.classList.add("is-in"),rn?0:i*520)),ly.disconnect())}),{threshold:.3});ly.observe(je(".book"));Xt(".odo__n").forEach(s=>{let e=Zm(+s.dataset.to);s.textContent="",s.setAttribute("aria-label",e);let t=[];[...e].forEach(r=>{if(/\d/.test(r)){let o=document.createElement("span");o.className="dg",o.setAttribute("aria-hidden","true");for(let a=0;a<=19;a++){let l=document.createElement("span");l.textContent=a%10,o.appendChild(l)}s.appendChild(o),t.push([o,+r])}else{let o=document.createElement("span");o.textContent=r,o.setAttribute("aria-hidden","true"),s.appendChild(o)}});let n=()=>t.forEach(([r,o],a)=>{r.style.transitionDelay=a*.09+"s",r.style.transform=`translateY(${-(10+o)}em)`});if(rn){t.forEach(([r,o])=>{r.style.transition="none",r.style.transform=`translateY(${-(10+o)}em)`});return}let i=new IntersectionObserver(r=>{r[0].isIntersecting&&(n(),i.disconnect())},{threshold:.5});i.observe(s)});var Qm=je(".slider"),To=Xt(".teams__tabs button"),hR=Xt(".pane"),uR=je("#slNum"),fR=Xt(".slider__imgs img"),Eo=null,Ao=0;if(Xf&&window.KW_TEX)try{Eo=Pv(je(".slider__gl"),["achter","jugend","masters","breiten"].map(s=>window.KW_TEX[s]),{reduced:rn}),Eo.ready.then(()=>Qm.classList.add("has-gl"))}catch{Eo=null}function Ga(s,e,t){if(s=(s+4)%4,s===Ao)return;let n=s>Ao;Ao=s,Eo&&Eo.go(s,e??(n?.85:.15),t??.5),fR.forEach((i,r)=>i.classList.toggle("is-on",r===s)),To.forEach((i,r)=>{i.setAttribute("aria-selected",String(r===s)),i.tabIndex=r===s?0:-1}),hR.forEach((i,r)=>i.classList.toggle("is-on",r===s)),uR.textContent=String(s+1).padStart(2,"0"),Ba.bell()}To.forEach(s=>s.addEventListener("click",()=>Ga(+s.dataset.i,.5,.5)));Xt(".slider__nav .circ").forEach(s=>s.addEventListener("click",()=>Ga(Ao+ +s.dataset.dir,+s.dataset.dir>0?.92:.08,.5)));Qm.addEventListener("keydown",s=>{s.key==="ArrowRight"&&Ga(Ao+1),s.key==="ArrowLeft"&&Ga(Ao-1)});To.forEach((s,e)=>s.addEventListener("keydown",t=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(t.key))return;t.preventDefault();let n=t.key==="Home"?0:t.key==="End"?To.length-1:(e+(t.key==="ArrowLeft"?-1:1)+To.length)%To.length;Ga(n),To[n].focus({preventScroll:!0})}));{let s=Qm,e=null,t=()=>{e=null,Eo?.setVel(0)};s.addEventListener("pointerdown",n=>{if(!n.isPrimary||n.button!==0)return t();e={id:n.pointerId,x:n.clientX,y:n.clientY},s.setPointerCapture(n.pointerId)}),s.addEventListener("pointermove",n=>{if(!e||e.id!==n.pointerId||rn)return;let i=Math.abs(n.clientX-e.x),r=Math.abs(n.clientY-e.y);i>r&&Eo?.setVel(Math.min(1.5,i/95))});for(let n of["pointercancel","lostpointercapture"])s.addEventListener(n,t);window.addEventListener("blur",t),s.addEventListener("pointerup",n=>{if(!e||e.id!==n.pointerId)return;let i=n.clientX-e.x,r=n.clientY-e.y;t();let o=Math.hypot(i,r)<8;if(!o&&Math.abs(i)<=Math.max(36,1.3*Math.abs(r)))return;let a=s.getBoundingClientRect();Ga(Ao+(o||i<0?1:-1),fs((n.clientX-a.left)/a.width,0,1),fs(1-(n.clientY-a.top)/a.height,0,1))})}var Wi=je(".chronik__track"),Zv=je(".chronik__boat"),Jv=Xt(".yr__n"),wo=Xt(".yr",Wi),cy=Xt("[data-year-step]"),dR=matchMedia("(max-width:640px)"),Ro,qf=()=>Math.max(0,Wi.scrollWidth-(Ro?innerWidth:Wi.clientWidth)),hy=()=>Ro?fs(scrollY-Ro.start,0,qf()):Wi.scrollLeft,Ur=()=>{if(dR.matches){let t=Wi.scrollLeft/Math.max(1,Wi.clientWidth),n=fs(Math.floor(t),0,wo.length-1),i=Math.max(wo[n].offsetHeight,t-n>.015&&n+1<wo.length?wo[n+1].offsetHeight:0);Wi.style.setProperty("--reading-height",i+12+"px")}else Wi.style.removeProperty("--reading-height");let s=hy(),e=qf();for(let t of cy)t.disabled=t.dataset.yearStep==="-1"?s<2:s>=e-2};for(let s of cy)s.addEventListener("click",()=>{let e=wo.map(i=>i.getBoundingClientRect().left-wo[0].getBoundingClientRect().left),t=hy(),n=s.dataset.yearStep==="-1"?e.reverse().find(i=>i<t-4)??0:Math.min(qf(),e.find(i=>i>t+4)??qf());if(Ro){let i=Ro.start+n;Mn?Mn.scrollTo(i,{duration:.72,easing:r=>1-(1-r)**3}):window.scrollTo({top:i,behavior:"smooth"})}else Wi.scrollTo({left:n,behavior:rn?"instant":"smooth"})});Wi.addEventListener("scroll",Ur,{passive:!0});addEventListener("resize",Ur);if(window.ResizeObserver){let s=new ResizeObserver(Ur);wo.forEach(e=>s.observe(e))}Ur();Wt.matchMedia().add("(min-width: 901px) and (min-height: 601px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",()=>{Wi.scrollLeft=0;let s=()=>Math.max(0,Wi.scrollWidth-innerWidth);return Ro=Wt.to(Wi,{x:()=>-s(),ease:"none",scrollTrigger:{trigger:".chronik",start:"top top",end:()=>"+="+s(),pin:".chronik__pin",scrub:.6,invalidateOnRefresh:!0,onRefresh:Ur,onUpdate:t=>{Ur(),Zv.style.left=`calc(${(t.progress*100).toFixed(2)}% - ${(t.progress*46).toFixed(1)}px)`,Jv.forEach(n=>{let i=n.getBoundingClientRect(),r=(i.left+i.width/2)/innerWidth,o=Math.exp(-Math.pow((r-.42)*2.6,2));n.style.setProperty("--yw",Math.round(200+620*o)),n.style.setProperty("--ys",(62+40*o).toFixed(1)+"%")})}}}).scrollTrigger,Ur(),()=>{Ro=null,Jv.forEach(t=>{t.style.removeProperty("--yw"),t.style.removeProperty("--ys")}),Zv.style.removeProperty("left"),requestAnimationFrame(Ur)}});Xt(".fleet li").forEach(s=>{let e=document.createElement("img");e.className="fleet__thumb",e.alt="",e.loading="lazy",e.src=`assets/img/${s.dataset.img}.webp`,s.appendChild(e)});var Dc=je(".fleet__preview"),pR=Dc.querySelector("img");if(Vf&&!rn){let s=0,e=0,t=0,n=0,i=0;Vf&&Xt(".fleet li").forEach(r=>{r.addEventListener("pointerenter",()=>{pR.src=`assets/img/${r.dataset.img}.webp`,Dc.classList.add("is-on")}),r.addEventListener("pointerleave",()=>Dc.classList.remove("is-on"))}),addEventListener("pointermove",r=>{t=r.clientX+24,n=r.clientY-110},{passive:!0}),Wt.ticker.add(()=>{s+=(t-s)*.16,e+=(n-e)*.16;let r=fs((s-i)*.4,-12,12);i=s,Dc.style.transform=`translate3d(${s}px,${e}px,0) rotate(${r.toFixed(2)}deg) scale(${Dc.classList.contains("is-on")?1:.8})`})}var sr=je("#bk"),kf=je("#calGrid"),mR=je("#calMonth"),Gm=je("#slots"),$v=je("#bkErr"),gR={erw:{name:"Probetraining Erwachsene",dow:6,slots:["09:00","11:00"],dur:90},jug:{name:"Jugend-Schnuppern ab 11",dow:3,slots:["16:30"],dur:60},mas:{name:"Masters-Einstieg",dow:2,slots:["18:00","19:30"],dur:90}},_R=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],Va=new Date;Va.setHours(0,0,0,0);var gi=new Date(Va.getFullYear(),Va.getMonth(),1),Or=null,Br=null,Nc=()=>gR[sr.art.value];function Wa(){mR.textContent=_R[gi.getMonth()]+" "+gi.getFullYear(),kf.innerHTML="";let s=(gi.getDay()+6)%7,e=new Date(gi.getFullYear(),gi.getMonth()+1,0).getDate();for(let n=0;n<s;n++)kf.appendChild(document.createElement("span"));for(let n=1;n<=e;n++){let i=new Date(gi.getFullYear(),gi.getMonth(),n);if(i>Va&&i.getDay()===Nc().dow&&!(i.getMonth()===11&&n>=24)&&!(i.getMonth()===0&&n<=6)){let o=document.createElement("button");o.type="button",o.textContent=n,o.setAttribute("aria-label",i.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long"})),o.setAttribute("aria-pressed",String(Or&&+Or==+i)),o.addEventListener("click",()=>{Or=i,Br=null,Wa(),Bc()}),kf.appendChild(o)}else{let o=document.createElement("span");o.textContent=n,kf.appendChild(o)}}let t=gi.getMonth();je("#calHint").textContent=t>=10||t<=2?"Winter: Training im Ruderbecken und auf dem Ergometer. Zwischen den Jahren ist das Bootshaus zu.":"Saison: Training auf dem Neckar, Treffpunkt am Bootssteg.",je("#calPrev").disabled=gi<=new Date(Va.getFullYear(),Va.getMonth(),1)}function Bc(){if(Gm.innerHTML="",!Or){Gm.innerHTML='<p class="muted">Bitte zuerst einen Tag w\xE4hlen.</p>';return}Nc().slots.forEach(s=>{let e=document.createElement("button");e.type="button",e.textContent=s+" Uhr",e.setAttribute("aria-pressed",String(Br===s)),e.addEventListener("click",()=>{Br=s,Bc()}),Gm.appendChild(e)})}je("#calPrev").addEventListener("click",()=>{gi=new Date(gi.getFullYear(),gi.getMonth()-1,1),Wa()});je("#calNext").addEventListener("click",()=>{gi=new Date(gi.getFullYear(),gi.getMonth()+1,1),Wa()});Xt("input[name=art]").forEach(s=>s.addEventListener("change",()=>{Or=null,Br=null,Wa(),Bc()}));Wa();Bc();sr.addEventListener("submit",s=>{s.preventDefault(),$v.textContent="";let e=[];Or||e.push("einen Tag"),Br||e.push("eine Uhrzeit"),sr.name.value.trim()||e.push("deinen Namen"),/^\S+@\S+\.\S+$/.test(sr.mail.value)||e.push("eine g\xFCltige E-Mail");let t=+sr.age.value;if((!t||t<11)&&e.push("dein Alter (ab 11 Jahren)"),sr.swim.checked||e.push("die Best\xE4tigung, dass du schwimmen kannst"),e.length){$v.textContent="Bitte noch angeben: "+e.join(", ")+".";return}let[n,i]=Br.split(":").map(Number),r=new Date(Or);r.setHours(n,i);let o=new Date(r.getTime()+Nc().dur*6e4),a=h=>h.getFullYear()+String(h.getMonth()+1).padStart(2,"0")+String(h.getDate()).padStart(2,"0")+"T"+String(h.getHours()).padStart(2,"0")+String(h.getMinutes()).padStart(2,"0")+"00",l=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//RC Kielwasser//Probetraining//DE","BEGIN:VEVENT","UID:"+Date.now()+"@rc-kielwasser.de","DTSTAMP:"+a(new Date),"DTSTART;TZID=Europe/Berlin:"+a(r),"DTEND;TZID=Europe/Berlin:"+a(o),"SUMMARY:"+Nc().name+" \u2013 RC Kielwasser","LOCATION:Bootshaus\\, Am Leinpfad 7\\, 69120 Heidelberg","DESCRIPTION:Sportsachen\\, Handtuch und warme Socken mitbringen.","END:VEVENT","END:VCALENDAR"].join(`\r
`);je("#icsLink").href="data:text/calendar;charset=utf-8,"+encodeURIComponent(l),je("#bibNo").textContent=String(18+Math.floor(Math.random()*61)),je("#bibWhat").textContent=Nc().name,je("#bibWhen").textContent=r.toLocaleDateString("de-DE",{weekday:"long",day:"numeric",month:"long",year:"numeric"})+" \xB7 "+Br+" Uhr",sr.hidden=!0;let c=je("#bibDone");c.hidden=!1,c.focus({preventScroll:!0}),rn||Wt.from(".bib__card",{rotate:-8,y:60,opacity:0,duration:1.2,ease:"elastic.out(1,0.6)"}),Ba.bell(),ht.refresh()});je("#bkAgain").addEventListener("click",()=>{sr.reset(),Or=Br=null,Wa(),Bc(),je("#bibDone").hidden=!0,sr.hidden=!1,ht.refresh()});Bv('.btn--cta, .btn--ghost:not(.xr-btn):not([href^="tel"])');{let s=je(".regatta");if(s){let e=Xt(".lane",s),t=Uv(s,{mode:"iris",reduced:rn}),n=o=>Math.min(1,Math.max(0,o));t.onProgress(o=>{e.forEach((a,l)=>{let c=rn?1:n(o*1.75-l*.13),h=1-Math.pow(1-c,3);a.style.setProperty("--q",h.toFixed(4))})});let i=je("#strokeCount"),r=kv(je(".regatta__water",s),{host:je(".regatta__pool",s),reduced:rn,laneY:.5,scale:1.12,blade:"#CFE3F2",crew:"#14222E",hull:"#ffffff",rigger:"rgba(20,34,46,.6)",wake:"rgba(255,255,255,",onStroke:o=>{i.textContent=o}});Xt("[data-year]").forEach(o=>{o.textContent=new Date().getFullYear()})}}Dv();Lv();Nv();addEventListener("resize",()=>{Km(),ht.refresh()});const cfOpening=document.documentElement.hasAttribute("data-cf-screen");var xR=new Promise(s=>setTimeout(s,rn?150:cfOpening?590:1100)),uy=document.fonts?Promise.race([document.fonts.ready,new Promise(s=>setTimeout(s,1600))]):Promise.resolve();setTimeout(()=>$m(1),rn?0:500);uy.then(()=>{Jm(.7),Km()});Promise.all([xR,uy]).then(()=>{Km(),oy(qm()),iy(),Vt&&(Vt.jump(qm()),Vt.renderOnce()),Jm(1),$m(2),Ba.bell(),setTimeout(fy,rn?30:250)});setTimeout(()=>fy(),rn?600:2400);var Kv=!1;function fy(){if(Kv)return;Kv=!0;let s=!1,e=()=>{s||(s=!0,Hf.remove(),Mn&&Mn.start()),ht.refresh()};if(rn){e();return}if(cfOpening){Wt.to(Hf,{opacity:0,duration:.32,ease:"power1.inOut",onComplete:e});return}Wt.timeline({onComplete:e}).to(".pre__cmd, .pre__meta, .pre__light",{opacity:0,y:-20,duration:.5,ease:"power2.in"}).to(".pre__line",{scaleX:3,opacity:0,duration:.8,ease:"expo.in"},"-=0.3").to(Hf,{clipPath:"inset(0 0 100% 0)",duration:1,ease:"expo.inOut"},"-=0.35").add(()=>{s||(s=!0,Hf.remove(),Mn&&Mn.start())}).from(".wm .ch",{yPercent:115,duration:1.5,ease:"expo.out",stagger:.05,onUpdate:()=>{Uc=!0}},"-=0.6").from(".hero__tag, .hero__kicker, .hero__row > *, .hero__hint",{y:24,opacity:0,duration:1,ease:"expo.out",stagger:.07},"-=1.2").from(".nav > *",{y:-20,opacity:0,duration:.9,ease:"expo.out",stagger:.06},"-=1.1")}});vR();})();
