(()=>{var nv=Object.defineProperty;var iv=(s,e,t)=>e in s?nv(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var zt=(s,e,t)=>()=>{if(t)throw t[0];try{return s&&(e=s(s=0)),e}catch(n){throw t=[n],n}};var sv=(s,e)=>()=>{try{return e||s((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};var Ue=(s,e,t)=>iv(s,typeof e!="symbol"?e+"":e,t);function os(s){if(s===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return s}function _p(s,e){s.prototype=Object.create(e.prototype),s.prototype.constructor=s,s.__proto__=e}var si,sa,Lh,Tn,Wt,Ei,Lt,Th,rv,ov,vp,av,lv,dn,en,ls,zl,Yi,ii,Dh,Cl,xp,Ln,cv,uv,cp,Nh,pr,_h,Fh,hv,fv,Yt,Xi,wh,Uh,li,Ll,yp,Sp,kl,ra,Mp,oa,dv,Rl,pv,Oh,Ds,Eh,bp,ti,vh,up,Pl,Bh,zh,Ns,kh,Xn,tn,qt,mr,mv,Dl,Hh,Tp,wp,Ep,ci,gv,Yr,hp,Nl,ta,_v,Ap,Hl,Fs,hr,vv,Ah,xv,fp,$r,Fl,Vl,Gl,Cp,qi,Rp,Pp,yv,Ul,Sv,Mv,Zr,dp,bv,wi,na,Us,ua,wn,Tv,Ch,Ip,wv,Ai,Rh,Lp,Dp,Ph,Np,Fp,Ev,Av,Cv,Up,Rv,Pv,Kr,Op,Iv,pp,ai,jo,qr,Bp,zp,Ut,ea,xh,kp,Hp,mp,as,Lv,Vh,aa,ni,Jr,gt,Dv,Nv,Fv,Uv,Ov,Bv,fr,gr,Vp,yh,Sh,Gh,la,In,zv,Wh,kv,Xh,Ls,Ih,qh,Hv,Vv,Gv,ia,Ol,Gp,rn,Yh,Wp,Wv,Xv,Wl,Xp,qv,$h,Zh,Yv,$v,Zv,Jh,qn,dr,Il,Jv,gp,Kv,Mh,ca,qp,Qv,Bl,jv,ex,bh,Dn,tx,nx,ix,sx,rx,ox,ax,lx,cx,ux,hx,fx,dx,px,mx,gx,_x,vx,Kh=zt(()=>{si={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},sa={duration:.5,overwrite:!1,delay:0},Ei=1e8,Lt=1/Ei,Th=Math.PI*2,rv=Th/4,ov=0,vp=Math.sqrt,av=Math.cos,lv=Math.sin,dn=function(e){return typeof e=="string"},en=function(e){return typeof e=="function"},ls=function(e){return typeof e=="number"},zl=function(e){return typeof e>"u"},Yi=function(e){return typeof e=="object"},ii=function(e){return e!==!1},Dh=function(){return typeof window<"u"},Cl=function(e){return en(e)||dn(e)},xp=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},Ln=Array.isArray,cv=/random\([^)]+\)/g,uv=/,\s*/g,cp=/(?:-?\.?\d|\.)+/gi,Nh=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,pr=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,_h=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,Fh=/[+-]=-?[.\d]+/,hv=/[^,'"\[\]\s]+/gi,fv=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,li={},Ll={},Sp=function(e){return(Ll=Yr(e,li))&&Dn},kl=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},ra=function(e,t){return!t&&console.warn(e)},Mp=function(e,t){return e&&(li[e]=t)&&Ll&&(Ll[e]=t)||li},oa=function(){return 0},dv={suppressEvents:!0,isStart:!0,kill:!1},Rl={suppressEvents:!0,kill:!1},pv={suppressEvents:!0},Oh={},Ds=[],Eh={},ti={},vh={},up=30,Pl=[],Bh="",zh=function(e){var t=e[0],n,i;if(Yi(t)||en(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=Pl.length;i--&&!Pl[i].targetTest(t););n=Pl[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new Gh(e[i],n)))||e.splice(i,1);return e},Ns=function(e){return e._gsap||zh(Ai(e))[0]._gsap},kh=function(e,t,n){return(n=e[t])&&en(n)?e[t]():zl(n)&&e.getAttribute&&e.getAttribute(t)||n},Xn=function(e,t){return(e=e.split(",")).forEach(t)||e},tn=function(e){return Math.round(e*1e5)/1e5||0},qt=function(e){return Math.round(e*1e7)/1e7||0},mr=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},mv=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},Dl=function(){var e=Ds.length,t=Ds.slice(0),n,i;for(Eh={},Ds.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Hh=function(e){return!!(e._initted||e._startAt||e.add)},Tp=function(e,t,n,i){Ds.length&&!Tn&&Dl(),e.render(t,n,i||!!(Tn&&t<0&&Hh(e))),Ds.length&&!Tn&&Dl()},wp=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(hv).length<2?t:dn(e)?e.trim():e},Ep=function(e){return e},ci=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},gv=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Yr=function(e,t){for(var n in t)e[n]=t[n];return e},hp=function s(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Yi(t[n])?s(e[n]||(e[n]={}),t[n]):t[n]);return e},Nl=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},ta=function(e){var t=e.parent||Yt,n=e.keyframes?gv(Ln(e.keyframes)):ci;if(ii(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},_v=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Ap=function(e,t,n,i,r){n===void 0&&(n="_first"),i===void 0&&(i="_last");var o=e[i],a;if(r)for(a=t[r];o&&o[r]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},Hl=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var r=t._prev,o=t._next;r?r._next=o:e[n]===t&&(e[n]=o),o?o._prev=r:e[i]===t&&(e[i]=r),t._next=t._prev=t.parent=null},Fs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},hr=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},vv=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},Ah=function(e,t,n,i){return e._startAt&&(Tn?e._startAt.revert(Rl):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},xv=function s(e){return!e||e._ts&&s(e.parent)},fp=function(e){return e._repeat?$r(e._tTime,e=e.duration()+e._rDelay)*e:0},$r=function(e,t){var n=Math.floor(e=qt(e/t));return e&&n===e?n-1:n},Fl=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},Vl=function(e){return e._end=qt(e._start+(e._tDur/Math.abs(e._ts||e._rts||Lt)||0))},Gl=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=qt(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),Vl(e),n._dirty||hr(n,e)),e},Cp=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Fl(e.rawTime(),t),(!t._dur||ua(0,t.totalDuration(),n)-t._tTime>Lt)&&t.render(n,!0)),hr(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-Lt}},qi=function(e,t,n,i){return t.parent&&Fs(t),t._start=qt((ls(n)?n:!n&&Ul(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==Yt?wi(e,n,t):e._time)+t._delay),t._end=qt(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Ap(e,t,"_first","_last",e._sort?"_start":0),Ul(t)||(e._recent=t),i||Cp(e,t),e._ts<0&&Gl(e,e._tTime),e},Rp=function(e,t){return(li.ScrollTrigger||kl("scrollTrigger",t))&&li.ScrollTrigger.create(t,e)},Pp=function(e,t,n,i,r){if(qh(e,t,r),!e._initted)return 1;if(!n&&e._pt&&!Tn&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&bp!==ni.frame)return Ds.push(e),e._lazy=[r,i],1},yv=function s(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||s(t))},Ul=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},Sv=function(e,t,n,i){var r=e.ratio,o=t<0||!t&&(!e._start&&yv(e)&&!(!e._initted&&Ul(e))||(e._ts<0||e._dp._ts<0)&&!Ul(e))?0:1,a=e._rDelay,l=0,c,u,d;if(a&&e._repeat&&(l=ua(0,e._tDur,t),u=$r(l,a),e._yoyo&&u&1&&(o=1-o),u!==$r(e._tTime,a)&&(r=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==r||Tn||i||e._zTime===Lt||!t&&e._zTime){if(!e._initted&&Pp(e,t,i,n,l))return;for(d=e._zTime,e._zTime=t||(n?Lt:0),n||(n=t&&!d),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&Ah(e,t,n,!0),e._onUpdate&&!n&&ai(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&ai(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Fs(e,1),!n&&!Tn&&(ai(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},Mv=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Zr=function(e,t,n,i){var r=e._repeat,o=qt(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=r?r<0?1e10:qt(o*(r+1)+e._rDelay*r):o,a>0&&!i&&Gl(e,e._tTime=e._tDur*a),e.parent&&Vl(e),n||hr(e.parent,e),e},dp=function(e){return e instanceof In?hr(e):Zr(e,e._dur)},bv={_start:0,endTime:oa,totalDuration:oa},wi=function s(e,t,n){var i=e.labels,r=e._recent||bv,o=e.duration()>=Ei?r.endTime(!1):e._dur,a,l,c;return dn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?r._start:r.endTime(r._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?r:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(Ln(n)?n[0]:n).totalDuration()),a>1?s(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},na=function(e,t,n){var i=ls(t[1]),r=(i?2:1)+(e<2?0:1),o=t[r],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=ii(l.vars.inherit)&&l.parent;o.immediateRender=ii(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[r-1]}return new rn(t[0],o,t[r+1])},Us=function(e,t){return e||e===0?t(e):t},ua=function(e,t,n){return n<e?e:n>t?t:n},wn=function(e,t){return!dn(e)||!(t=fv.exec(e))?"":t[1]},Tv=function(e,t,n){return Us(n,function(i){return ua(e,t,i)})},Ch=[].slice,Ip=function(e,t){return e&&Yi(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Yi(e[0]))&&!e.nodeType&&e!==Xi},wv=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var r;return dn(i)&&!t||Ip(i,1)?(r=n).push.apply(r,Ai(i)):n.push(i)})||n},Ai=function(e,t,n){return Wt&&!t&&Wt.selector?Wt.selector(e):dn(e)&&!n&&(wh||!Jr())?Ch.call((t||Uh).querySelectorAll(e),0):Ln(e)?wv(e,n):Ip(e)?Ch.call(e,0):e?[e]:[]},Rh=function(e){return e=Ai(e)[0]||ra("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return Ai(t,n.querySelectorAll?n:n===e?ra("Invalid scope")||Uh.createElement("div"):e)}},Lp=function(e){return e.sort(function(){return .5-Math.random()})},Dp=function(e){if(en(e))return e;var t=Yi(e)?e:{each:e},n=fr(t.ease),i=t.from||0,r=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,d=i;return dn(i)?u=d={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],d=i[1]),function(f,h,p){var _=(p||t).length,m=o[_],g,x,M,y,T,w,v,b,I;if(!m){if(I=t.grid==="auto"?0:(t.grid||[1,Ei])[1],!I){for(v=-Ei;v<(v=p[I++].getBoundingClientRect().left)&&I<_;);I<_&&I--}for(m=o[_]=[],g=l?Math.min(I,_)*u-.5:i%I,x=I===Ei?0:l?_*d/I-.5:i/I|0,v=0,b=Ei,w=0;w<_;w++)M=w%I-g,y=x-(w/I|0),m[w]=T=c?Math.abs(c==="y"?y:M):vp(M*M+y*y),T>v&&(v=T),T<b&&(b=T);i==="random"&&Lp(m),m.max=v-b,m.min=b,m.v=_=(parseFloat(t.amount)||parseFloat(t.each)*(I>_?_-1:c?c==="y"?_/I:I:Math.max(I,_/I))||0)*(i==="edges"?-1:1),m.b=_<0?r-_:r,m.u=wn(t.amount||t.each)||0,n=n&&_<0?Bv(n):n}return _=(m[f]-m.min)/m.max||0,qt(m.b+(n?n(_):_)*m.v)+m.u}},Ph=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=qt(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(ls(n)?0:wn(n))}},Np=function(e,t){var n=Ln(e),i,r;return!n&&Yi(e)&&(i=n=e.radius||Ei,e.values?(e=Ai(e.values),(r=!ls(e[0]))&&(i*=i)):e=Ph(e.increment)),Us(t,n?en(e)?function(o){return r=e(o),Math.abs(r-o)<=i?r:o}:function(o){for(var a=parseFloat(r?o.x:o),l=parseFloat(r?o.y:0),c=Ei,u=0,d=e.length,f,h;d--;)r?(f=e[d].x-a,h=e[d].y-l,f=f*f+h*h):f=Math.abs(e[d]-a),f<c&&(c=f,u=d);return u=!i||c<=i?e[u]:o,r||u===o||ls(o)?u:u+wn(o)}:Ph(e))},Fp=function(e,t,n,i){return Us(Ln(e)?!t:n===!0?!!(n=0):!i,function(){return Ln(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},Ev=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(r,o){return o(r)},i)}},Av=function(e,t){return function(n){return e(parseFloat(n))+(t||wn(n))}},Cv=function(e,t,n){return Op(e,t,0,1,n)},Up=function(e,t,n){return Us(n,function(i){return e[~~t(i)]})},Rv=function s(e,t,n){var i=t-e;return Ln(e)?Up(e,s(0,e.length),t):Us(n,function(r){return(i+(r-e)%i)%i+e})},Pv=function s(e,t,n){var i=t-e,r=i*2;return Ln(e)?Up(e,s(0,e.length-1),t):Us(n,function(o){return o=(r+(o-e)%r)%r||0,e+(o>i?r-o:o)})},Kr=function(e){return e.replace(cv,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(uv);return Fp(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},Op=function(e,t,n,i,r){var o=t-e,a=i-n;return Us(r,function(l){return n+((l-e)/o*a||0)})},Iv=function s(e,t,n,i){var r=isNaN(e+t)?0:function(h){return(1-h)*e+h*t};if(!r){var o=dn(e),a={},l,c,u,d,f;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(Ln(e)&&!Ln(t)){for(u=[],d=e.length,f=d-2,c=1;c<d;c++)u.push(s(e[c-1],e[c]));d--,r=function(p){p*=d;var _=Math.min(f,~~p);return u[_](p-_)},n=t}else i||(e=Yr(Ln(e)?[]:{},e));if(!u){for(l in t)Wh.call(a,e,l,"get",t[l]);r=function(p){return Zh(p,a)||(o?e.p:e)}}}return Us(n,r)},pp=function(e,t,n){var i=e.labels,r=Ei,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&r>(a=Math.abs(a))&&(l=o,r=a);return l},ai=function(e,t,n){var i=e.vars,r=i[t],o=Wt,a=e._ctx,l,c,u;if(r)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ds.length&&Dl(),a&&(Wt=a),u=l?r.apply(c,l):r.call(c),Wt=o,u},jo=function(e){return Fs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!Tn),e.progress()<1&&ai(e,"onInterrupt"),e},Bp=[],zp=function(e){if(e)if(e=!e.name&&e.default||e,Dh()||e.headless){var t=e.name,n=en(e),i=t&&!n&&e.init?function(){this._props=[]}:e,r={init:oa,render:Zh,add:Wh,kill:$v,modifier:Yv,rawVars:0},o={targetTest:0,get:0,getSetter:Wl,aliases:{},register:0};if(Jr(),e!==i){if(ti[t])return;ci(i,ci(Nl(e,r),o)),Yr(i.prototype,Yr(r,Nl(e,o))),ti[i.prop=t]=i,e.targetTest&&(Pl.push(i),Oh[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}Mp(t,i),e.register&&e.register(Dn,i,qn)}else Bp.push(e)},Ut=255,ea={aqua:[0,Ut,Ut],lime:[0,Ut,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,Ut],navy:[0,0,128],white:[Ut,Ut,Ut],olive:[128,128,0],yellow:[Ut,Ut,0],orange:[Ut,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[Ut,0,0],pink:[Ut,192,203],cyan:[0,Ut,Ut],transparent:[Ut,Ut,Ut,0]},xh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*Ut+.5|0},kp=function(e,t,n){var i=e?ls(e)?[e>>16,e>>8&Ut,e&Ut]:0:ea.black,r,o,a,l,c,u,d,f,h,p;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),ea[e])i=ea[e];else if(e.charAt(0)==="#"){if(e.length<6&&(r=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+r+r+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&Ut,i&Ut,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&Ut,e&Ut]}else if(e.substr(0,3)==="hsl"){if(i=p=e.match(cp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,r=u*2-o,i.length>3&&(i[3]*=1),i[0]=xh(l+1/3,r,o),i[1]=xh(l,r,o),i[2]=xh(l-1/3,r,o);else if(~e.indexOf("="))return i=e.match(Nh),n&&i.length<4&&(i[3]=1),i}else i=e.match(cp)||ea.transparent;i=i.map(Number)}return t&&!p&&(r=i[0]/Ut,o=i[1]/Ut,a=i[2]/Ut,d=Math.max(r,o,a),f=Math.min(r,o,a),u=(d+f)/2,d===f?l=c=0:(h=d-f,c=u>.5?h/(2-d-f):h/(d+f),l=d===r?(o-a)/h+(o<a?6:0):d===o?(a-r)/h+2:(r-o)/h+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},Hp=function(e){var t=[],n=[],i=-1;return e.split(as).forEach(function(r){var o=r.match(pr)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},mp=function(e,t,n){var i="",r=(e+i).match(as),o=t?"hsla(":"rgba(",a=0,l,c,u,d;if(!r)return e;if(r=r.map(function(f){return(f=kp(f,t,1))&&o+(t?f[0]+","+f[1]+"%,"+f[2]+"%,"+f[3]:f.join(","))+")"}),n&&(u=Hp(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(as,"1").split(pr),d=c.length-1;a<d;a++)i+=c[a]+(~l.indexOf(a)?r.shift()||o+"0,0,0,0)":(u.length?u:r.length?r:n).shift());if(!c)for(c=e.split(as),d=c.length-1;a<d;a++)i+=c[a]+r[a];return i+c[d]},as=(function(){var s="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in ea)s+="|"+e+"\\b";return new RegExp(s+")","gi")})(),Lv=/hsl[a]?\(/,Vh=function(e){var t=e.join(" "),n;if(as.lastIndex=0,as.test(t))return n=Lv.test(t),e[1]=mp(e[1],n),e[0]=mp(e[0],n,Hp(e[1])),!0},ni=(function(){var s=Date.now,e=500,t=33,n=s(),i=n,r=1e3/240,o=r,a=[],l,c,u,d,f,h,p=function _(m){var g=s()-i,x=m===!0,M,y,T,w;if((g>e||g<0)&&(n+=g-t),i+=g,T=i-n,M=T-o,(M>0||x)&&(w=++d.frame,f=T-d.time*1e3,d.time=T=T/1e3,o+=M+(M>=r?0:r-M),y=1),x||(l=c(_)),y)for(h=0;h<a.length;h++)a[h](T,f,w,m)};return d={time:0,frame:0,tick:function(){p(!0)},deltaRatio:function(m){return f/(1e3/(m||60))},wake:function(){yp&&(!wh&&Dh()&&(Xi=wh=window,Uh=Xi.document||{},li.gsap=Dn,(Xi.gsapVersions||(Xi.gsapVersions=[])).push(Dn.version),Sp(Ll||Xi.GreenSockGlobals||!Xi.gsap&&Xi||{}),Bp.forEach(zp)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&d.sleep(),c=u||function(m){return setTimeout(m,o-d.time*1e3+1|0)},aa=1,p(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),aa=0,c=oa},lagSmoothing:function(m,g){e=m||1/0,t=Math.min(g||33,e)},fps:function(m){r=1e3/(m||240),o=d.time*1e3+r},add:function(m,g,x){var M=g?function(y,T,w,v){m(y,T,w,v),d.remove(M)}:m;return d.remove(m),a[x?"unshift":"push"](M),Jr(),M},remove:function(m,g){~(g=a.indexOf(m))&&a.splice(g,1)&&h>=g&&h--},_listeners:a},d})(),Jr=function(){return!aa&&ni.wake()},gt={},Dv=/^[\d.\-M][\d.\-,\s]/,Nv=/["']/g,Fv=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],r=1,o=n.length,a,l,c;r<o;r++)l=n[r],a=r!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(Nv,"").trim():+c,i=l.substr(a+1).trim();return t},Uv=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Ov=function(e){var t=(e+"").split("("),n=gt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[Fv(t[1])]:Uv(e).split(",").map(wp)):gt._CE&&Dv.test(e)?gt._CE("",e):n},Bv=function(e){return function(t){return 1-e(1-t)}},fr=function(e,t){return e&&(en(e)?e:gt[e]||Ov(e))||t},gr=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var r={easeIn:t,easeOut:n,easeInOut:i},o;return Xn(e,function(a){gt[a]=li[a]=r,gt[o=a.toLowerCase()]=n;for(var l in r)gt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=gt[a+"."+l]=r[l]}),r},Vp=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},yh=function s(e,t,n){var i=t>=1?t:1,r=(n||(e?.3:.45))/(t<1?t:1),o=r/Th*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*lv((u-o)*r)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:Vp(a);return r=Th/r,l.config=function(c,u){return s(e,c,u)},l},Sh=function s(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(r){return 1-n(1-r)}:Vp(n);return i.config=function(r){return s(e,r)},i};Xn("Linear,Quad,Cubic,Quart,Quint,Strong",function(s,e){var t=e<5?e+1:e;gr(s+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});gt.Linear.easeNone=gt.none=gt.Linear.easeIn;gr("Elastic",yh("in"),yh("out"),yh());(function(s,e){var t=1/e,n=2*t,i=2.5*t,r=function(a){return a<t?s*a*a:a<n?s*Math.pow(a-1.5/e,2)+.75:a<i?s*(a-=2.25/e)*a+.9375:s*Math.pow(a-2.625/e,2)+.984375};gr("Bounce",function(o){return 1-r(1-o)},r)})(7.5625,2.75);gr("Expo",function(s){return Math.pow(2,10*(s-1))*s+s*s*s*s*s*s*(1-s)});gr("Circ",function(s){return-(vp(1-s*s)-1)});gr("Sine",function(s){return s===1?1:-av(s*rv)+1});gr("Back",Sh("in"),Sh("out"),Sh());gt.SteppedEase=gt.steps=li.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),r=t?1:0,o=1-Lt;return function(a){return((i*ua(0,o,a)|0)+r)*n}}};sa.ease=gt["quad.out"];Xn("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(s){return Bh+=s+","+s+"Params,"});Gh=function(e,t){this.id=ov++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:kh,this.set=t?t.getSetter:Wl},la=(function(){function s(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Zr(this,+t.duration,1,1),this.data=t.data,Wt&&(this._ctx=Wt,Wt.data.push(this)),aa||ni.wake()}var e=s.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Zr(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(Jr(),!arguments.length)return this._tTime;var r=this._dp;if(r&&r.smoothChildTiming&&this._ts){for(Gl(this,n),!r._dp||r.parent||Cp(r,this);r&&r.parent;)r.parent._time!==r._start+(r._ts>=0?r._tTime/r._ts:(r.totalDuration()-r._tTime)/-r._ts)&&r.totalTime(r._tTime,!0),r=r.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&qi(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===Lt||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),Tp(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+fp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+fp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var r=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*r,i):this._repeat?$r(this._tTime,r)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-Lt?0:this._rts;if(this._rts===n)return this;var r=this.parent&&this._ts?Fl(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-Lt?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||r>0&&r<a)&&this.totalTime(ua(-Math.abs(this._delay),a,r),i!==!1),Vl(this),vv(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{Jr(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,r=this.progress()===1&&Math.abs(this._zTime)!==Lt,o;if(r)for(this._tTime-=Lt,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+Lt){r=!1;break}o=o._next}this.totalTime(i,r)}return this},e.startTime=function(n){if(arguments.length){this._start=qt(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&qi(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(ii(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Fl(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=pv);var i=Tn;return Tn=n,Hh(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),Tn=i,this},e.globalTime=function(n){for(var i=this,r=arguments.length?n:i.rawTime();i;)r=i._start+r/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):r},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,dp(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,dp(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(wi(this,n),ii(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,ii(i)),this._dur||(this._zTime=-Lt),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-Lt:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-Lt,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,r;return!!(!n||this._ts&&this._initted&&n.isActive()&&(r=n.rawTime(!0))>=i&&r<this.endTime(!0)-Lt)},e.eventCallback=function(n,i,r){var o=this.vars;return arguments.length>1?(i?(o[n]=i,r&&(o[n+"Params"]=r),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,r=i._prom;return new Promise(function(o){var a=en(n)?n:Ep,l=function(){var u=i.then;i.then=null,r&&r(),en(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){jo(this)},s})();ci(la.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-Lt,_prom:0,_ps:!1,_rts:1});In=(function(s){_p(e,s);function e(n,i){var r;return n===void 0&&(n={}),r=s.call(this,n)||this,r.labels={},r.smoothChildTiming=!!n.smoothChildTiming,r.autoRemoveChildren=!!n.autoRemoveChildren,r._sort=ii(n.sortChildren),Yt&&qi(n.parent||Yt,os(r),i),n.reversed&&r.reverse(),n.paused&&r.paused(!0),n.scrollTrigger&&Rp(os(r),n.scrollTrigger),r}var t=e.prototype;return t.to=function(i,r,o){return na(0,arguments,this),this},t.from=function(i,r,o){return na(1,arguments,this),this},t.fromTo=function(i,r,o,a){return na(2,arguments,this),this},t.set=function(i,r,o){return r.duration=0,r.parent=this,ta(r).repeatDelay||(r.repeat=0),r.immediateRender=!!r.immediateRender,new rn(i,r,wi(this,o),1),this},t.call=function(i,r,o){return qi(this,rn.delayedCall(0,i,r),o)},t.staggerTo=function(i,r,o,a,l,c,u){return o.duration=r,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new rn(i,o,wi(this,l)),this},t.staggerFrom=function(i,r,o,a,l,c,u){return o.runBackwards=1,ta(o).immediateRender=ii(o.immediateRender),this.staggerTo(i,r,o,a,l,c,u)},t.staggerFromTo=function(i,r,o,a,l,c,u,d){return a.startAt=o,ta(a).immediateRender=ii(a.immediateRender),this.staggerTo(i,r,a,l,c,u,d)},t.render=function(i,r,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:qt(i),d=this._zTime<0!=i<0&&(this._initted||!c),f,h,p,_,m,g,x,M,y,T,w,v;if(this!==Yt&&u>l&&i>=0&&(u=l),u!==this._tTime||o||d){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),f=u,y=this._start,M=this._ts,g=!M,d&&(c||(a=this._zTime),(i||!r)&&(this._zTime=i)),this._repeat){if(w=this._yoyo,m=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(m*100+i,r,o);if(f=qt(u%m),u===l?(_=this._repeat,f=c):(T=qt(u/m),_=~~T,_&&_===T&&(f=c,_--),f>c&&(f=c)),T=$r(this._tTime,m),!a&&this._tTime&&T!==_&&this._tTime-T*m-this._dur<=0&&(T=_),w&&_&1&&(f=c-f,v=1),_!==T&&!this._lock){var b=w&&T&1,I=b===(w&&_&1);if(_<T&&(b=!b),a=b?0:u%c?c:u,this._lock=1,this.render(a||(v?0:qt(_*m)),r,!c)._lock=0,this._tTime=u,!r&&this.parent&&ai(this,"onRepeat"),this.vars.repeatRefresh&&!v&&(this.invalidate()._lock=1,T=_),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,I&&(this._lock=2,a=b?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!v&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(x=Mv(this,qt(a),qt(f)),x&&(u-=f-(f=x._start))),this._tTime=u,this._time=f,this._act=!!M,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!r&&!T&&(ai(this,"onStart"),this._tTime!==u))return this;if(f>=a&&i>=0)for(h=this._first;h;){if(p=h._next,(h._act||f>=h._start)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,o);if(h.render(h._ts>0?(f-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(f-h._start)*h._ts,r,o),f!==this._time||!this._ts&&!g){x=0,p&&(u+=this._zTime=-Lt);break}}h=p}else{h=this._last;for(var C=i<0?i:f;h;){if(p=h._prev,(h._act||C<=h._end)&&h._ts&&x!==h){if(h.parent!==this)return this.render(i,r,o);if(h.render(h._ts>0?(C-h._start)*h._ts:(h._dirty?h.totalDuration():h._tDur)+(C-h._start)*h._ts,r,o||Tn&&Hh(h)),f!==this._time||!this._ts&&!g){x=0,p&&(u+=this._zTime=C?-Lt:Lt);break}}h=p}}if(x&&!r&&(this.pause(),x.render(f>=a?0:-Lt)._zTime=f>=a?1:-1,this._ts))return this._start=y,Vl(this),this.render(i,r,o);this._onUpdate&&!r&&ai(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(M)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fs(this,1),!r&&!(i<0&&!a)&&(u||a||!l)&&(ai(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,r){var o=this;if(ls(r)||(r=wi(this,r,i)),!(i instanceof la)){if(Ln(i))return i.forEach(function(a){return o.add(a,r)}),this;if(dn(i))return this.addLabel(i,r);if(en(i))i=rn.delayedCall(0,i);else return this}return this!==i?qi(this,i,r):this},t.getChildren=function(i,r,o,a){i===void 0&&(i=!0),r===void 0&&(r=!0),o===void 0&&(o=!0),a===void 0&&(a=-Ei);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof rn?r&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,r,o)))),c=c._next;return l},t.getById=function(i){for(var r=this.getChildren(1,1,1),o=r.length;o--;)if(r[o].vars.id===i)return r[o]},t.remove=function(i){return dn(i)?this.removeLabel(i):en(i)?this.killTweensOf(i):(i.parent===this&&Hl(this,i),i===this._recent&&(this._recent=this._last),hr(this))},t.totalTime=function(i,r){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=qt(ni.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),s.prototype.totalTime.call(this,i,r),this._forcing=0,this):this._tTime},t.addLabel=function(i,r){return this.labels[i]=wi(this,r),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,r,o){var a=rn.delayedCall(0,r||oa,o);return a.data="isPause",this._hasPause=1,qi(this,a,wi(this,i))},t.removePause=function(i){var r=this._first;for(i=wi(this,i);r;)r._start===i&&r.data==="isPause"&&Fs(r),r=r._next},t.killTweensOf=function(i,r,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)Ls!==a[l]&&a[l].kill(i,r);return this},t.getTweensOf=function(i,r){for(var o=[],a=Ai(i),l=this._first,c=ls(r),u;l;)l instanceof rn?mv(l._targets,a)&&(c?(!Ls||l._initted&&l._ts)&&l.globalTime(0)<=r&&l.globalTime(l.totalDuration())>r:!r||l.isActive())&&o.push(l):(u=l.getTweensOf(a,r)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,r){r=r||{};var o=this,a=wi(o,i),l=r,c=l.startAt,u=l.onStart,d=l.onStartParams,f=l.immediateRender,h,p=rn.to(o,ci({ease:r.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||Lt,onStart:function(){if(o.pause(),!h){var m=r.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());p._dur!==m&&Zr(p,m,0,1).render(p._time,!0,!0),h=1}u&&u.apply(p,d||[])}},r));return f?p.render(0):p},t.tweenFromTo=function(i,r,o){return this.tweenTo(r,ci({startAt:{time:wi(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),pp(this,wi(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),pp(this,wi(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+Lt)},t.shiftChildren=function(i,r,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=qt(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(r)for(c in l)l[c]>=o&&(l[c]+=i);return hr(this)},t.invalidate=function(i){var r=this._first;for(this._lock=0;r;)r.invalidate(i),r=r._next;return s.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var r=this._first,o;r;)o=r._next,this.remove(r),r=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),hr(this)},t.totalDuration=function(i){var r=0,o=this,a=o._last,l=Ei,c,u,d;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(d=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,qi(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(r-=u,(!d&&!o._dp||d&&d.smoothChildTiming)&&(o._start+=qt(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>r&&a._ts&&(r=a._end),a=c;Zr(o,o===Yt&&o._time>r?o._time:r,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(Yt._ts&&(Tp(Yt,Fl(i,Yt)),bp=ni.frame),ni.frame>=up){up+=si.autoSleep||120;var r=Yt._first;if((!r||!r._ts)&&si.autoSleep&&ni._listeners.length<2){for(;r&&!r._ts;)r=r._next;r||ni.sleep()}}},e})(la);ci(In.prototype,{_lock:0,_hasPause:0,_forcing:0});zv=function(e,t,n,i,r,o,a){var l=new qn(this._pt,e,t,0,1,$h,null,r),c=0,u=0,d,f,h,p,_,m,g,x;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=Kr(i)),o&&(x=[n,i],o(x,e,t),n=x[0],i=x[1]),f=n.match(_h)||[];d=_h.exec(i);)p=d[0],_=i.substring(c,d.index),h?h=(h+1)%5:_.substr(-5)==="rgba("&&(h=1),p!==f[u++]&&(m=parseFloat(f[u-1])||0,l._pt={_next:l._pt,p:_||u===1?_:",",s:m,c:p.charAt(1)==="="?mr(m,p)-m:parseFloat(p)-m,m:h&&h<4?Math.round:0},c=_h.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(Fh.test(i)||g)&&(l.e=0),this._pt=l,l},Wh=function(e,t,n,i,r,o,a,l,c,u){en(i)&&(i=i(r||0,e,o));var d=e[t],f=n!=="get"?n:en(d)?c?e[t.indexOf("set")||!en(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():d,h=en(d)?c?Wv:Wp:Yh,p;if(dn(i)&&(~i.indexOf("random(")&&(i=Kr(i)),i.charAt(1)==="="&&(p=mr(f,i)+(wn(f)||0),(p||p===0)&&(i=p))),!u||f!==i||Ih)return!isNaN(f*i)&&i!==""?(p=new qn(this._pt,e,t,+f||0,i-(f||0),typeof d=="boolean"?qv:Xp,0,h),c&&(p.fp=c),a&&p.modifier(a,this,e),this._pt=p):(!d&&!(t in e)&&kl(t,i),zv.call(this,e,t,f,i,h,l||si.stringFilter,c))},kv=function(e,t,n,i,r){if(en(e)&&(e=ia(e,r,t,n,i)),!Yi(e)||e.style&&e.nodeType||Ln(e)||xp(e))return dn(e)?ia(e,r,t,n,i):e;var o={},a;for(a in e)o[a]=ia(e[a],r,t,n,i);return o},Xh=function(e,t,n,i,r,o){var a,l,c,u;if(ti[e]&&(a=new ti[e]).init(r,a.rawVars?t[e]:kv(t[e],i,r,o,n),n,i,o)!==!1&&(n._pt=l=new qn(n._pt,r,e,0,1,a.render,a,0,a.priority),n!==qr))for(c=n._ptLookup[n._targets.indexOf(r)],u=a._props.length;u--;)c[a._props[u]]=l;return a},qh=function s(e,t,n){var i=e.vars,r=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,d=i.yoyoEase,f=i.keyframes,h=i.autoRevert,p=e._dur,_=e._startAt,m=e._targets,g=e.parent,x=g&&g.data==="nested"?g.vars.targets:m,M=e._overwrite==="auto"&&!Lh,y=e.timeline,T=i.easeReverse||d,w,v,b,I,C,N,F,G,D,W,Z,B,re;if(y&&(!f||!r)&&(r="none"),e._ease=fr(r,sa.ease),e._rEase=T&&(fr(T)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||f&&!i.stagger){if(G=m[0]?Ns(m[0]).harness:0,B=G&&i[G.prop],w=Nl(i,Oh),_&&(_._zTime<0&&_.progress(1),t<0&&u&&a&&!h?_.render(-1,!0):_.revert(u&&p?Rl:dv),_._lazy=0),o){if(Fs(e._startAt=rn.set(m,ci({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!_&&ii(l),startAt:null,delay:0,onUpdate:c&&function(){return ai(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn||!a&&!h)&&e._startAt.revert(Rl),a&&p&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&p&&!_){if(t&&(a=!1),b=ci({overwrite:!1,data:"isFromStart",lazy:a&&!_&&ii(l),immediateRender:a,stagger:0,parent:g},w),B&&(b[G.prop]=B),Fs(e._startAt=rn.set(m,b)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(Tn?e._startAt.revert(Rl):e._startAt.render(-1,!0)),e._zTime=t,!a)s(e._startAt,Lt,Lt);else if(!t)return}for(e._pt=e._ptCache=0,l=p&&ii(l)||l&&!p,v=0;v<m.length;v++){if(C=m[v],F=C._gsap||zh(m)[v]._gsap,e._ptLookup[v]=W={},Eh[F.id]&&Ds.length&&Dl(),Z=x===m?v:x.indexOf(C),G&&(D=new G).init(C,B||w,e,Z,x)!==!1&&(e._pt=I=new qn(e._pt,C,D.name,0,1,D.render,D,0,D.priority),D._props.forEach(function(Y){W[Y]=I}),D.priority&&(N=1)),!G||B)for(b in w)ti[b]&&(D=Xh(b,w,e,Z,C,x))?D.priority&&(N=1):W[b]=I=Wh.call(e,C,b,"get",w[b],Z,x,0,i.stringFilter);e._op&&e._op[v]&&e.kill(C,e._op[v]),M&&e._pt&&(Ls=e,Yt.killTweensOf(C,W,e.globalTime(t)),re=!e.parent,Ls=0),e._pt&&l&&(Eh[F.id]=1)}N&&Jh(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!re,f&&t<=0&&y.render(Ei,!0,!0)},Hv=function(e,t,n,i,r,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,d,f,h;if(!c)for(c=e._ptCache[t]=[],f=e._ptLookup,h=e._targets.length;h--;){if(u=f[h][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return Ih=1,e.vars[t]="+=0",qh(e,a),Ih=0,l?ra(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(h=c.length;h--;)d=c[h],u=d._pt||d,u.s=(i||i===0)&&!r?i:u.s+(i||0)+o*u.c,u.c=n-u.s,d.e&&(d.e=tn(n)+wn(d.e)),d.b&&(d.b=u.s+wn(d.b))},Vv=function(e,t){var n=e[0]?Ns(e[0]).harness:0,i=n&&n.aliases,r,o,a,l;if(!i)return t;r=Yr({},t);for(o in i)if(o in r)for(l=i[o].split(","),a=l.length;a--;)r[l[a]]=r[o];return r},Gv=function(e,t,n,i){var r=t.ease||i||"power1.inOut",o,a;if(Ln(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:r})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:r})},ia=function(e,t,n,i,r){return en(e)?e.call(t,n,i,r):dn(e)&&~e.indexOf("random(")?Kr(e):e},Ol=Bh+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",Gp={};Xn(Ol+",id,stagger,delay,duration,paused,scrollTrigger",function(s){return Gp[s]=1});Ol=Ol.split(",");rn=(function(s){_p(e,s);function e(n,i,r,o){var a;typeof i=="number"&&(r.duration=i,i=r,r=null),a=s.call(this,o?i:ta(i))||this;var l=a.vars,c=l.duration,u=l.delay,d=l.immediateRender,f=l.stagger,h=l.overwrite,p=l.keyframes,_=l.defaults,m=l.scrollTrigger,g=i.parent||Yt,x=(Ln(n)||xp(n)?ls(n[0]):"length"in i)?[n]:Ai(n),M,y,T,w,v,b,I,C;if(a._targets=x.length?zh(x):ra("GSAP target "+n+" not found. https://gsap.com",!si.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=h,p||f||Cl(c)||Cl(u)){i=a.vars;var N=i.easeReverse||i.yoyoEase;if(M=a.timeline=new In({data:"nested",defaults:_||{},targets:g&&g.data==="nested"?g.vars.targets:x}),M.kill(),M.parent=M._dp=os(a),M._start=0,f||Cl(c)||Cl(u)){if(w=x.length,I=f&&Dp(f),Yi(f))for(v in f)~Ol.indexOf(v)&&(C||(C={}),C[v]=f[v]);for(y=0;y<w;y++)T=Nl(i,Gp),T.stagger=0,N&&(T.easeReverse=N),C&&Yr(T,C),b=x[y],T.duration=+ia(c,os(a),y,b,x),T.delay=(+ia(u,os(a),y,b,x)||0)-a._delay,!f&&w===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),M.to(b,T,I?I(y,b,x):0),M._ease=gt.none;M.duration()?c=u=0:a.timeline=0}else if(p){ta(ci(M.vars.defaults,{ease:"none"})),M._ease=fr(p.ease||i.ease||"none");var F=0,G,D,W;if(Ln(p))p.forEach(function(Z){return M.to(x,Z,">")}),M.duration();else{T={};for(v in p)v==="ease"||v==="easeEach"||Gv(v,p[v],T,p.easeEach);for(v in T)for(G=T[v].sort(function(Z,B){return Z.t-B.t}),F=0,y=0;y<G.length;y++)D=G[y],W={ease:D.e,duration:(D.t-(y?G[y-1].t:0))/100*c},W[v]=D.v,M.to(x,W,F),F+=W.duration;M.duration()<c&&M.to({},{duration:c-M.duration()})}}c||a.duration(c=M.duration())}else a.timeline=0;return h===!0&&!Lh&&(Ls=os(a),Yt.killTweensOf(x),Ls=0),qi(g,os(a),r),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(d||!c&&!p&&a._start===qt(g._time)&&ii(d)&&xv(os(a))&&g.data!=="nested")&&(a._tTime=-Lt,a.render(Math.max(0,-u)||0)),m&&Rp(os(a),m),a}var t=e.prototype;return t.render=function(i,r,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,d=i>l-Lt&&!u?l:i<Lt?0:i,f,h,p,_,m,g,x,M;if(!c)Sv(this,i,r,o);else if(d!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(f=d,M=this.timeline,this._repeat){if(_=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(_*100+i,r,o);if(f=qt(d%_),d===l?(p=this._repeat,f=c):(m=qt(d/_),p=~~m,p&&p===m?(f=c,p--):f>c&&(f=c)),g=this._yoyo&&p&1,g&&(f=c-f),m=$r(this._tTime,_),f===a&&!o&&this._initted&&p===m)return this._tTime=d,this;p!==m&&this.vars.repeatRefresh&&!g&&!this._lock&&f!==_&&this._initted&&(this._lock=o=1,this.render(qt(_*p),!0).invalidate()._lock=0)}if(!this._initted){if(Pp(this,u?i:f,o,r,d))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&p!==m))return this;if(c!==this._dur)return this.render(i,r,o)}if(this._rEase){var y=f<a;if(y!==this._inv){var T=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=x=this._invRatio+this._invScale*this._invEase((f-this._invTime)*this._invRecip)}else this.ratio=x=this._ease(f/c);if(this._from&&(this.ratio=x=1-x),this._tTime=d,this._time=f,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&d&&!r&&!m&&(ai(this,"onStart"),this._tTime!==d))return this;for(h=this._pt;h;)h.r(x,h.d),h=h._next;M&&M.render(i<0?i:M._dur*M._ease(f/this._dur),r,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!r&&(u&&Ah(this,i,r,o),ai(this,"onUpdate")),this._repeat&&p!==m&&this.vars.onRepeat&&!r&&this.parent&&ai(this,"onRepeat"),(d===this._tDur||!d)&&this._tTime===d&&(u&&!this._onUpdate&&Ah(this,i,!0,!0),(i||!c)&&(d===this._tDur&&this._ts>0||!d&&this._ts<0)&&Fs(this,1),!r&&!(u&&!a)&&(d||a||g)&&(ai(this,d===l?"onComplete":"onReverseComplete",!0),this._prom&&!(d<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),s.prototype.invalidate.call(this,i)},t.resetTo=function(i,r,o,a,l){aa||ni.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||qh(this,c),u=this._ease(c/this._dur),Hv(this,i,r,o,a,u,c,l)?this.resetTo(i,r,o,a,1):(Gl(this,0),this.parent||Ap(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,r){if(r===void 0&&(r="all"),!i&&(!r||r==="all"))return this._lazy=this._pt=0,this.parent?jo(this):this.scrollTrigger&&this.scrollTrigger.kill(!!Tn),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,r,Ls&&Ls.vars.overwrite!==!0)._first||jo(this),this.parent&&o!==this.timeline.totalDuration()&&Zr(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?Ai(i):a,c=this._ptLookup,u=this._pt,d,f,h,p,_,m,g;if((!r||r==="all")&&_v(a,l))return r==="all"&&(this._pt=0),jo(this);for(d=this._op=this._op||[],r!=="all"&&(dn(r)&&(_={},Xn(r,function(x){return _[x]=1}),r=_),r=Vv(a,r)),g=a.length;g--;)if(~l.indexOf(a[g])){f=c[g],r==="all"?(d[g]=r,p=f,h={}):(h=d[g]=d[g]||{},p=r);for(_ in p)m=f&&f[_],m&&((!("kill"in m.d)||m.d.kill(_)===!0)&&Hl(this,m,"_pt"),delete f[_]),h!=="all"&&(h[_]=1)}return this._initted&&!this._pt&&u&&jo(this),this},e.to=function(i,r){return new e(i,r,arguments[2])},e.from=function(i,r){return na(1,arguments)},e.delayedCall=function(i,r,o,a){return new e(r,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:r,onReverseComplete:r,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,r,o){return na(2,arguments)},e.set=function(i,r){return r.duration=0,r.repeatDelay||(r.repeat=0),new e(i,r)},e.killTweensOf=function(i,r,o){return Yt.killTweensOf(i,r,o)},e})(la);ci(rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Xn("staggerTo,staggerFrom,staggerFromTo",function(s){rn[s]=function(){var e=new In,t=Ch.call(arguments,0);return t.splice(s==="staggerFromTo"?5:4,0,0),e[s].apply(e,t)}});Yh=function(e,t,n){return e[t]=n},Wp=function(e,t,n){return e[t](n)},Wv=function(e,t,n,i){return e[t](i.fp,n)},Xv=function(e,t,n){return e.setAttribute(t,n)},Wl=function(e,t){return en(e[t])?Wp:zl(e[t])&&e.setAttribute?Xv:Yh},Xp=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},qv=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},$h=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},Zh=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},Yv=function(e,t,n,i){for(var r=this._pt,o;r;)o=r._next,r.p===i&&r.modifier(e,t,n),r=o},$v=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?Hl(this,t,"_pt"):t.dep||(n=1),t=i;return!n},Zv=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Jh=function(e){for(var t=e._pt,n,i,r,o;t;){for(n=t._next,i=r;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:r=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=r},qn=(function(){function s(t,n,i,r,o,a,l,c,u){this.t=n,this.s=r,this.c=o,this.p=i,this.r=a||Xp,this.d=l||this,this.set=c||Yh,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=s.prototype;return e.modifier=function(n,i,r){this.mSet=this.mSet||this.set,this.set=Zv,this.m=n,this.mt=r,this.tween=i},s})();Xn(Bh+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(s){return Oh[s]=1});li.TweenMax=li.TweenLite=rn;li.TimelineLite=li.TimelineMax=In;Yt=new In({sortChildren:!1,defaults:sa,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});si.stringFilter=Vh;dr=[],Il={},Jv=[],gp=0,Kv=0,Mh=function(e){return(Il[e]||Jv).map(function(t){return t()})},ca=function(){var e=Date.now(),t=[];e-gp>2&&(Mh("matchMediaInit"),dr.forEach(function(n){var i=n.queries,r=n.conditions,o,a,l,c;for(a in i)o=Xi.matchMedia(i[a]).matches,o&&(l=1),o!==r[a]&&(r[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),Mh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),gp=e,Mh("matchMedia"))},qp=(function(){function s(t,n){this.selector=n&&Rh(n),this.data=[],this._r=[],this.isReverted=!1,this.id=Kv++,t&&this.add(t)}var e=s.prototype;return e.add=function(n,i,r){en(n)&&(r=i,i=n,n=en);var o=this,a=function(){var c=Wt,u=o.selector,d;return c&&c!==o&&c.data.push(o),r&&(o.selector=Rh(r)),Wt=o,d=i.apply(o,arguments),en(d)&&o._r.push(d),Wt=c,o.selector=u,o.isReverted=!1,d};return o.last=a,n===en?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=Wt;Wt=null,n(this),Wt=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof s?n.push.apply(n,i.getTweens()):i instanceof rn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var r=this;if(n?(function(){for(var a=r.getTweens(),l=r.data.length,c;l--;)c=r.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,d){return d.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=r.data.length;l--;)c=r.data[l],c instanceof In?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof rn)&&c.revert&&c.revert(n);r._r.forEach(function(u){return u(n,r)}),r.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=dr.length;o--;)dr[o].id===this.id&&dr.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(ca):a.removeEventListener("change",ca)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},s})(),Qv=(function(){function s(t){this.contexts=[],this.scope=t,Wt&&Wt.data.push(this)}var e=s.prototype;return e.add=function(n,i,r){Yi(n)||(n={matches:n});var o=new qp(0,r||this.scope),a=o.conditions={},l,c,u;Wt&&!o.selector&&(o.selector=Wt.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Xi.matchMedia(n[c]),l&&(dr.indexOf(o)<0&&dr.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(ca):l.addEventListener("change",ca),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(d){return o.add(null,d)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},s})(),Bl={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return zp(i)})},timeline:function(e){return new In(e)},getTweensOf:function(e,t){return Yt.getTweensOf(e,t)},getProperty:function(e,t,n,i){dn(e)&&(e=Ai(e)[0]);var r=Ns(e||{}).get,o=n?Ep:wp;return n==="native"&&(n=""),e&&(t?o((ti[t]&&ti[t].get||r)(e,t,n,i)):function(a,l,c){return o((ti[a]&&ti[a].get||r)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=Ai(e),e.length>1){var i=e.map(function(u){return Dn.quickSetter(u,t,n)}),r=i.length;return function(u){for(var d=r;d--;)i[d](u)}}e=e[0]||{};var o=ti[t],a=Ns(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var d=new o;qr._pt=0,d.init(e,n?u+n:u,qr,0,[e]),d.render(1,d),qr._pt&&Zh(1,qr)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,r=Dn.to(e,ci((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return r.resetTo(t,l,c,u)};return o.tween=r,o},isTweening:function(e){return Yt.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=fr(e.ease,sa.ease)),hp(sa,e||{})},config:function(e){return hp(si,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,r=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!ti[a]&&!li[a]&&ra(t+" effect requires "+a+" plugin.")}),vh[t]=function(a,l,c){return n(Ai(a),ci(l||{},r),c)},o&&(In.prototype[t]=function(a,l,c){return this.add(vh[t](a,Yi(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){gt[e]=fr(t)},parseEase:function(e,t){return arguments.length?fr(e,t):gt},getById:function(e){return Yt.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new In(e),i,r;for(n.smoothChildTiming=ii(e.smoothChildTiming),Yt.remove(n),n._dp=0,n._time=n._tTime=Yt._time,i=Yt._first;i;)r=i._next,(t||!(!i._dur&&i instanceof rn&&i.vars.onComplete===i._targets[0]))&&qi(n,i,i._start-i._delay),i=r;return qi(Yt,n,0),n},context:function(e,t){return e?new qp(e,t):Wt},matchMedia:function(e){return new Qv(e)},matchMediaRefresh:function(){return dr.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||ca()},addEventListener:function(e,t){var n=Il[e]||(Il[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=Il[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:Rv,wrapYoyo:Pv,distribute:Dp,random:Fp,snap:Np,normalize:Cv,getUnit:wn,clamp:Tv,splitColor:kp,toArray:Ai,selector:Rh,mapRange:Op,pipe:Ev,unitize:Av,interpolate:Iv,shuffle:Lp},install:Sp,effects:vh,ticker:ni,updateRoot:In.updateRoot,plugins:ti,globalTimeline:Yt,core:{PropTween:qn,globals:Mp,Tween:rn,Timeline:In,Animation:la,getCache:Ns,_removeLinkedListItem:Hl,reverting:function(){return Tn},context:function(e){return e&&Wt&&(Wt.data.push(e),e._ctx=Wt),Wt},suppressOverwrites:function(e){return Lh=e}}};Xn("to,from,fromTo,delayedCall,set,killTweensOf",function(s){return Bl[s]=rn[s]});ni.add(In.updateRoot);qr=Bl.to({},{duration:0});jv=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},ex=function(e,t){var n=e._targets,i,r,o;for(i in t)for(r=n.length;r--;)o=e._ptLookup[r][i],o&&(o=o.d)&&(o._pt&&(o=jv(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[r],i))},bh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,r,o){o._onInit=function(a){var l,c;if(dn(r)&&(l={},Xn(r,function(u){return l[u]=1}),r=l),t){l={};for(c in r)l[c]=t(r[c]);r=l}ex(a,r)}}}},Dn=Bl.registerPlugin({name:"attr",init:function(e,t,n,i,r){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,r,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)Tn?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},bh("roundProps",Ph),bh("modifiers"),bh("snap",Np))||Bl;rn.version=In.version=Dn.version="3.15.1";yp=1;Dh()&&Jr();tx=gt.Power0,nx=gt.Power1,ix=gt.Power2,sx=gt.Power3,rx=gt.Power4,ox=gt.Linear,ax=gt.Quad,lx=gt.Cubic,cx=gt.Quart,ux=gt.Quint,hx=gt.Strong,fx=gt.Elastic,dx=gt.Back,px=gt.SteppedEase,mx=gt.Bounce,gx=gt.Sine,_x=gt.Expo,vx=gt.Circ});var Yp,Os,jr,sf,yr,xx,$p,rf,yx,us,xr,eo,Qr,Zp,of,Sx,Mx,$i,jh,bx,Tx,wx,Ex,im,sm,Ax,Cx,Rx,Px,Ix,Lx,$t,ri,Dx,rm,Nx,om,am,ef,ui,Jp,to,tf,Kp,Qp,lm,cm,zs,Bs,jp,Fx,ks,cs,Ux,em,Ox,Bx,Xl,fa,um,hm,tm,af,nf,da,ql,Qh,zx,_r,ha,vr,fm,kx,Hx,nm,Vx,lf,dm=zt(()=>{Kh();yx=function(){return typeof window<"u"},us={},xr=180/Math.PI,eo=Math.PI/180,Qr=Math.atan2,Zp=1e8,of=/([A-Z])/g,Sx=/(left|right|width|margin|padding|x)/i,Mx=/[\s,\(]\S/,$i={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},jh=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},bx=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},Tx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},wx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Ex=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},im=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},sm=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Ax=function(e,t,n){return e.style[t]=n},Cx=function(e,t,n){return e.style.setProperty(t,n)},Rx=function(e,t,n){return e._gsap[t]=n},Px=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Ix=function(e,t,n,i,r){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(r,o)},Lx=function(e,t,n,i,r){var o=e._gsap;o[t]=n,o.renderTransform(r,o)},$t="transform",ri=$t+"Origin",Dx=function s(e,t){var n=this,i=this.target,r=i.style,o=i._gsap;if(e in us&&r){if(this.tfm=this.tfm||{},e!=="transform")e=$i[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=cs(i,a)}):this.tfm[e]=o.x?o[e]:cs(i,e),e===ri&&(this.tfm.zOrigin=o.zOrigin);else return $i.transform.split(",").forEach(function(a){return s.call(n,a,t)});if(this.props.indexOf($t)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(ri,t,"")),e=$t}(r||t)&&this.props.push(e,t,r[e])},rm=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Nx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,r,o;for(r=0;r<e.length;r+=3)e[r+1]?e[r+1]===2?t[e[r]](e[r+2]):t[e[r]]=e[r+2]:e[r+2]?n[e[r]]=e[r+2]:n.removeProperty(e[r].substr(0,2)==="--"?e[r]:e[r].replace(of,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),r=rf(),(!r||!r.isStart)&&!n[$t]&&(rm(n),i.zOrigin&&n[ri]&&(n[ri]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},om=function(e,t){var n={target:e,props:[],revert:Nx,save:Dx};return e._gsap||Dn.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},ef=function(e,t){var n=Os.createElementNS?Os.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Os.createElement(e);return n&&n.style?n:Os.createElement(e)},ui=function s(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(of,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&s(e,to(t)||t,1)||""},Jp="O,Moz,ms,Ms,Webkit".split(","),to=function(e,t,n){var i=t||yr,r=i.style,o=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Jp[o]+e in r););return o<0?null:(o===3?"ms":o>=0?Jp[o]:"")+e},tf=function(){yx()&&window.document&&(Yp=window,Os=Yp.document,jr=Os.documentElement,yr=ef("div")||{style:{}},xx=ef("div"),$t=to($t),ri=$t+"Origin",yr.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",am=!!to("perspective"),rf=Dn.core.reverting,sf=1)},Kp=function(e){var t=e.ownerSVGElement,n=ef("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),r;i.style.display="block",n.appendChild(i),jr.appendChild(n);try{r=i.getBBox()}catch{}return n.removeChild(i),jr.removeChild(n),r},Qp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},lm=function(e){var t,n;try{t=e.getBBox()}catch{t=Kp(e),n=1}return t&&(t.width||t.height)||n||(t=Kp(e)),t&&!t.width&&!t.x&&!t.y?{x:+Qp(e,["x","cx","x1"])||0,y:+Qp(e,["y","cy","y1"])||0,width:0,height:0}:t},cm=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&lm(e))},zs=function(e,t){if(t){var n=e.style,i;t in us&&t!==ri&&(t=$t),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(of,"-$1").toLowerCase())):n.removeAttribute(t)}},Bs=function(e,t,n,i,r,o){var a=new qn(e._pt,t,n,0,1,o?sm:im);return e._pt=a,a.b=i,a.e=r,e._props.push(n),a},jp={deg:1,rad:1,turn:1},Fx={grid:1,flex:1},ks=function s(e,t,n,i){var r=parseFloat(n)||0,o=(n+"").trim().substr((r+"").length)||"px",a=yr.style,l=Sx.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),d=100,f=i==="px",h=i==="%",p,_,m,g;if(i===o||!r||jp[i]||jp[o])return r;if(o!=="px"&&!f&&(r=s(e,t,n,"px")),g=e.getCTM&&cm(e),(h||o==="%")&&(us[t]||~t.indexOf("adius")))return p=g?e.getBBox()[l?"width":"height"]:e[u],tn(h?r/p*d:r/100*p);if(a[l?"width":"height"]=d+(f?o:i),_=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(_=(e.ownerSVGElement||{}).parentNode),(!_||_===Os||!_.appendChild)&&(_=Os.body),m=_._gsap,m&&h&&m.width&&l&&m.time===ni.time&&!m.uncache)return tn(r/m.width*d);if(h&&(t==="height"||t==="width")){var x=e.style[t];e.style[t]=d+i,p=e[u],x?e.style[t]=x:zs(e,t)}else(h||o==="%")&&!Fx[ui(_,"display")]&&(a.position=ui(e,"position")),_===e&&(a.position="static"),_.appendChild(yr),p=yr[u],_.removeChild(yr),a.position="absolute";return l&&h&&(m=Ns(_),m.time=ni.time,m.width=_[u]),tn(f?p*r/d:p&&r?d/p*r:0)},cs=function(e,t,n,i){var r;return sf||tf(),t in $i&&t!=="transform"&&(t=$i[t],~t.indexOf(",")&&(t=t.split(",")[0])),us[t]&&t!=="transform"?(r=da(e,i),r=t!=="transformOrigin"?r[t]:r.svg?r.origin:ql(ui(e,ri))+" "+r.zOrigin+"px"):(r=e.style[t],(!r||r==="auto"||i||~(r+"").indexOf("calc("))&&(r=Xl[t]&&Xl[t](e,t,n)||ui(e,t)||kh(e,t)||(t==="opacity"?1:0))),n&&!~(r+"").trim().indexOf(" ")?ks(e,t,r,n)+n:r},Ux=function(e,t,n,i){if(!n||n==="none"){var r=to(t,e,1),o=r&&ui(e,r,1);o&&o!==n?(t=r,n=o):t==="borderColor"&&(n=ui(e,"borderTopColor"))}var a=new qn(this._pt,e.style,t,0,1,$h),l=0,c=0,u,d,f,h,p,_,m,g,x,M,y,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=ui(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(_=e.style[t],e.style[t]=i,i=ui(e,t)||i,_?e.style[t]=_:zs(e,t)),u=[n,i],Vh(u),n=u[0],i=u[1],f=n.match(pr)||[],T=i.match(pr)||[],T.length){for(;d=pr.exec(i);)m=d[0],x=i.substring(l,d.index),p?p=(p+1)%5:(x.substr(-5)==="rgba("||x.substr(-5)==="hsla(")&&(p=1),m!==(_=f[c++]||"")&&(h=parseFloat(_)||0,y=_.substr((h+"").length),m.charAt(1)==="="&&(m=mr(h,m)+y),g=parseFloat(m),M=m.substr((g+"").length),l=pr.lastIndex-M.length,M||(M=M||si.units[t]||y,l===i.length&&(i+=M,a.e+=M)),y!==M&&(h=ks(e,t,_,M)||0),a._pt={_next:a._pt,p:x||c===1?x:",",s:h,c:g-h,m:p&&p<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?sm:im;return Fh.test(i)&&(a.e=0),this._pt=a,a},em={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Ox=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=em[n]||n,t[1]=em[i]||i,t.join(" ")},Bx=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,r=t.u,o=n._gsap,a,l,c;if(r==="all"||r===!0)i.cssText="",l=1;else for(r=r.split(","),c=r.length;--c>-1;)a=r[c],us[a]&&(l=1,a=a==="transformOrigin"?ri:$t),zs(n,a);l&&(zs(n,$t),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",da(n,1),o.uncache=1,rm(i)))}},Xl={clearProps:function(e,t,n,i,r){if(r.data!=="isFromStart"){var o=e._pt=new qn(e._pt,t,n,0,0,Bx);return o.u=i,o.pr=-10,o.tween=r,e._props.push(n),1}}},fa=[1,0,0,1,0,0],um={},hm=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},tm=function(e){var t=ui(e,$t);return hm(t)?fa:t.substr(7).match(Nh).map(tn)},af=function(e,t){var n=e._gsap||Ns(e),i=e.style,r=tm(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,r=[l.a,l.b,l.c,l.d,l.e,l.f],r.join(",")==="1,0,0,1,0,0"?fa:r):(r===fa&&!e.offsetParent&&e!==jr&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,jr.appendChild(e)),r=tm(e),l?i.display=l:zs(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):jr.removeChild(e))),t&&r.length>6?[r[0],r[1],r[4],r[5],r[12],r[13]]:r)},nf=function(e,t,n,i,r,o){var a=e._gsap,l=r||af(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,d=a.xOffset||0,f=a.yOffset||0,h=l[0],p=l[1],_=l[2],m=l[3],g=l[4],x=l[5],M=t.split(" "),y=parseFloat(M[0])||0,T=parseFloat(M[1])||0,w,v,b,I;n?l!==fa&&(v=h*m-p*_)&&(b=y*(m/v)+T*(-_/v)+(_*x-m*g)/v,I=y*(-p/v)+T*(h/v)-(h*x-p*g)/v,y=b,T=I):(w=lm(e),y=w.x+(~M[0].indexOf("%")?y/100*w.width:y),T=w.y+(~(M[1]||M[0]).indexOf("%")?T/100*w.height:T)),i||i!==!1&&a.smooth?(g=y-c,x=T-u,a.xOffset=d+(g*h+x*_)-g,a.yOffset=f+(g*p+x*m)-x):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=T,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[ri]="0px 0px",o&&(Bs(o,a,"xOrigin",c,y),Bs(o,a,"yOrigin",u,T),Bs(o,a,"xOffset",d,a.xOffset),Bs(o,a,"yOffset",f,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},da=function(e,t){var n=e._gsap||new Gh(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,r=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=ui(e,ri)||"0",u,d,f,h,p,_,m,g,x,M,y,T,w,v,b,I,C,N,F,G,D,W,Z,B,re,Y,R,j,me,Le,ee,be;return u=d=f=_=m=g=x=M=y=0,h=p=1,n.svg=!!(e.getCTM&&cm(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[$t]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[$t]!=="none"?l[$t]:"")),i.scale=i.rotate=i.translate="none"),v=af(e,n.svg),n.svg&&(n.uncache?(re=e.getBBox(),c=n.xOrigin-re.x+"px "+(n.yOrigin-re.y)+"px",B=""):B=!t&&e.getAttribute("data-svg-origin"),nf(e,B||c,!!B||n.originIsAbsolute,n.smooth!==!1,v)),T=n.xOrigin||0,w=n.yOrigin||0,v!==fa&&(N=v[0],F=v[1],G=v[2],D=v[3],u=W=v[4],d=Z=v[5],v.length===6?(h=Math.sqrt(N*N+F*F),p=Math.sqrt(D*D+G*G),_=N||F?Qr(F,N)*xr:0,x=G||D?Qr(G,D)*xr+_:0,x&&(p*=Math.abs(Math.cos(x*eo))),n.svg&&(u-=T-(T*N+w*G),d-=w-(T*F+w*D))):(be=v[6],Le=v[7],R=v[8],j=v[9],me=v[10],ee=v[11],u=v[12],d=v[13],f=v[14],b=Qr(be,me),m=b*xr,b&&(I=Math.cos(-b),C=Math.sin(-b),B=W*I+R*C,re=Z*I+j*C,Y=be*I+me*C,R=W*-C+R*I,j=Z*-C+j*I,me=be*-C+me*I,ee=Le*-C+ee*I,W=B,Z=re,be=Y),b=Qr(-G,me),g=b*xr,b&&(I=Math.cos(-b),C=Math.sin(-b),B=N*I-R*C,re=F*I-j*C,Y=G*I-me*C,ee=D*C+ee*I,N=B,F=re,G=Y),b=Qr(F,N),_=b*xr,b&&(I=Math.cos(b),C=Math.sin(b),B=N*I+F*C,re=W*I+Z*C,F=F*I-N*C,Z=Z*I-W*C,N=B,W=re),m&&Math.abs(m)+Math.abs(_)>359.9&&(m=_=0,g=180-g),h=tn(Math.sqrt(N*N+F*F+G*G)),p=tn(Math.sqrt(Z*Z+be*be)),b=Qr(W,Z),x=Math.abs(b)>2e-4?b*xr:0,y=ee?1/(ee<0?-ee:ee):0),n.svg&&(B=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!hm(ui(e,$t)),B&&e.setAttribute("transform",B))),Math.abs(x)>90&&Math.abs(x)<270&&(r?(h*=-1,x+=_<=0?180:-180,_+=_<=0?180:-180):(p*=-1,x+=x<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=d-((n.yPercent=d&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-d)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=f+o,n.scaleX=tn(h),n.scaleY=tn(p),n.rotation=tn(_)+a,n.rotationX=tn(m)+a,n.rotationY=tn(g)+a,n.skewX=x+a,n.skewY=M+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[ri]=ql(c)),n.xOffset=n.yOffset=0,n.force3D=si.force3D,n.renderTransform=n.svg?kx:am?fm:zx,n.uncache=0,n},ql=function(e){return(e=e.split(" "))[0]+" "+e[1]},Qh=function(e,t,n){var i=wn(t);return tn(parseFloat(t)+parseFloat(ks(e,"x",n+"px",i)))+i},zx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,fm(e,t)},_r="0deg",ha="0px",vr=") ",fm=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,d=n.rotationX,f=n.skewX,h=n.skewY,p=n.scaleX,_=n.scaleY,m=n.transformPerspective,g=n.force3D,x=n.target,M=n.zOrigin,y="",T=g==="auto"&&e&&e!==1||g===!0;if(M&&(d!==_r||u!==_r)){var w=parseFloat(u)*eo,v=Math.sin(w),b=Math.cos(w),I;w=parseFloat(d)*eo,I=Math.cos(w),o=Qh(x,o,v*I*-M),a=Qh(x,a,-Math.sin(w)*-M),l=Qh(x,l,b*I*-M+M)}m!==ha&&(y+="perspective("+m+vr),(i||r)&&(y+="translate("+i+"%, "+r+"%) "),(T||o!==ha||a!==ha||l!==ha)&&(y+=l!==ha||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+vr),c!==_r&&(y+="rotate("+c+vr),u!==_r&&(y+="rotateY("+u+vr),d!==_r&&(y+="rotateX("+d+vr),(f!==_r||h!==_r)&&(y+="skew("+f+", "+h+vr),(p!==1||_!==1)&&(y+="scale("+p+", "+_+vr),x.style[$t]=y||"translate(0, 0)"},kx=function(e,t){var n=t||this,i=n.xPercent,r=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,d=n.scaleX,f=n.scaleY,h=n.target,p=n.xOrigin,_=n.yOrigin,m=n.xOffset,g=n.yOffset,x=n.forceCSS,M=parseFloat(o),y=parseFloat(a),T,w,v,b,I;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=eo,c*=eo,T=Math.cos(l)*d,w=Math.sin(l)*d,v=Math.sin(l-c)*-f,b=Math.cos(l-c)*f,c&&(u*=eo,I=Math.tan(c-u),I=Math.sqrt(1+I*I),v*=I,b*=I,u&&(I=Math.tan(u),I=Math.sqrt(1+I*I),T*=I,w*=I)),T=tn(T),w=tn(w),v=tn(v),b=tn(b)):(T=d,b=f,w=v=0),(M&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(M=ks(h,"x",o,"px"),y=ks(h,"y",a,"px")),(p||_||m||g)&&(M=tn(M+p-(p*T+_*v)+m),y=tn(y+_-(p*w+_*b)+g)),(i||r)&&(I=h.getBBox(),M=tn(M+i/100*I.width),y=tn(y+r/100*I.height)),I="matrix("+T+","+w+","+v+","+b+","+M+","+y+")",h.setAttribute("transform",I),x&&(h.style[$t]=I)},Hx=function(e,t,n,i,r){var o=360,a=dn(r),l=parseFloat(r)*(a&&~r.indexOf("rad")?xr:1),c=l-i,u=i+c+"deg",d,f;return a&&(d=r.split("_")[1],d==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),d==="cw"&&c<0?c=(c+o*Zp)%o-~~(c/o)*o:d==="ccw"&&c>0&&(c=(c-o*Zp)%o-~~(c/o)*o)),e._pt=f=new qn(e._pt,t,n,i,c,bx),f.e=u,f.u="deg",e._props.push(n),f},nm=function(e,t){for(var n in t)e[n]=t[n];return e},Vx=function(e,t,n){var i=nm({},n._gsap),r="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,d,f,h,p;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[$t]=t,a=da(n,1),zs(n,$t),n.setAttribute("transform",c)):(c=getComputedStyle(n)[$t],o[$t]=t,a=da(n,1),o[$t]=c);for(l in us)c=i[l],u=a[l],c!==u&&r.indexOf(l)<0&&(h=wn(c),p=wn(u),d=h!==p?ks(n,l,c,p):parseFloat(c),f=parseFloat(u),e._pt=new qn(e._pt,a,l,d,f-d,jh),e._pt.u=p||0,e._props.push(l));nm(a,i)};Xn("padding,margin,Width,Radius",function(s,e){var t="Top",n="Right",i="Bottom",r="Left",o=(e<3?[t,n,i,r]:[t+r,t+n,i+n,i+r]).map(function(a){return e<2?s+a:"border"+a+s});Xl[e>1?"border"+s:s]=function(a,l,c,u,d){var f,h;if(arguments.length<4)return f=o.map(function(p){return cs(a,p,c)}),h=f.join(" "),h.split(f[0]).length===5?f[0]:h;f=(u+"").split(" "),h={},o.forEach(function(p,_){return h[p]=f[_]=f[_]||f[(_-1)/2|0]}),a.init(l,h,d)}});lf={name:"css",register:tf,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,r){var o=this._props,a=e.style,l=n.vars.startAt,c,u,d,f,h,p,_,m,g,x,M,y,T,w,v,b,I;sf||tf(),this.styles=this.styles||om(e),b=this.styles.props,this.tween=n;for(_ in t)if(_!=="autoRound"&&(u=t[_],!(ti[_]&&Xh(_,t,n,i,e,r)))){if(h=typeof u,p=Xl[_],h==="function"&&(u=u.call(n,i,e,r),h=typeof u),h==="string"&&~u.indexOf("random(")&&(u=Kr(u)),p)p(this,e,_,u,n)&&(v=1);else if(_.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(_)+"").trim(),u+="",as.lastIndex=0,as.test(c)||(m=wn(c),g=wn(u),g?m!==g&&(c=ks(e,_,c,g)+g):m&&(u+=m)),this.add(a,"setProperty",c,u,i,r,0,0,_),o.push(_),b.push(_,0,a[_]);else if(h!=="undefined"){if(l&&_ in l?(c=typeof l[_]=="function"?l[_].call(n,i,e,r):l[_],dn(c)&&~c.indexOf("random(")&&(c=Kr(c)),wn(c+"")||c==="auto"||(c+=si.units[_]||wn(cs(e,_))||""),(c+"").charAt(1)==="="&&(c=cs(e,_))):c=cs(e,_),f=parseFloat(c),x=h==="string"&&u.charAt(1)==="="&&u.substr(0,2),x&&(u=u.substr(2)),d=parseFloat(u),_ in $i&&(_==="autoAlpha"&&(f===1&&cs(e,"visibility")==="hidden"&&d&&(f=0),b.push("visibility",0,a.visibility),Bs(this,a,"visibility",f?"inherit":"hidden",d?"inherit":"hidden",!d)),_!=="scale"&&_!=="transform"&&(_=$i[_],~_.indexOf(",")&&(_=_.split(",")[0]))),M=_ in us,M){if(this.styles.save(_),I=u,h==="string"&&u.substring(0,6)==="var(--"){if(u=ui(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var C=e.style.perspective;e.style.perspective=u,u=ui(e,"perspective"),C?e.style.perspective=C:zs(e,"perspective")}d=parseFloat(u)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||da(e,t.parseTransform),w=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new qn(this._pt,a,$t,0,1,T.renderTransform,T,0,-1),y.dep=1),_==="scale")this._pt=new qn(this._pt,T,"scaleY",T.scaleY,(x?mr(T.scaleY,x+d):d)-T.scaleY||0,jh),this._pt.u=0,o.push("scaleY",_),_+="X";else if(_==="transformOrigin"){b.push(ri,0,a[ri]),u=Ox(u),T.svg?nf(e,u,0,w,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==T.zOrigin&&Bs(this,T,"zOrigin",T.zOrigin,g),Bs(this,a,_,ql(c),ql(u)));continue}else if(_==="svgOrigin"){nf(e,u,1,w,0,this);continue}else if(_ in um){Hx(this,T,_,f,x?mr(f,x+u):u);continue}else if(_==="smoothOrigin"){Bs(this,T,"smooth",T.smooth,u);continue}else if(_==="force3D"){T[_]=u;continue}else if(_==="transform"){Vx(this,u,e);continue}}else _ in a||(_=to(_)||_);if(M||(d||d===0)&&(f||f===0)&&!Mx.test(u)&&_ in a)m=(c+"").substr((f+"").length),d||(d=0),g=wn(u)||(_ in si.units?si.units[_]:m),m!==g&&(f=ks(e,_,c,g)),this._pt=new qn(this._pt,M?T:a,_,f,(x?mr(f,x+d):d)-f,!M&&(g==="px"||_==="zIndex")&&t.autoRound!==!1?Ex:jh),this._pt.u=g||0,M&&I!==u?(this._pt.b=c,this._pt.e=I,this._pt.r=wx):m!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=Tx);else if(_ in a)Ux.call(this,e,_,c,x?x+u:u);else if(_ in e)this.add(e,_,c||e[_],x?x+u:u,i,r);else if(_!=="parseTransform"){kl(_,u);continue}M||(_ in a?b.push(_,0,a[_]):typeof e[_]=="function"?b.push(_,2,e[_]()):b.push(_,1,c||e[_])),o.push(_)}}v&&Jh(this)},render:function(e,t){if(t.tween._time||!rf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:cs,aliases:$i,getSetter:function(e,t,n){var i=$i[t];return i&&i.indexOf(",")<0&&(t=i),t in us&&t!==ri&&(e._gsap.x||cs(e,"x"))?n&&$p===n?t==="scale"?Px:Rx:($p=n||{})&&(t==="scale"?Ix:Lx):e.style&&!zl(e.style[t])?Ax:~t.indexOf("-")?Cx:Wl(e,t)},core:{_removeProperty:zs,_getMatrix:af}};Dn.utils.checkPrefix=to;Dn.core.getStyleSaver=om;(function(s,e,t,n){var i=Xn(s+","+e+","+t,function(r){us[r]=1});Xn(e,function(r){si.units[r]="deg",um[r]=1}),$i[i[13]]=s+","+e,Xn(n,function(r){var o=r.split(":");$i[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Xn("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(s){si.units[s]="px"});Dn.registerPlugin(lf)});var _t,dE,pm=zt(()=>{Kh();dm();_t=Dn.registerPlugin(lf)||Dn,dE=_t.core.Tween});function mm(s,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(s,n.key,n)}}function Gx(s,e,t){return e&&mm(s.prototype,e),t&&mm(s,t),s}var En,Zl,Wx,oi,Hs,Vs,io,_m,Sr,so,vm,hs,Ui,xm,ym,Sm,no,rt,Oi,ma,cf,Xx,ds,ga,$n,Yn,Yl,$l,uf,Jl,Nn,ln,Zn,qx,fs,Kl,pa,gm,Mm,bm,nn,Tm=zt(()=>{ym=function(){return En||typeof window<"u"&&(En=window.gsap)&&En.registerPlugin&&En},Sm=1,no=[],rt=[],Oi=[],ma=Date.now,cf=function(e,t){return t},Xx=function(){var e=so.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,rt),i.push.apply(i,Oi),rt=n,Oi=i,cf=function(o,a){return t[o](a)}},ds=function(e,t){return~Oi.indexOf(e)&&Oi[Oi.indexOf(e)+1][t]},ga=function(e){return!!~vm.indexOf(e)},$n=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:i!==!1,capture:!!r})},Yn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},Yl="scrollLeft",$l="scrollTop",uf=function(){return hs&&hs.isPressed||rt.cache++},Jl=function(e,t){var n=function i(r){if(r||r===0){Sm&&oi.history.scrollRestoration!=="manual"&&(oi.history.scrollRestoration="manual");var o=hs&&hs.isPressed;r=i.v=Math.round(r)||(hs&&hs.iOS?1:0),e(r),i.cacheID=rt.cache,o&&cf("ss",r)}else(t||rt.cache!==i.cacheID||cf("ref"))&&(i.cacheID=rt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Nn={s:Yl,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Jl(function(s){return arguments.length?oi.scrollTo(s,ln.sc()):oi.pageXOffset||Hs[Yl]||Vs[Yl]||io[Yl]||0})},ln={s:$l,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Nn,sc:Jl(function(s){return arguments.length?oi.scrollTo(Nn.sc(),s):oi.pageYOffset||Hs[$l]||Vs[$l]||io[$l]||0})},Zn=function(e,t){return(t&&t._ctx&&t._ctx.selector||En.utils.toArray)(e)[0]||(typeof e=="string"&&En.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},qx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},fs=function(e,t){var n=t.s,i=t.sc;ga(e)&&(e=Hs.scrollingElement||Vs);var r=rt.indexOf(e),o=i===ln.sc?1:2;!~r&&(r=rt.push(e)-1),rt[r+o]||$n(e,"scroll",uf);var a=rt[r+o],l=a||(rt[r+o]=Jl(ds(e,n),!0)||(ga(e)?i:Jl(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=En.getProperty(e,"scrollBehavior")==="smooth"),l},Kl=function(e,t,n){var i=e,r=e,o=ma(),a=o,l=t||50,c=Math.max(500,l*3),u=function(p,_){var m=ma();_||m-o>l?(r=i,i=p,a=o,o=m):n?i+=p:i=r+(p-r)/(m-a)*(o-a)},d=function(){r=i=n?0:i,a=o=0},f=function(p){var _=a,m=r,g=ma();return(p||p===0)&&p!==i&&u(p),o===a||g-a>c?0:(i+(n?m:-m))/((n?g:o)-_)*1e3};return{update:u,reset:d,getVelocity:f}},pa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},gm=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Mm=function(){so=En.core.globals().ScrollTrigger,so&&so.core&&Xx()},bm=function(e){return En=e||ym(),!Zl&&En&&typeof document<"u"&&document.body&&(oi=window,Hs=document,Vs=Hs.documentElement,io=Hs.body,vm=[oi,Hs,Vs,io],Wx=En.utils.clamp,xm=En.core.context||function(){},Sr="onpointerenter"in io?"pointer":"mouse",_m=nn.isTouch=oi.matchMedia&&oi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in oi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Ui=nn.eventTypes=("ontouchstart"in Vs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Vs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Sm=0},500),Zl=1),so||Mm(),Zl};Nn.op=ln;rt.cache=0;nn=(function(){function s(t){this.init(t)}var e=s.prototype;return e.init=function(n){Zl||bm(En)||console.warn("Please gsap.registerPlugin(Observer)"),so||Mm();var i=n.tolerance,r=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,d=n.onStop,f=n.onStopDelay,h=n.ignore,p=n.wheelSpeed,_=n.event,m=n.onDragStart,g=n.onDragEnd,x=n.onDrag,M=n.onPress,y=n.onRelease,T=n.onRight,w=n.onLeft,v=n.onUp,b=n.onDown,I=n.onChangeX,C=n.onChangeY,N=n.onChange,F=n.onToggleX,G=n.onToggleY,D=n.onHover,W=n.onHoverEnd,Z=n.onMove,B=n.ignoreCheck,re=n.isNormalizer,Y=n.onGestureStart,R=n.onGestureEnd,j=n.onWheel,me=n.onEnable,Le=n.onDisable,ee=n.onClick,be=n.scrollSpeed,Ee=n.capture,ne=n.allowClicks,ce=n.lockAxis,ye=n.onLockAxis;this.target=a=Zn(a)||Vs,this.vars=n,h&&(h=En.utils.toArray(h)),i=i||1e-9,r=r||0,p=p||1,be=be||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(oi.getComputedStyle(io).lineHeight)||22);var Oe,Ae,ke,Me,Te,Fe,Ze,J=this,Be=0,ut=0,mt=n.passive||!u&&n.passive!==!1,je=fs(a,Nn),Tt=fs(a,ln),vt=je(),k=Tt(),ct=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Ui[0]==="pointerdown",tt=ga(a),K=a.ownerDocument||Hs,oe=[0,0,0],fe=[0,0,0],ge=0,Re=function(){return ge=ma()},A=function(Se,le){return(J.event=Se)&&h&&qx(Se.target,h)||le&&ct&&Se.pointerType!=="touch"||B&&B(Se,le)},S=function(){J._vx.reset(),J._vy.reset(),Ae.pause(),d&&d(J)},V=function(){var Se=J.deltaX=gm(oe),le=J.deltaY=gm(fe),ae=Math.abs(Se)>=i,we=Math.abs(le)>=i;N&&(ae||we)&&N(J,Se,le,oe,fe),ae&&(T&&J.deltaX>0&&T(J),w&&J.deltaX<0&&w(J),I&&I(J),F&&J.deltaX<0!=Be<0&&F(J),Be=J.deltaX,oe[0]=oe[1]=oe[2]=0),we&&(b&&J.deltaY>0&&b(J),v&&J.deltaY<0&&v(J),C&&C(J),G&&J.deltaY<0!=ut<0&&G(J),ut=J.deltaY,fe[0]=fe[1]=fe[2]=0),(Me||ke)&&(Z&&Z(J),ke&&(m&&ke===1&&m(J),x&&x(J),ke=0),Me=!1),Fe&&!(Fe=!1)&&ye&&ye(J),Te&&(j(J),Te=!1),Oe=0},pe=function(Se,le,ae){oe[ae]+=Se,fe[ae]+=le,J._vx.update(Se),J._vy.update(le),c?Oe||(Oe=requestAnimationFrame(V)):V()},ie=function(Se,le){ce&&!Ze&&(J.axis=Ze=Math.abs(Se)>Math.abs(le)?"x":"y",Fe=!0),Ze!=="y"&&(oe[2]+=Se,J._vx.update(Se,!0)),Ze!=="x"&&(fe[2]+=le,J._vy.update(le,!0)),c?Oe||(Oe=requestAnimationFrame(V)):V()},ve=function(Se){if(!A(Se,1)){Se=pa(Se,u);var le=Se.clientX,ae=Se.clientY,we=le-J.x,ue=ae-J.y,Ce=J.isDragging;J.x=le,J.y=ae,(Ce||(we||ue)&&(Math.abs(J.startX-le)>=r||Math.abs(J.startY-ae)>=r))&&(ke||(ke=Ce?2:1),Ce||(J.isDragging=!0),ie(we,ue))}},O=J.onPress=function(de){A(de,1)||de&&de.button||(J.axis=Ze=null,Ae.pause(),J.isPressed=!0,de=pa(de),Be=ut=0,J.startX=J.x=de.clientX,J.startY=J.y=de.clientY,J._vx.reset(),J._vy.reset(),$n(re?a:K,Ui[1],ve,mt,!0),J.deltaX=J.deltaY=0,M&&M(J))},P=J.onRelease=function(de){if(!A(de,1)){Yn(re?a:K,Ui[1],ve,!0);var Se=!isNaN(J.y-J.startY),le=J.isDragging,ae=le&&(Math.abs(J.x-J.startX)>3||Math.abs(J.y-J.startY)>3),we=pa(de);!ae&&Se&&(J._vx.reset(),J._vy.reset(),u&&ne&&En.delayedCall(.08,function(){if(ma()-ge>300&&!de.defaultPrevented){if(de.target.click)de.target.click();else if(K.createEvent){var ue=K.createEvent("MouseEvents");ue.initMouseEvent("click",!0,!0,oi,1,we.screenX,we.screenY,we.clientX,we.clientY,!1,!1,!1,!1,0,null),de.target.dispatchEvent(ue)}}})),J.isDragging=J.isGesturing=J.isPressed=!1,d&&le&&!re&&Ae.restart(!0),ke&&V(),g&&le&&g(J),y&&y(J,ae)}},U=function(Se){return Se.touches&&Se.touches.length>1&&(J.isGesturing=!0)&&Y(Se,J.isDragging)},H=function(){return(J.isGesturing=!1)||R(J)},L=function(Se){if(!A(Se)){var le=je(),ae=Tt();pe((le-vt)*be,(ae-k)*be,1),vt=le,k=ae,d&&Ae.restart(!0)}},Q=function(Se){if(!A(Se)){Se=pa(Se,u),j&&(Te=!0);var le=(Se.deltaMode===1?l:Se.deltaMode===2?oi.innerHeight:1)*p;pe(Se.deltaX*le,Se.deltaY*le,0),d&&!re&&Ae.restart(!0)}},q=function(Se){if(!A(Se)){var le=Se.clientX,ae=Se.clientY,we=le-J.x,ue=ae-J.y;J.x=le,J.y=ae,Me=!0,d&&Ae.restart(!0),(we||ue)&&ie(we,ue)}},xe=function(Se){J.event=Se,D(J)},he=function(Se){J.event=Se,W(J)},_e=function(Se){return A(Se)||pa(Se,u)&&ee(J)};Ae=J._dc=En.delayedCall(f||.25,S).pause(),J.deltaX=J.deltaY=0,J._vx=Kl(0,50,!0),J._vy=Kl(0,50,!0),J.scrollX=je,J.scrollY=Tt,J.isDragging=J.isGesturing=J.isPressed=!1,xm(this),J.enable=function(de){return J.isEnabled||($n(tt?K:a,"scroll",uf),o.indexOf("scroll")>=0&&$n(tt?K:a,"scroll",L,mt,Ee),o.indexOf("wheel")>=0&&$n(a,"wheel",Q,mt,Ee),(o.indexOf("touch")>=0&&_m||o.indexOf("pointer")>=0)&&($n(a,Ui[0],O,mt,Ee),$n(K,Ui[2],P),$n(K,Ui[3],P),ne&&$n(a,"click",Re,!0,!0),ee&&$n(a,"click",_e),Y&&$n(K,"gesturestart",U),R&&$n(K,"gestureend",H),D&&$n(a,Sr+"enter",xe),W&&$n(a,Sr+"leave",he),Z&&$n(a,Sr+"move",q)),J.isEnabled=!0,J.isDragging=J.isGesturing=J.isPressed=Me=ke=!1,J._vx.reset(),J._vy.reset(),vt=je(),k=Tt(),de&&de.type&&O(de),me&&me(J)),J},J.disable=function(){J.isEnabled&&(no.filter(function(de){return de!==J&&ga(de.target)}).length||Yn(tt?K:a,"scroll",uf),J.isPressed&&(J._vx.reset(),J._vy.reset(),Yn(re?a:K,Ui[1],ve,!0)),Yn(tt?K:a,"scroll",L,Ee),Yn(a,"wheel",Q,Ee),Yn(a,Ui[0],O,Ee),Yn(K,Ui[2],P),Yn(K,Ui[3],P),Yn(a,"click",Re,!0),Yn(a,"click",_e),Yn(K,"gesturestart",U),Yn(K,"gestureend",H),Yn(a,Sr+"enter",xe),Yn(a,Sr+"leave",he),Yn(a,Sr+"move",q),J.isEnabled=J.isPressed=J.isDragging=!1,Le&&Le(J))},J.kill=J.revert=function(){J.disable();var de=no.indexOf(J);de>=0&&no.splice(de,1),hs===J&&(hs=0)},no.push(J),re&&ga(a)&&(hs=J),J.enable(_)},Gx(s,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),s})();nn.version="3.15.1";nn.create=function(s){return new nn(s)};nn.register=bm;nn.getAll=function(){return no.slice()};nn.getById=function(s){return no.filter(function(e){return e.vars.id===s})[0]};ym()&&En.registerPlugin(nn)});var ze,lo,lt,Rt,di,At,Tf,dc,Ra,ba,va,Ql,Fn,gc,_f,Kn,wm,Em,co,Vm,hf,Gm,Jn,vf,Wm,Xm,Gs,xf,wf,uo,Ef,Ws,yf,ff,jl,Un,df,Pi,xa,Am,Cm,Yx,Rm,Pm,Zi,ya,qm,Ym,Ar,$m,Zm,$x,Zx,Ji,ec,fi,On,Sa,Mr,_a,ro,oo,Jm,Km,Af,Cf,Tr,wr,Ta,wa,Ea,Aa,cn,Ci,fo,Rf,pn,Ri,Jx,Im,ps,pc,Qm,Kx,Pf,Qx,tc,xn,vn,nc,Lm,ic,mc,lc,sc,cc,at,Sf,Pa,Dm,ao,pf,Ma,Cr,jx,jm,Rr,hi,eg,tg,If,ng,Qn,Er,Nm,ey,ig,Fm,br,Mf,uc,Ca,ms,bf,hc,ty,mf,ny,ho,rc,iy,fc,Um,sy,Om,sg,oc,Bm,Ke,zm,gf,ac,ry,rg,oy,km,Hm,ay,og=zt(()=>{Tm();jl=1,Un=Date.now,df=Un(),Pi=0,xa=0,Am=function(e,t,n){var i=fi(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Cm=function(e,t){return t&&(!fi(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Yx=function s(){return xa&&requestAnimationFrame(s)},Rm=function(){return gc=1},Pm=function(){return gc=0},Zi=function(e){return e},ya=function(e){return Math.round(e*1e5)/1e5||0},qm=function(){return typeof window<"u"},Ym=function(){return ze||qm()&&(ze=window.gsap)&&ze.registerPlugin&&ze},Ar=function(e){return!!~Tf.indexOf(e)},$m=function(e){return(e==="Height"?Ef:lt["inner"+e])||di["client"+e]||At["client"+e]},Zm=function(e){return ds(e,"getBoundingClientRect")||(Ar(e)?function(){return fc.width=lt.innerWidth,fc.height=Ef,fc}:function(){return ps(e)})},$x=function(e,t,n){var i=n.d,r=n.d2,o=n.a;return(o=ds(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?$m(r):e["client"+r])||0}},Zx=function(e,t){return!t||~Oi.indexOf(e)?Zm(e):function(){return fc}},Ji=function(e,t){var n=t.s,i=t.d2,r=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=ds(e,n))?o()-Zm(e)()[r]:Ar(e)?(di[n]||At[n])-$m(i):e[n]-e["offset"+i])},ec=function(e,t){for(var n=0;n<co.length;n+=3)(!t||~t.indexOf(co[n+1]))&&e(co[n],co[n+1],co[n+2])},fi=function(e){return typeof e=="string"},On=function(e){return typeof e=="function"},Sa=function(e){return typeof e=="number"},Mr=function(e){return typeof e=="object"},_a=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},ro=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},oo=Math.abs,Jm="left",Km="top",Af="right",Cf="bottom",Tr="width",wr="height",Ta="Right",wa="Left",Ea="Top",Aa="Bottom",cn="padding",Ci="margin",fo="Width",Rf="Height",pn="px",Ri=function(e){return lt.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Jx=function(e){var t=Ri(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},Im=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ps=function(e,t){var n=t&&Ri(e)[_f]!=="matrix(1, 0, 0, 1, 0, 0)"&&ze.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},pc=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Qm=function(e){var t=[],n=e.labels,i=e.duration(),r;for(r in n)t.push(n[r]/i);return t},Kx=function(e){return function(t){return ze.utils.snap(Qm(e),t)}},Pf=function(e){var t=ze.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,r){return i-r});return n?function(i,r,o){o===void 0&&(o=.001);var a;if(!r)return t(i);if(r>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,r,o){o===void 0&&(o=.001);var a=t(i);return!r||Math.abs(a-i)<o||a-i<0==r<0?a:t(r<0?i-e:i+e)}},Qx=function(e){return function(t,n){return Pf(Qm(e))(t,n.direction)}},tc=function(e,t,n,i){return n.split(",").forEach(function(r){return e(t,r,i)})},xn=function(e,t,n,i,r){return e.addEventListener(t,n,{passive:!i,capture:!!r})},vn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},nc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},Lm={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},ic={toggleActions:"play",anticipatePin:0},mc={top:0,left:0,center:.5,bottom:1,right:1},lc=function(e,t){if(fi(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in mc?mc[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},sc=function(e,t,n,i,r,o,a,l){var c=r.startColor,u=r.endColor,d=r.fontSize,f=r.indent,h=r.fontWeight,p=Rt.createElement("div"),_=Ar(n)||ds(n,"pinType")==="fixed",m=e.indexOf("scroller")!==-1,g=_?At:n.tagName==="IFRAME"?n.contentDocument.body:n,x=e.indexOf("start")!==-1,M=x?c:u,y="border-color:"+M+";font-size:"+d+";color:"+M+";font-weight:"+h+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((m||l)&&_?"fixed;":"absolute;"),(m||l||!_)&&(y+=(i===ln?Af:Cf)+":"+(o+parseFloat(f))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),p._isStart=x,p.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),p.style.cssText=y,p.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p["offset"+i.op.d2],cc(p,0,i,x),p},cc=function(e,t,n,i){var r={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,r[n.a+"Percent"]=i?-100:0,r[n.a]=i?"1px":0,r["border"+o+fo]=1,r["border"+a+fo]=0,r[n.p]=t+"px",ze.set(e,r)},at=[],Sf={},Dm=function(){return Un()-Pi>34&&(Pa||(Pa=requestAnimationFrame(ms)))},ao=function(){(!Jn||!Jn.isPressed||Jn.startX>At.clientWidth)&&(rt.cache++,Jn?Pa||(Pa=requestAnimationFrame(ms)):ms(),Pi||Rr("scrollStart"),Pi=Un())},pf=function(){Xm=lt.innerWidth,Wm=lt.innerHeight},Ma=function(e){rt.cache++,(e===!0||!Fn&&!Gm&&!Rt.fullscreenElement&&!Rt.webkitFullscreenElement&&(!vf||Xm!==lt.innerWidth||Math.abs(lt.innerHeight-Wm)>lt.innerHeight*.25))&&dc.restart(!0)},Cr={},jx=[],jm=function s(){return vn(Ke,"scrollEnd",s)||br(!0)},Rr=function(e){return Cr[e]&&Cr[e].map(function(t){return t()})||jx},hi=[],eg=function(e){for(var t=0;t<hi.length;t+=5)(!e||hi[t+4]&&hi[t+4].query===e)&&(hi[t].style.cssText=hi[t+1],hi[t].getBBox&&hi[t].setAttribute("transform",hi[t+2]||""),hi[t+3].uncache=1)},tg=function(){rt.cache++,rt.forEach(function(e){return On(e)&&(e.rec=e())})},If=function(e,t){var n;for(Kn=0;Kn<at.length;Kn++)n=at[Kn],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Ws=!0,t&&eg(t),t||Rr("revert")},ng=function(e,t){rt.cache++,(t||!Qn)&&rt.forEach(function(n){return On(n)&&n.cacheID++&&(n.rec=0)}),fi(e)&&(wf=e,lt.history.scrollRestoration!==e&&(lt.history.scrollRestoration=e))},Er=0,ey=function(){if(Nm!==Er){var e=Nm=Er;requestAnimationFrame(function(){return e===Er&&br(!0)})}},ig=function(){At.appendChild(uo),Ef=!Jn&&uo.offsetHeight||lt.innerHeight,At.removeChild(uo)},Fm=function(e){return Ra(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},br=function(e,t){if(di=Rt.documentElement,At=Rt.body,Tf=[lt,Rt,di,At],Pi&&!e&&!Ws){xn(Ke,"scrollEnd",jm);return}ig(),Qn=Ke.isRefreshing=!0,Ws||tg();var n=Rr("refreshInit");Vm&&Ke.sort(),t||If(),rt.forEach(function(i){On(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),at.slice(0).forEach(function(i){return i.refresh()}),Ws=!1,at.forEach(function(i){if(i._subPinOffset&&i.pin){var r=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[r];i.revert(!0,1),i.adjustPinSpacing(i.pin[r]-o),i.refresh()}}),yf=1,Fm(!0),at.forEach(function(i){var r=Ji(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>r,a=i._startClamp&&i.start>=r;(o||a)&&i.setPositions(a?r-1:i.start,o?Math.max(a?r:i.start+1,r):i.end,!0)}),Fm(!1),yf=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),rt.forEach(function(i){On(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),ng(wf,1),dc.pause(),Er++,Qn=2,ms(2),at.forEach(function(i){return On(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Qn=Ke.isRefreshing=!1,Rr("refresh")},Mf=0,uc=1,ms=function(e){if(e===2||!Qn&&!Ws){Ke.isUpdating=!0,Ca&&Ca.update(0);var t=at.length,n=Un(),i=n-df>=50,r=t&&at[0].scroll();if(uc=Mf>r?-1:1,Qn||(Mf=r),i&&(Pi&&!gc&&n-Pi>200&&(Pi=0,Rr("scrollEnd")),va=df,df=n),uc<0){for(Kn=t;Kn-- >0;)at[Kn]&&at[Kn].update(0,i);uc=1}else for(Kn=0;Kn<t;Kn++)at[Kn]&&at[Kn].update(0,i);Ke.isUpdating=!1}Pa=0},bf=[Jm,Km,Cf,Af,Ci+Aa,Ci+Ta,Ci+Ea,Ci+wa,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],hc=bf.concat([Tr,wr,"boxSizing","max"+fo,"max"+Rf,"position",Ci,cn,cn+Ea,cn+Ta,cn+Aa,cn+wa]),ty=function(e,t,n){ho(n);var i=e._gsap;if(i.spacerIsNative)ho(i.spacerState);else if(e._gsap.swappedIn){var r=t.parentNode;r&&(r.insertBefore(e,t),r.removeChild(t))}e._gsap.swappedIn=!1},mf=function(e,t,n,i){if(!e._gsap.swappedIn){for(var r=bf.length,o=t.style,a=e.style,l;r--;)l=bf[r],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[Cf]=a[Af]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[Tr]=pc(e,Nn)+pn,o[wr]=pc(e,ln)+pn,o[cn]=a[Ci]=a[Km]=a[Jm]="0",ho(i),a[Tr]=a["max"+fo]=n[Tr],a[wr]=a["max"+Rf]=n[wr],a[cn]=n[cn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},ny=/([A-Z])/g,ho=function(e){if(e){var t=e.t.style,n=e.length,i=0,r,o;for((e.t._gsap||ze.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],r=e[i],o?t[r]=o:t[r]&&t.removeProperty(r.replace(ny,"-$1").toLowerCase())}},rc=function(e){for(var t=hc.length,n=e.style,i=[],r=0;r<t;r++)i.push(hc[r],n[hc[r]]);return i.t=e,i},iy=function(e,t,n){for(var i=[],r=e.length,o=n?8:0,a;o<r;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},fc={left:0,top:0},Um=function(e,t,n,i,r,o,a,l,c,u,d,f,h,p){On(e)&&(e=e(l)),fi(e)&&e.substr(0,3)==="max"&&(e=f+(e.charAt(4)==="="?lc("0"+e.substr(3),n):0));var _=h?h.time():0,m,g,x;if(h&&h.seek(0),isNaN(e)||(e=+e),Sa(e))h&&(e=ze.utils.mapRange(h.scrollTrigger.start,h.scrollTrigger.end,0,f,e)),a&&cc(a,n,i,!0);else{On(t)&&(t=t(l));var M=(e||"0").split(" "),y,T,w,v;x=Zn(t,l)||At,y=ps(x)||{},(!y||!y.left&&!y.top)&&Ri(x).display==="none"&&(v=x.style.display,x.style.display="block",y=ps(x),v?x.style.display=v:x.style.removeProperty("display")),T=lc(M[0],y[i.d]),w=lc(M[1]||"0",n),e=y[i.p]-c[i.p]-u+T+r-w,a&&cc(a,w,i,n-w<20||a._isStart&&w>20),n-=n-w}if(p&&(l[p]=e||-.001,e<0&&(e=0)),o){var b=e+n,I=o._isStart;m="scroll"+i.d2,cc(o,b,i,I&&b>20||!I&&(d?Math.max(At[m],di[m]):o.parentNode[m])<=b+1),d&&(c=ps(a),d&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+pn))}return h&&x&&(m=ps(x),h.seek(f),g=ps(x),h._caScrollDist=m[i.p]-g[i.p],e=e/h._caScrollDist*f),h&&h.seek(_),h?e:Math.round(e)},sy=/(webkit|moz|length|cssText|inset)/i,Om=function(e,t,n,i){if(e.parentNode!==t){var r=e.style,o,a;if(t===At){e._stOrig=r.cssText,a=Ri(e);for(o in a)!+o&&!sy.test(o)&&a[o]&&typeof r[o]=="string"&&o!=="0"&&(r[o]=a[o]);r.top=n,r.left=i}else r.cssText=e._stOrig;ze.core.getCache(e).uncache=1,t.appendChild(e)}},sg=function(e,t,n){var i=t,r=i;return function(o){var a=Math.round(e());return a!==i&&a!==r&&Math.abs(a-i)>3&&Math.abs(a-r)>3&&(o=a,n&&n()),r=i,i=Math.round(o),i}},oc=function(e,t,n){var i={};i[t.p]="+="+n,ze.set(e,i)},Bm=function(e,t){var n=fs(e,t),i="_scroll"+t.p2,r=function o(a,l,c,u,d){var f=o.tween,h=l.onComplete,p={};c=c||n();var _=sg(n,c,function(){f.kill(),o.tween=0});return d=u&&d||0,u=u||a-c,f&&f.kill(),l[i]=a,l.inherit=!1,l.modifiers=p,p[i]=function(){return _(c+u*f.ratio+d*f.ratio*f.ratio)},l.onUpdate=function(){rt.cache++,o.tween&&ms()},l.onComplete=function(){o.tween=0,h&&h.call(f)},f=o.tween=ze.to(e,l),f};return e[i]=n,n.wheelHandler=function(){return r.tween&&r.tween.kill()&&(r.tween=0)},xn(e,"wheel",n.wheelHandler),Ke.isTouch&&xn(e,"touchmove",n.wheelHandler),r},Ke=(function(){function s(t,n){lo||s.register(ze)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),xf(this),this.init(t,n)}var e=s.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!xa){this.update=this.refresh=this.kill=Zi;return}n=Im(fi(n)||Sa(n)||n.nodeType?{trigger:n}:n,ic);var r=n,o=r.onUpdate,a=r.toggleClass,l=r.id,c=r.onToggle,u=r.onRefresh,d=r.scrub,f=r.trigger,h=r.pin,p=r.pinSpacing,_=r.invalidateOnRefresh,m=r.anticipatePin,g=r.onScrubComplete,x=r.onSnapComplete,M=r.once,y=r.snap,T=r.pinReparent,w=r.pinSpacer,v=r.containerAnimation,b=r.fastScrollEnd,I=r.preventOverlaps,C=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Nn:ln,N=!d&&d!==0,F=Zn(n.scroller||lt),G=ze.core.getCache(F),D=Ar(F),W=("pinType"in n?n.pinType:ds(F,"pinType")||D&&"fixed")==="fixed",Z=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],B=N&&n.toggleActions.split(" "),re="markers"in n?n.markers:ic.markers,Y=D?0:parseFloat(Ri(F)["border"+C.p2+fo])||0,R=this,j=n.onRefreshInit&&function(){return n.onRefreshInit(R)},me=$x(F,D,C),Le=Zx(F,D),ee=0,be=0,Ee=0,ne=fs(F,C),ce,ye,Oe,Ae,ke,Me,Te,Fe,Ze,J,Be,ut,mt,je,Tt,vt,k,ct,tt,K,oe,fe,ge,Re,A,S,V,pe,ie,ve,O,P,U,H,L,Q,q,xe,he;if(R._startClamp=R._endClamp=!1,R._dir=C,m*=45,R.scroller=F,R.scroll=v?v.time.bind(v):ne,Ae=ne(),Ws&&ne.rec==null&&(ne.rec=Ae),R.vars=n,i=i||n.animation,"refreshPriority"in n&&(Vm=1,n.refreshPriority===-9999&&(Ca=R)),G.tweenScroll=G.tweenScroll||{top:Bm(F,ln),left:Bm(F,Nn)},R.tweenTo=ce=G.tweenScroll[C.p],R.scrubDuration=function(ae){U=Sa(ae)&&ae,U?P?P.duration(ae):P=ze.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:U,paused:!0,onComplete:function(){return g&&g(R)}}):(P&&P.progress(1).kill(),P=0)},i&&(i.vars.lazy=!1,i._initted&&!R.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),R.animation=i.pause(),i.scrollTrigger=R,R.scrubDuration(d),ve=0,l||(l=i.vars.id)),y&&((!Mr(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in At.style&&ze.set(D?[At,di]:F,{scrollBehavior:"auto"}),rt.forEach(function(ae){return On(ae)&&ae.target===(D?Rt.scrollingElement||di:F)&&(ae.smooth=!1)}),Oe=On(y.snapTo)?y.snapTo:y.snapTo==="labels"?Kx(i):y.snapTo==="labelsDirectional"?Qx(i):y.directional!==!1?function(ae,we){return Pf(y.snapTo)(ae,Un()-be<500?0:we.direction)}:ze.utils.snap(y.snapTo),H=y.duration||{min:.1,max:2},H=Mr(H)?ba(H.min,H.max):ba(H,H),L=ze.delayedCall(y.delay||U/2||.1,function(){var ae=ne(),we=Un()-be<500,ue=ce.tween;if((we||Math.abs(R.getVelocity())<10)&&!ue&&!gc&&ee!==ae){var Ce=(ae-Me)/je,Je=i&&!N?i.totalProgress():Ce,Ye=we?0:(Je-O)/(Un()-va)*1e3||0,xt=ze.utils.clamp(-Ce,1-Ce,oo(Ye/2)*Ye/.185),yt=Ce+(y.inertia===!1?0:xt),Ot,Et,St=y,sn=St.onStart,st=St.onInterrupt,Qt=St.onComplete;if(Ot=Oe(yt,R),Sa(Ot)||(Ot=yt),Et=Math.max(0,Math.round(Me+Ot*je)),ae<=Te&&ae>=Me&&Et!==ae){if(ue&&!ue._initted&&ue.data<=oo(Et-ae))return;y.inertia===!1&&(xt=Ot-Ce),ce(Et,{duration:H(oo(Math.max(oo(yt-Je),oo(Ot-Je))*.185/Ye/.05||0)),ease:y.ease||"power3",data:oo(Et-ae),onInterrupt:function(){return L.restart(!0)&&st&&ro(R,st)},onComplete:function(){R.update(),ee=ne(),i&&!N&&(P?P.resetTo("totalProgress",Ot,i._tTime/i._tDur):i.progress(Ot)),ve=O=i&&!N?i.totalProgress():R.progress,x&&x(R),Qt&&ro(R,Qt)}},ae,xt*je,Et-ae-xt*je),sn&&ro(R,sn,ce.tween)}}else R.isActive&&ee!==ae&&L.restart(!0)}).pause()),l&&(Sf[l]=R),f=R.trigger=Zn(f||h!==!0&&h),he=f&&f._gsap&&f._gsap.stRevert,he&&(he=he(R)),h=h===!0?f:Zn(h),fi(a)&&(a={targets:f,className:a}),h&&(p===!1||p===Ci||(p=!p&&h.parentNode&&h.parentNode.style&&Ri(h.parentNode).display==="flex"?!1:cn),R.pin=h,ye=ze.core.getCache(h),ye.spacer?Tt=ye.pinState:(w&&(w=Zn(w),w&&!w.nodeType&&(w=w.current||w.nativeElement),ye.spacerIsNative=!!w,w&&(ye.spacerState=rc(w))),ye.spacer=ct=w||Rt.createElement("div"),ct.classList.add("pin-spacer"),l&&ct.classList.add("pin-spacer-"+l),ye.pinState=Tt=rc(h)),n.force3D!==!1&&ze.set(h,{force3D:!0}),R.spacer=ct=ye.spacer,ie=Ri(h),Re=ie[p+C.os2],K=ze.getProperty(h),oe=ze.quickSetter(h,C.a,pn),mf(h,ct,ie),k=rc(h)),re){ut=Mr(re)?Im(re,Lm):Lm,J=sc("scroller-start",l,F,C,ut,0),Be=sc("scroller-end",l,F,C,ut,0,J),tt=J["offset"+C.op.d2];var _e=Zn(ds(F,"content")||F);Fe=this.markerStart=sc("start",l,_e,C,ut,tt,0,v),Ze=this.markerEnd=sc("end",l,_e,C,ut,tt,0,v),v&&(xe=ze.quickSetter([Fe,Ze],C.a,pn)),!W&&!(Oi.length&&ds(F,"fixedMarkers")===!0)&&(Jx(D?At:F),ze.set([J,Be],{force3D:!0}),S=ze.quickSetter(J,C.a,pn),pe=ze.quickSetter(Be,C.a,pn))}if(v){var de=v.vars.onUpdate,Se=v.vars.onUpdateParams;v.eventCallback("onUpdate",function(){R.update(0,0,1),de&&de.apply(v,Se||[])})}if(R.previous=function(){return at[at.indexOf(R)-1]},R.next=function(){return at[at.indexOf(R)+1]},R.revert=function(ae,we){if(!we)return R.kill(!0);var ue=ae!==!1||!R.enabled,Ce=Fn;ue!==R.isReverted&&(ue&&(Q=Math.max(ne(),R.scroll.rec||0),Ee=R.progress,q=i&&i.progress()),Fe&&[Fe,Ze,J,Be].forEach(function(Je){return Je.style.display=ue?"none":"block"}),ue&&(Fn=R,R.update(ue)),h&&(!T||!R.isActive)&&(ue?ty(h,ct,Tt):mf(h,ct,Ri(h),A)),ue||R.update(ue),Fn=Ce,R.isReverted=ue)},R.refresh=function(ae,we,ue,Ce){if(!((Fn||!R.enabled)&&!we)){if(h&&ae&&Pi){xn(s,"scrollEnd",jm);return}!Qn&&j&&j(R),Fn=R,ce.tween&&!ue&&(ce.tween.kill(),ce.tween=0),P&&P.pause(),_&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function($){return $.vars.immediateRender&&$.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),R.isReverted||R.revert(!0,!0),R._subPinOffset=!1;var Je=me(),Ye=Le(),xt=v?v.duration():Ji(F,C),yt=je<=.01||!je,Ot=0,Et=Ce||0,St=Mr(ue)?ue.end:n.end,sn=n.endTrigger||f,st=Mr(ue)?ue.start:n.start||(n.start===0||!f?0:h?"0 0":"0 100%"),Qt=R.pinnedContainer=n.pinnedContainer&&Zn(n.pinnedContainer,R),hn=f&&Math.max(0,at.indexOf(R))||0,It=hn,Nt,Gt,Gn,Xr,fn,jt,Ti,Qo,El,Ps,E,z,se;for(re&&Mr(ue)&&(z=ze.getProperty(J,C.p),se=ze.getProperty(Be,C.p));It-- >0;)jt=at[It],jt.end||jt.refresh(0,1)||(Fn=R),Ti=jt.pin,Ti&&(Ti===f||Ti===h||Ti===Qt)&&!jt.isReverted&&(Ps||(Ps=[]),Ps.unshift(jt),jt.revert(!0,!0)),jt!==at[It]&&(hn--,It--);for(On(st)&&(st=st(R)),st=Am(st,"start",R),Me=Um(st,f,Je,C,ne(),Fe,J,R,Ye,Y,W,xt,v,R._startClamp&&"_startClamp")||(h?-.001:0),On(St)&&(St=St(R)),fi(St)&&!St.indexOf("+=")&&(~St.indexOf(" ")?St=(fi(st)?st.split(" ")[0]:"")+St:(Ot=lc(St.substr(2),Je),St=fi(st)?st:(v?ze.utils.mapRange(0,v.duration(),v.scrollTrigger.start,v.scrollTrigger.end,Me):Me)+Ot,sn=f)),St=Am(St,"end",R),Te=Math.max(Me,Um(St||(sn?"100% 0":xt),sn,Je,C,ne()+Ot,Ze,Be,R,Ye,Y,W,xt,v,R._endClamp&&"_endClamp"))||-.001,Ot=0,It=hn;It--;)jt=at[It]||{},Ti=jt.pin,Ti&&jt.start-jt._pinPush<=Me&&!v&&jt.end>0&&(Nt=jt.end-(R._startClamp?Math.max(0,jt.start):jt.start),(Ti===f&&jt.start-jt._pinPush<Me||Ti===Qt)&&isNaN(st)&&(Ot+=Nt*(1-jt.progress)),Ti===h&&(Et+=Nt));if(Me+=Ot,Te+=Ot,R._startClamp&&(R._startClamp+=Ot),R._endClamp&&!Qn&&(R._endClamp=Te||-.001,Te=Math.min(Te,Ji(F,C))),je=Te-Me||(Me-=.01)&&.001,yt&&(Ee=ze.utils.clamp(0,1,ze.utils.normalize(Me,Te,Q))),R._pinPush=Et,Fe&&Ot&&(Nt={},Nt[C.a]="+="+Ot,Qt&&(Nt[C.p]="-="+ne()),ze.set([Fe,Ze],Nt)),h&&!(yf&&R.end>=Ji(F,C)))Nt=Ri(h),Xr=C===ln,Gn=ne(),fe=parseFloat(K(C.a))+Et,!xt&&Te>1&&(E=(D?Rt.scrollingElement||di:F).style,E={style:E,value:E["overflow"+C.a.toUpperCase()]},D&&Ri(At)["overflow"+C.a.toUpperCase()]!=="scroll"&&(E.style["overflow"+C.a.toUpperCase()]="scroll")),mf(h,ct,Nt),k=rc(h),Gt=ps(h,!0),Qo=W&&fs(F,Xr?Nn:ln)(),p?(A=[p+C.os2,je+Et+pn],A.t=ct,It=p===cn?pc(h,C)+je+Et:0,It&&(A.push(C.d,It+pn),ct.style.flexBasis!=="auto"&&(ct.style.flexBasis=It+pn)),ho(A),Qt&&at.forEach(function($){$.pin===Qt&&$.vars.pinSpacing!==!1&&($._subPinOffset=!0)}),W&&ne(Q)):(It=pc(h,C),It&&ct.style.flexBasis!=="auto"&&(ct.style.flexBasis=It+pn)),W&&(fn={top:Gt.top+(Xr?Gn-Me:Qo)+pn,left:Gt.left+(Xr?Qo:Gn-Me)+pn,boxSizing:"border-box",position:"fixed"},fn[Tr]=fn["max"+fo]=Math.ceil(Gt.width)+pn,fn[wr]=fn["max"+Rf]=Math.ceil(Gt.height)+pn,fn[Ci]=fn[Ci+Ea]=fn[Ci+Ta]=fn[Ci+Aa]=fn[Ci+wa]="0",fn[cn]=Nt[cn],fn[cn+Ea]=Nt[cn+Ea],fn[cn+Ta]=Nt[cn+Ta],fn[cn+Aa]=Nt[cn+Aa],fn[cn+wa]=Nt[cn+wa],vt=iy(Tt,fn,T),Qn&&ne(0)),i?(El=i._initted,hf(1),i.render(i.duration(),!0,!0),ge=K(C.a)-fe+je+Et,V=Math.abs(je-ge)>1,W&&V&&vt.splice(vt.length-2,2),i.render(0,!0,!0),El||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),hf(0)):ge=je,E&&(E.value?E.style["overflow"+C.a.toUpperCase()]=E.value:E.style.removeProperty("overflow-"+C.a));else if(f&&ne()&&!v)for(Gt=f.parentNode;Gt&&Gt!==At;)Gt._pinOffset&&(Me-=Gt._pinOffset,Te-=Gt._pinOffset),Gt=Gt.parentNode;Ps&&Ps.forEach(function($){return $.revert(!1,!0)}),R.start=Me,R.end=Te,Ae=ke=Qn?Q:ne(),!v&&!Qn&&!Ws&&(Ae<Q&&ne(Q),R.scroll.rec=0),R.revert(!1,!0),be=Un(),L&&(ee=-1,L.restart(!0)),Fn=0,i&&N&&(i._initted||q)&&i.progress()!==q&&i.progress(q||0,!0).render(i.time(),!0,!0),(yt||Ee!==R.progress||v||_||i&&!i._initted)&&(i&&!N&&(i._initted||Ee||i.vars.immediateRender!==!1)&&i.totalProgress(v&&Me<-.001&&!Ee?ze.utils.normalize(Me,Te,0):Ee,!0),R.progress=yt||(Ae-Me)/je===Ee?0:Ee),h&&p&&(ct._pinOffset=Math.round(R.progress*ge)),P&&P.invalidate(),isNaN(z)||(z-=ze.getProperty(J,C.p),se-=ze.getProperty(Be,C.p),oc(J,C,z),oc(Fe,C,z-(Ce||0)),oc(Be,C,se),oc(Ze,C,se-(Ce||0))),yt&&!Qn&&R.update(),u&&!Qn&&!mt&&(mt=!0,u(R),mt=!1)}},R.getVelocity=function(){return(ne()-ke)/(Un()-va)*1e3||0},R.endAnimation=function(){_a(R.callbackAnimation),i&&(P?P.progress(1):i.paused()?N||_a(i,R.direction<0,1):_a(i,i.reversed()))},R.labelToScroll=function(ae){return i&&i.labels&&(Me||R.refresh()||Me)+i.labels[ae]/i.duration()*je||0},R.getTrailing=function(ae){var we=at.indexOf(R),ue=R.direction>0?at.slice(0,we).reverse():at.slice(we+1);return(fi(ae)?ue.filter(function(Ce){return Ce.vars.preventOverlaps===ae}):ue).filter(function(Ce){return R.direction>0?Ce.end<=Me:Ce.start>=Te})},R.update=function(ae,we,ue){if(!(v&&!ue&&!ae)){var Ce=Qn===!0?Q:R.scroll(),Je=ae?0:(Ce-Me)/je,Ye=Je<0?0:Je>1?1:Je||0,xt=R.progress,yt,Ot,Et,St,sn,st,Qt,hn;if(we&&(ke=Ae,Ae=v?ne():Ce,y&&(O=ve,ve=i&&!N?i.totalProgress():Ye)),m&&h&&!Fn&&!jl&&Pi&&(!Ye&&Me<Ce+(Ce-ke)/(Un()-va)*m?Ye=1e-4:Ye===1&&Te>Ce+(Ce-ke)/(Un()-va)*m&&(Ye=.9999)),Ye!==xt&&R.enabled){if(yt=R.isActive=!!Ye&&Ye<1,Ot=!!xt&&xt<1,st=yt!==Ot,sn=st||!!Ye!=!!xt,R.direction=Ye>xt?1:-1,R.progress=Ye,sn&&!Fn&&(Et=Ye&&!xt?0:Ye===1?1:xt===1?2:3,N&&(St=!st&&B[Et+1]!=="none"&&B[Et+1]||B[Et],hn=i&&(St==="complete"||St==="reset"||St in i))),I&&(st||hn)&&(hn||d||!i)&&(On(I)?I(R):R.getTrailing(I).forEach(function(Gn){return Gn.endAnimation()})),N||(P&&!Fn&&!jl?(P._dp._time-P._start!==P._time&&P.render(P._dp._time-P._start),P.resetTo?P.resetTo("totalProgress",Ye,i._tTime/i._tDur):(P.vars.totalProgress=Ye,P.invalidate().restart())):i&&i.totalProgress(Ye,!!(Fn&&(be||ae)))),h){if(ae&&p&&(ct.style[p+C.os2]=Re),!W)oe(ya(fe+ge*Ye));else if(sn){if(Qt=!ae&&Ye>xt&&Te+1>Ce&&Ce+1>=Ji(F,C),T)if(!ae&&(yt||Qt)){var It=ps(h,!0),Nt=Ce-Me;Om(h,At,It.top+(C===ln?Nt:0)+pn,It.left+(C===ln?0:Nt)+pn)}else Om(h,ct);ho(yt||Qt?vt:k),V&&Ye<1&&yt||oe(fe+(Ye===1&&!Qt?ge:0))}}y&&!ce.tween&&!Fn&&!jl&&L.restart(!0),a&&(st||M&&Ye&&(Ye<1||!ff))&&Ra(a.targets).forEach(function(Gn){return Gn.classList[yt||M?"add":"remove"](a.className)}),o&&!N&&!ae&&o(R),sn&&!Fn?(N&&(hn&&(St==="complete"?i.pause().totalProgress(1):St==="reset"?i.restart(!0).pause():St==="restart"?i.restart(!0):i[St]()),o&&o(R)),(st||!ff)&&(c&&st&&ro(R,c),Z[Et]&&ro(R,Z[Et]),M&&(Ye===1?R.kill(!1,1):Z[Et]=0),st||(Et=Ye===1?1:3,Z[Et]&&ro(R,Z[Et]))),b&&!yt&&Math.abs(R.getVelocity())>(Sa(b)?b:2500)&&(_a(R.callbackAnimation),P?P.progress(1):_a(i,St==="reverse"?1:!Ye,1))):N&&o&&!Fn&&o(R)}if(pe){var Gt=v?Ce/v.duration()*(v._caScrollDist||0):Ce;S(Gt+(J._isFlipped?1:0)),pe(Gt)}xe&&xe(-Ce/v.duration()*(v._caScrollDist||0))}},R.enable=function(ae,we){R.enabled||(R.enabled=!0,xn(F,"resize",Ma),D||xn(F,"scroll",ao),j&&xn(s,"refreshInit",j),ae!==!1&&(R.progress=Ee=0,Ae=ke=ee=ne()),we!==!1&&R.refresh())},R.getTween=function(ae){return ae&&ce?ce.tween:P},R.setPositions=function(ae,we,ue,Ce){if(v){var Je=v.scrollTrigger,Ye=v.duration(),xt=Je.end-Je.start;ae=Je.start+xt*ae/Ye,we=Je.start+xt*we/Ye}R.refresh(!1,!1,{start:Cm(ae,ue&&!!R._startClamp),end:Cm(we,ue&&!!R._endClamp)},Ce),R.update()},R.adjustPinSpacing=function(ae){if(A&&ae){var we=A.indexOf(C.d)+1;A[we]=parseFloat(A[we])+ae+pn,A[1]=parseFloat(A[1])+ae+pn,ho(A)}},R.disable=function(ae,we){if(ae!==!1&&R.revert(!0,!0),R.enabled&&(R.enabled=R.isActive=!1,we||P&&P.pause(),Q=0,ye&&(ye.uncache=1),j&&vn(s,"refreshInit",j),L&&(L.pause(),ce.tween&&ce.tween.kill()&&(ce.tween=0)),!D)){for(var ue=at.length;ue--;)if(at[ue].scroller===F&&at[ue]!==R)return;vn(F,"resize",Ma),D||vn(F,"scroll",ao)}},R.kill=function(ae,we){R.disable(ae,we),P&&!we&&P.kill(),l&&delete Sf[l];var ue=at.indexOf(R);ue>=0&&at.splice(ue,1),ue===Kn&&uc>0&&Kn--,ue=0,at.forEach(function(Ce){return Ce.scroller===R.scroller&&(ue=1)}),ue||Qn||Ws||(R.scroll.rec=0),i&&(i.scrollTrigger=null,ae&&i.revert({kill:!1}),we||i.kill()),Fe&&[Fe,Ze,J,Be].forEach(function(Ce){return Ce.parentNode&&Ce.parentNode.removeChild(Ce)}),Ca===R&&(Ca=0),h&&(ye&&(ye.uncache=1),ue=0,at.forEach(function(Ce){return Ce.pin===h&&ue++}),ue||(ye.spacer=0)),n.onKill&&n.onKill(R)},at.push(R),R.enable(!1,!1),he&&he(R),i&&i.add&&!je){var le=R.update;R.update=function(){R.update=le,rt.cache++,Me||Te||R.refresh()},ze.delayedCall(.01,R.update),je=.01,Me=Te=0}else R.refresh();h&&ey()},s.register=function(n){return lo||(ze=n||Ym(),qm()&&window.document&&s.enable(),lo=xa),lo},s.defaults=function(n){if(n)for(var i in n)ic[i]=n[i];return ic},s.disable=function(n,i){xa=0,at.forEach(function(o){return o[i?"kill":"disable"](n)}),vn(lt,"wheel",ao),vn(Rt,"scroll",ao),clearInterval(Ql),vn(Rt,"touchcancel",Zi),vn(At,"touchstart",Zi),tc(vn,Rt,"pointerdown,touchstart,mousedown",Rm),tc(vn,Rt,"pointerup,touchend,mouseup",Pm),dc.kill(),ec(vn);for(var r=0;r<rt.length;r+=3)nc(vn,rt[r],rt[r+1]),nc(vn,rt[r],rt[r+2])},s.enable=function(){if(lt=window,Rt=document,di=Rt.documentElement,At=Rt.body,ze){if(Ra=ze.utils.toArray,ba=ze.utils.clamp,xf=ze.core.context||Zi,hf=ze.core.suppressOverwrites||Zi,wf=lt.history.scrollRestoration||"auto",Mf=lt.pageYOffset||0,ze.core.globals("ScrollTrigger",s),At){xa=1,uo=document.createElement("div"),uo.style.height="100vh",uo.style.position="absolute",ig(),Yx(),nn.register(ze),s.isTouch=nn.isTouch,Gs=nn.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),vf=nn.isTouch===1,xn(lt,"wheel",ao),Tf=[lt,Rt,di,At],ze.matchMedia?(s.matchMedia=function(u){var d=ze.matchMedia(),f;for(f in u)d.add(f,u[f]);return d},ze.addEventListener("matchMediaInit",function(){tg(),If()}),ze.addEventListener("matchMediaRevert",function(){return eg()}),ze.addEventListener("matchMedia",function(){br(0,1),Rr("matchMedia")}),ze.matchMedia().add("(orientation: portrait)",function(){return pf(),pf})):console.warn("Requires GSAP 3.11.0 or later"),pf(),xn(Rt,"scroll",ao);var n=At.hasAttribute("style"),i=At.style,r=i.borderTopStyle,o=ze.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=ps(At),ln.m=Math.round(a.top+ln.sc())||0,Nn.m=Math.round(a.left+Nn.sc())||0,r?i.borderTopStyle=r:i.removeProperty("border-top-style"),n||(At.setAttribute("style",""),At.removeAttribute("style")),Ql=setInterval(Dm,250),ze.delayedCall(.5,function(){return jl=0}),xn(Rt,"touchcancel",Zi),xn(At,"touchstart",Zi),tc(xn,Rt,"pointerdown,touchstart,mousedown",Rm),tc(xn,Rt,"pointerup,touchend,mouseup",Pm),_f=ze.utils.checkPrefix("transform"),hc.push(_f),lo=Un(),dc=ze.delayedCall(.2,br).pause(),co=[Rt,"visibilitychange",function(){var u=lt.innerWidth,d=lt.innerHeight;Rt.hidden?(wm=u,Em=d):(wm!==u||Em!==d)&&Ma()},Rt,"DOMContentLoaded",br,lt,"load",br,lt,"resize",Ma],ec(xn),at.forEach(function(u){return u.enable(0,1)}),l=0;l<rt.length;l+=3)nc(vn,rt[l],rt[l+1]),nc(vn,rt[l],rt[l+2])}else if(Rt){var c=function u(){s.enable(),Rt.removeEventListener("DOMContentLoaded",u)};Rt.addEventListener("DOMContentLoaded",c)}}},s.config=function(n){"limitCallbacks"in n&&(ff=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(Ql)||(Ql=i)&&setInterval(Dm,i),"ignoreMobileResize"in n&&(vf=s.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(ec(vn)||ec(xn,n.autoRefreshEvents||"none"),Gm=(n.autoRefreshEvents+"").indexOf("resize")===-1)},s.scrollerProxy=function(n,i){var r=Zn(n),o=rt.indexOf(r),a=Ar(r);~o&&rt.splice(o,a?6:2),i&&(a?Oi.unshift(lt,i,At,i,di,i):Oi.unshift(r,i))},s.clearMatchMedia=function(n){at.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},s.isInViewport=function(n,i,r){var o=(fi(n)?Zn(n):n).getBoundingClientRect(),a=o[r?Tr:wr]*i||0;return r?o.right-a>0&&o.left+a<lt.innerWidth:o.bottom-a>0&&o.top+a<lt.innerHeight},s.positionInViewport=function(n,i,r){fi(n)&&(n=Zn(n));var o=n.getBoundingClientRect(),a=o[r?Tr:wr],l=i==null?a/2:i in mc?mc[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return r?(o.left+l)/lt.innerWidth:(o.top+l)/lt.innerHeight},s.killAll=function(n){if(at.slice(0).forEach(function(r){return r.vars.id!=="ScrollSmoother"&&r.kill()}),n!==!0){var i=Cr.killAll||[];Cr={},i.forEach(function(r){return r()})}},s})();Ke.version="3.15.1";Ke.saveStyles=function(s){return s?Ra(s).forEach(function(e){if(e&&e.style){var t=hi.indexOf(e);t>=0&&hi.splice(t,5),hi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),ze.core.getCache(e),xf())}}):hi};Ke.revert=function(s,e){return If(!s,e)};Ke.create=function(s,e){return new Ke(s,e)};Ke.refresh=function(s){return s?Ma(!0):(lo||Ke.register())&&br(!0)};Ke.update=function(s){return++rt.cache&&ms(s===!0?2:0)};Ke.clearScrollMemory=ng;Ke.maxScroll=function(s,e){return Ji(s,e?Nn:ln)};Ke.getScrollFunc=function(s,e){return fs(Zn(s),e?Nn:ln)};Ke.getById=function(s){return Sf[s]};Ke.getAll=function(){return at.filter(function(s){return s.vars.id!=="ScrollSmoother"})};Ke.isScrolling=function(){return!!Pi};Ke.snapDirectional=Pf;Ke.addEventListener=function(s,e){var t=Cr[s]||(Cr[s]=[]);~t.indexOf(e)||t.push(e)};Ke.removeEventListener=function(s,e){var t=Cr[s],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};Ke.batch=function(s,e){var t=[],n={},i=e.interval||.016,r=e.batchMax||1e9,o=function(c,u){var d=[],f=[],h=ze.delayedCall(i,function(){u(d,f),d=[],f=[]}).pause();return function(p){d.length||h.restart(!0),d.push(p.trigger),f.push(p),r<=d.length&&h.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&On(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return On(r)&&(r=r(),xn(Ke,"refresh",function(){return r=e.batchMax()})),Ra(s).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(Ke.create(c))}),t};zm=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},gf=function s(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(nn.isTouch?" pinch-zoom":""):"none",e===di&&s(At,t)},ac={auto:1,scroll:1},ry=function(e){var t=e.event,n=e.target,i=e.axis,r=(t.changedTouches?t.changedTouches[0]:t).target,o=r._gsap||ze.core.getCache(r),a=Un(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;r&&r!==At&&(r.scrollHeight<=r.clientHeight&&r.scrollWidth<=r.clientWidth||!(ac[(l=Ri(r)).overflowY]||ac[l.overflowX]));)r=r.parentNode;o._isScroll=r&&r!==n&&!Ar(r)&&(ac[(l=Ri(r)).overflowY]||ac[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},rg=function(e,t,n,i){return nn.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&ry,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&xn(Rt,nn.eventTypes[0],Hm,!1,!0)},onDisable:function(){return vn(Rt,nn.eventTypes[0],Hm,!0)}})},oy=/(input|label|select|textarea)/i,Hm=function(e){var t=oy.test(e.target.tagName);(t||km)&&(e._gsapAllow=!0,km=t)},ay=function(e){Mr(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,r=t.allowNestedScroll,o=t.onRelease,a,l,c=Zn(e.target)||di,u=ze.core.globals().ScrollSmoother,d=u&&u.get(),f=Gs&&(e.content&&Zn(e.content)||d&&e.content!==!1&&!d.smooth()&&d.content()),h=fs(c,ln),p=fs(c,Nn),_=1,m=(nn.isTouch&&lt.visualViewport?lt.visualViewport.scale*lt.visualViewport.width:lt.outerWidth)/lt.innerWidth,g=0,x=On(i)?function(){return i(a)}:function(){return i||2.8},M,y,T=rg(c,e.type,!0,r),w=function(){return y=!1},v=Zi,b=Zi,I=function(){l=Ji(c,ln),b=ba(Gs?1:0,l),n&&(v=ba(0,Ji(c,Nn))),M=Er},C=function(){f._gsap.y=ya(parseFloat(f._gsap.y)+h.offset)+"px",f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(f._gsap.y)+", 0, 1)",h.offset=h.cacheID=0},N=function(){if(y){requestAnimationFrame(w);var re=ya(a.deltaY/2),Y=b(h.v-re);if(f&&Y!==h.v+h.offset){h.offset=Y-h.v;var R=ya((parseFloat(f&&f._gsap.y)||0)-h.offset);f.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+R+", 0, 1)",f._gsap.y=R+"px",h.cacheID=rt.cache,ms()}return!0}h.offset&&C(),y=!0},F,G,D,W,Z=function(){I(),F.isActive()&&F.vars.scrollY>l&&(h()>l?F.progress(1)&&h(l):F.resetTo("scrollY",l))};return f&&ze.set(f,{y:"+=0"}),e.ignoreCheck=function(B){return Gs&&B.type==="touchmove"&&N(B)||_>1.05&&B.type!=="touchstart"||a.isGesturing||B.touches&&B.touches.length>1},e.onPress=function(){y=!1;var B=_;_=ya((lt.visualViewport&&lt.visualViewport.scale||1)/m),F.pause(),B!==_&&gf(c,_>1.01?!0:n?!1:"x"),G=p(),D=h(),I(),M=Er},e.onRelease=e.onGestureStart=function(B,re){if(h.offset&&C(),!re)W.restart(!0);else{rt.cache++;var Y=x(),R,j;n&&(R=p(),j=R+Y*.05*-B.velocityX/.227,Y*=zm(p,R,j,Ji(c,Nn)),F.vars.scrollX=v(j)),R=h(),j=R+Y*.05*-B.velocityY/.227,Y*=zm(h,R,j,Ji(c,ln)),F.vars.scrollY=b(j),F.invalidate().duration(Y).play(.01),(Gs&&F.vars.scrollY>=l||R>=l-1)&&ze.to({},{onUpdate:Z,duration:Y})}o&&o(B)},e.onWheel=function(){F._ts&&F.pause(),Un()-g>1e3&&(M=0,g=Un())},e.onChange=function(B,re,Y,R,j){if(Er!==M&&I(),re&&n&&p(v(R[2]===re?G+(B.startX-B.x):p()+re-R[1])),Y){h.offset&&C();var me=j[2]===Y,Le=me?D+B.startY-B.y:h()+Y-j[1],ee=b(Le);me&&Le!==ee&&(D+=ee-Le),h(ee)}(Y||re)&&ms()},e.onEnable=function(){gf(c,n?!1:"x"),Ke.addEventListener("refresh",Z),xn(lt,"resize",Z),h.smooth&&(h.target.style.scrollBehavior="auto",h.smooth=p.smooth=!1),T.enable()},e.onDisable=function(){gf(c,!0),vn(lt,"resize",Z),Ke.removeEventListener("refresh",Z),T.kill()},e.lockAxis=e.lockAxis!==!1,a=new nn(e),a.iOS=Gs,Gs&&!h()&&h(1),Gs&&ze.ticker.add(Zi),W=a._dc,F=ze.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:sg(h,h(),function(){return F.pause()})},onUpdate:ms,onComplete:W.vars.onComplete}),a};Ke.sort=function(s){if(On(s))return at.sort(s);var e=lt.pageYOffset||0;return Ke.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+lt.innerHeight}),at.sort(s||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};Ke.observe=function(s){return new nn(s)};Ke.normalizeScroll=function(s){if(typeof s>"u")return Jn;if(s===!0&&Jn)return Jn.enable();if(s===!1){Jn&&Jn.kill(),Jn=s;return}var e=s instanceof nn?s:ay(s);return Jn&&Jn.target===e.target&&Jn.kill(),Ar(e.target)&&(Jn=e),e};Ke.core={_getVelocityProp:Kl,_inputObserver:rg,_scrollers:rt,_proxies:Oi,bridge:{ss:function(){Pi||Rr("scrollStart"),Pi=Un()},ref:function(){return Fn}}};Ym()&&ze.registerPlugin(Ke)});function ug(s,e,t){return Math.max(s,Math.min(e,t))}function ly(s,e,t){return(1-t)*s+t*e}function cy(s,e,t,n){return ly(s,e,1-Math.exp(-t*n))}function uy(s,e){return(s%e+e)%e}function dy(s,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,s.apply(this,n)},e)}}function lg(s,e){return s===1?my:s===2?e:1}var ag,hy,fy,py,hg,my,Xs,gy,cg,Ia,fg,pg=zt(()=>{ag="1.3.30";hy=.05,fy=class{constructor(){Ue(this,"isRunning",!1);Ue(this,"value",0);Ue(this,"from",0);Ue(this,"to",0);Ue(this,"currentTime",0);Ue(this,"lerp");Ue(this,"duration");Ue(this,"easing");Ue(this,"onUpdate")}advance(s){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=s;let t=ug(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=cy(this.value,this.to,this.lerp*60,s),Math.abs(this.to-this.value)<hy&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(s,e,{lerp:t,duration:n,easing:i,onStart:r,onUpdate:o}){this.from=this.value=s,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=o}};py=class{constructor(s,e,{autoResize:t=!0,debounce:n=250}={}){Ue(this,"wrapper");Ue(this,"content");Ue(this,"width",0);Ue(this,"height",0);Ue(this,"scrollHeight",0);Ue(this,"scrollWidth",0);Ue(this,"debouncedResize");Ue(this,"wrapperResizeObserver");Ue(this,"contentResizeObserver");Ue(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ue(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ue(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=s,this.content=e,t&&(this.debouncedResize=dy(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},hg=class{constructor(){Ue(this,"events",{})}emit(s,...e){let t=this.events[s]||[];for(let n=0,i=t.length;n<i;n++)t[n]?.(...e)}on(s,e){return this.events[s]?this.events[s].push(e):this.events[s]=[e],()=>{this.events[s]=this.events[s]?.filter(t=>e!==t)}}off(s,e){this.events[s]=this.events[s]?.filter(t=>e!==t)}destroy(){this.events={}}},my=100/6,Xs={passive:!1};gy=class{constructor(s,e={wheelMultiplier:1,touchMultiplier:1}){Ue(this,"element");Ue(this,"options");Ue(this,"touchStart",{x:0,y:0});Ue(this,"lastDelta",{x:0,y:0});Ue(this,"window",{width:0,height:0});Ue(this,"emitter",new hg);Ue(this,"onTouchStart",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:s})});Ue(this,"onTouchMove",s=>{let{clientX:e,clientY:t}=s.targetTouches?s.targetTouches[0]:s,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:s})});Ue(this,"onTouchEnd",s=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:s})});Ue(this,"onWheel",s=>{let{deltaX:e,deltaY:t,deltaMode:n}=s,i=lg(n,this.window.width),r=lg(n,this.window.height);e*=i,t*=r,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:s})});Ue(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=s,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Xs),this.element.addEventListener("touchstart",this.onTouchStart,Xs),this.element.addEventListener("touchmove",this.onTouchMove,Xs),this.element.addEventListener("touchend",this.onTouchEnd,Xs)}on(s,e){return this.emitter.on(s,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Xs),this.element.removeEventListener("touchstart",this.onTouchStart,Xs),this.element.removeEventListener("touchmove",this.onTouchMove,Xs),this.element.removeEventListener("touchend",this.onTouchEnd,Xs)}},cg=s=>Math.min(1,1.001-2**(-10*s)),Ia=new WeakMap,fg=class dg{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:r=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:h=f==="horizontal"?"both":"vertical",touchMultiplier:p=1,wheelMultiplier:_=1,autoResize:m=!0,prevent:g,virtualScroll:x,overscroll:M=!0,autoRaf:y=!1,anchors:T=!1,autoToggle:w=!1,allowNestedScroll:v=!1,__experimental__naiveDimensions:b=!1,naiveDimensions:I=b,stopInertiaOnNavigate:C=!1,respectReducedMotion:N=!0}={}){Ue(this,"_isScrolling",!1);Ue(this,"_isStopped",!1);Ue(this,"_isLocked",!1);Ue(this,"_isManuallyLocked",!1);Ue(this,"_preventNextNativeScrollEvent",!1);Ue(this,"_resetVelocityTimeout",null);Ue(this,"_rafId",null);Ue(this,"_isDraggingSelection",!1);Ue(this,"nestedInstances",new Set);Ue(this,"_nestedSweepFrame",0);Ue(this,"_adopter",null);Ue(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ue(this,"isTouching");Ue(this,"isIos");Ue(this,"time",0);Ue(this,"userData",{});Ue(this,"lastVelocity",0);Ue(this,"velocity",0);Ue(this,"direction",0);Ue(this,"options");Ue(this,"targetScroll");Ue(this,"animatedScroll");Ue(this,"animate",new fy);Ue(this,"emitter",new hg);Ue(this,"dimensions");Ue(this,"virtualScroll");Ue(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ue(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ue(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ue(this,"onClick",e=>{let t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){let i=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(i){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.internalReset();return}});Ue(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ue(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let r=i.type.includes("touch"),o=i.type.includes("wheel");if(r&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";let a=t===0&&n===0;if(this.options.syncTouch&&r&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;let u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let d=i.composedPath();d=d.slice(0,d.indexOf(this.rootElement));let f=this.options.prevent,h=y=>typeof f=="function"&&f?.(y)||y.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&y.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&y.hasAttribute?.("data-lenis-prevent-horizontal")||r&&y.hasAttribute?.("data-lenis-prevent-touch")||o&&y.hasAttribute?.("data-lenis-prevent-wheel"),p=d.find(y=>y instanceof HTMLElement&&(h(y)||this.options.allowNestedScroll&&this.hasNestedScroll(y,{deltaX:t,deltaY:n})));if(p){c&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!d.slice(d.indexOf(p)).some(y=>y instanceof HTMLElement&&h(y))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(l)return;let _=this.options.syncTouch&&r||this.options.smoothWheel&&o,m=!_&&i.type==="touchmove"&&!i.cancelable;if(this.isStopped||this.isLocked&&!m){i.cancelable&&i.preventDefault();return}if(!_){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let g=n;this.options.gestureOrientation==="both"?g=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(g=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?g:n)>0||this.animatedScroll===this.limit&&(this._adopter?g:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let x=r&&this.options.syncTouch,M=r&&i.type==="touchend";M&&(g=Math.sign(g)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+g,{programmatic:!1,...x?{lerp:M?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ue(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ue(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=ag,window.lenis||(window.lenis={}),window.lenis.version=ag,f==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=cg:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:r,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:d,gestureOrientation:h,orientation:f,touchMultiplier:p,wheelMultiplier:_,autoResize:m,prevent:g,virtualScroll:x,overscroll:M,autoRaf:y,anchors:T,autoToggle:w,allowNestedScroll:v,naiveDimensions:I,stopInertiaOnNavigate:C,respectReducedMotion:N},this.dimensions=new py(e,t,{autoResize:m}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new gy(n,{touchMultiplier:p,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),Ia.set(this.rootElement,this)}static get(e){return Ia.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),Ia.get(this.rootElement)===this&&Ia.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;let r=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:r=!0,lerp:o=r?this.options.lerp:void 0,duration:a=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:d=!1,userData:f}={}){if(this.prefersReducedMotion&&(r?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!d)return;let h=e,p=t;if(typeof h=="string"&&["top","left","start","#"].includes(h))h=0;else if(typeof h=="string"&&["bottom","right","end"].includes(h))h=this.limit;else{let _=null;if(typeof h=="string"?(_=h.startsWith("#")?document.getElementById(h.slice(1)):document.querySelector(h),_||(h==="#top"?h=0:console.warn("Lenis: Target not found",h))):h instanceof Element&&(_=h),_){if(this.options.wrapper!==window){let T=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?T.left:T.top}let m=_.getBoundingClientRect(),g=getComputedStyle(_),x=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),M=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);h=(this.isHorizontal?m.left:m.top)+this.animatedScroll-(Number.isNaN(x)?0:x)-(Number.isNaN(y)?0:y)}}if(typeof h=="number"){if(h+=p,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=h-this.animatedScroll;_>this.limit/2?h-=this.limit:_<-this.limit/2&&(h+=this.limit)}}else h=ug(0,h,this.limit);if(h===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=f??{},n){this.animatedScroll=this.targetScroll=h,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=h),typeof a=="number"&&typeof l!="function"?l=cg:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,h,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,m)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),m||this.emit(),m&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(Ia.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!r?"horizontal":"vertical",a=window.lenis?.horizontal,l=new dg({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let i=Date.now();e._lenis||(e._lenis={});let r=e._lenis,o,a,l,c,u,d,f,h,p,_;if(i-(r.time??0)>2e3){r.time=Date.now();let v=window.getComputedStyle(e);if(r.computedStyle=v,o=["auto","overlay","scroll"].includes(v.overflowX),a=["auto","overlay","scroll"].includes(v.overflowY),u=["auto"].includes(v.overscrollBehaviorX),d=["auto"].includes(v.overscrollBehaviorY),r.hasOverflowX=o,r.hasOverflowY=a,!(o||a))return!1;f=e.scrollWidth,h=e.scrollHeight,p=e.clientWidth,_=e.clientHeight,l=f>p,c=h>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=f,r.scrollHeight=h,r.clientWidth=p,r.clientHeight=_,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=d}else l=r.isScrollableX,c=r.isScrollableY,o=r.hasOverflowX,a=r.hasOverflowY,f=r.scrollWidth,h=r.scrollHeight,p=r.clientWidth,_=r.clientHeight,u=r.hasOverscrollBehaviorX,d=r.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;let m=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",g,x,M,y,T,w;if(m==="horizontal")g=Math.round(e.scrollLeft),x=f-p,M=t,y=o,T=l,w=u;else if(m==="vertical")g=Math.round(e.scrollTop),x=h-_,M=n,y=a,T=c,w=d;else return!1;return!w&&(g>=x||g<=0)?!0:(M>0?g<x:g>0)&&y&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?uy(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}}});function _y(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function vy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Wa(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function S0(){let s=Wa("canvas");return s.style.display="block",s}function Dd(...s){let e="THREE."+s.shift();Ro?Ro("log",e,...s):console.log(e,...s)}function M0(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function $e(...s){s=M0(s);let e="THREE."+s.shift();if(Ro)Ro("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function Qe(...s){s=M0(s);let e="THREE."+s.shift();if(Ro)Ro("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function Oa(...s){let e=s.join(" ");e in mg||(mg[e]=!0,$e(...s))}function b0(s,e,t){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Ho(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Bn[s&255]+Bn[s>>8&255]+Bn[s>>16&255]+Bn[s>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]).toLowerCase()}function pt(s,e,t){return Math.max(e,Math.min(t,s))}function Nd(s,e){return(s%e+e)%e}function xy(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function yy(s,e,t){return s!==e?(t-s)/(e-s):0}function za(s,e,t){return(1-t)*s+t*e}function Sy(s,e,t,n){return za(s,e,1-Math.exp(-t*n))}function My(s,e=1){return e-Math.abs(Nd(s,e*2)-e)}function by(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Ty(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function wy(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Ey(s,e){return s+Math.random()*(e-s)}function Ay(s){return s*(.5-Math.random())}function Cy(s){s!==void 0&&(gg=s);let e=gg+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Ry(s){return s*Ba}function Py(s){return s*Po}function Iy(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Ly(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Fd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Dy(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),d=r((e-n)/2),f=o((e-n)/2),h=r((n-e)/2),p=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*d,l*f,a*c);break;case"YZY":s.set(l*f,a*u,l*d,a*c);break;case"ZXZ":s.set(l*d,l*f,a*u,a*c);break;case"XZX":s.set(a*u,l*p,l*h,a*c);break;case"YXY":s.set(l*h,a*u,l*p,a*c);break;case"ZYZ":s.set(l*p,l*h,a*u,a*c);break;default:$e("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ud(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function w0(s,e){if(e.constructor===Float32Array)return s;let t=Ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function E0(s,e){if(e.constructor===Float32Array)return s;let t=Ud(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}function Ny(){let s={enabled:!0,workingColorSpace:Ha,spaces:{},convert:function(i,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===Ct&&(i.r=Ms(i.r),i.g=Ms(i.g),i.b=Ms(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Ct&&(i.r=Ao(i.r),i.g=Ao(i.g),i.b=Ao(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Mi?Va:this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Ha]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:vg,fromXYZ:xg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jn},outputColorSpaceConfig:{drawingBufferColorSpace:jn}},[jn]:{primaries:e,whitePoint:n,transfer:Ct,toXYZ:vg,fromXYZ:xg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jn}}}),s}function Ms(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ao(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}function Nf(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?jc.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}function Of(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function Xf(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ir.fromArray(s,r);let a=i.x*Math.abs(Ir.x)+i.y*Math.abs(Ir.y)+i.z*Math.abs(Ir.z),l=e.dot(Ir),c=t.dot(Ir),u=n.dot(Ir);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}function Jy(s,e,t,n,i,r,o,a){let l;if(e.side===Mn?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===rr,a),l===null)return null;Ic.copy(a),Ic.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Ic);return c<t.near||c>t.far?null:{distance:c,point:Ic.clone(),object:s}}function Lc(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ac),s.getVertexPosition(l,Cc),s.getVertexPosition(c,Rc);let u=Jy(s,e,t,n,Ac,Cc,Rc,Pg);if(u){let d=new X;Ks.getBarycoord(Pg,Ac,Cc,Rc,d),i&&(u.uv=Ks.getInterpolatedAttribute(i,a,l,c,d,new Xe)),r&&(u.uv1=Ks.getInterpolatedAttribute(r,a,l,c,d,new Xe)),o&&(u.normal=Ks.getInterpolatedAttribute(o,a,l,c,d,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new X,materialIndex:0};Ks.getNormal(Ac,Cc,Rc,f.normal),u.face=f,u.barycoord=d}return u}function Dg(s,e,t,n,i,r,o){let a=td.distanceSqToPoint(s);if(a<t){let l=new X;td.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Qy(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=C0(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=iS(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let u=a,d=l;for(let f=t;f<i;f+=t){let h=s[f],p=s[f+1];h<a&&(a=h),p<l&&(l=p),h>u&&(u=h),p>d&&(d=p)}c=Math.max(u-a,d-l),c=c!==0?32767/c:0}return el(r,o,t,a,l,c,0),o}function C0(s,e,t,n,i){let r;if(i===pS(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=Ng(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Ng(o/n|0,s[o],s[o+1],r);return r&&Fo(r,r.next)&&(nl(r),r=r.next),r}function Or(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Fo(t,t.next)||Zt(t.prev,t,t.next)===0)){if(nl(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function el(s,e,t,n,i,r,o){if(!s)return;!o&&r&&lS(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?eS(s,n,i,r):jy(s)){e.push(l.i,s.i,c.i),nl(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=tS(Or(s),e),el(s,e,t,n,i,r,2)):o===2&&nS(s,e,t,n,i,r):el(Or(s),e,t,n,i,r,1);break}}}function jy(s){let e=s.prev,t=s,n=s.next;if(Zt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=Math.min(i,r,o),d=Math.min(a,l,c),f=Math.max(i,r,o),h=Math.max(a,l,c),p=n.next;for(;p!==e;){if(p.x>=u&&p.x<=f&&p.y>=d&&p.y<=h&&Ua(i,a,r,l,o,c,p.x,p.y)&&Zt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function eS(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Zt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,d=r.y,f=o.y,h=Math.min(a,l,c),p=Math.min(u,d,f),_=Math.max(a,l,c),m=Math.max(u,d,f),g=nd(h,p,e,t,n),x=nd(_,m,e,t,n),M=s.prevZ,y=s.nextZ;for(;M&&M.z>=g&&y&&y.z<=x;){if(M.x>=h&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Ua(a,u,l,d,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=h&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Ua(a,u,l,d,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=g;){if(M.x>=h&&M.x<=_&&M.y>=p&&M.y<=m&&M!==i&&M!==o&&Ua(a,u,l,d,c,f,M.x,M.y)&&Zt(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=h&&y.x<=_&&y.y>=p&&y.y<=m&&y!==i&&y!==o&&Ua(a,u,l,d,c,f,y.x,y.y)&&Zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tS(s,e){let t=s;do{let n=t.prev,i=t.next.next;!Fo(n,i)&&P0(n,t,t.next,i)&&tl(n,i)&&tl(i,n)&&(e.push(n.i,t.i,i.i),nl(t),nl(t.next),t=s=i),t=t.next}while(t!==s);return Or(t)}function nS(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&hS(o,a)){let l=I0(o,a);o=Or(o,o.next),l=Or(l,l.next),el(o,e,t,n,i,r,0),el(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function iS(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=C0(s,a,l,n,!1);c===c.next&&(c.steiner=!0),i.push(uS(c))}i.sort(sS);for(let r=0;r<i.length;r++)t=rS(i[r],t);return t}function sS(s,e){let t=s.x-e.x;if(t===0&&(t=s.y-e.y,t===0)){let n=(s.next.y-s.y)/(s.next.x-s.x),i=(e.next.y-e.y)/(e.next.x-e.x);t=n-i}return t}function rS(s,e){let t=oS(s,e);if(!t)return e;let n=I0(t,s);return Or(n,n.next),Or(t,t.next)}function oS(s,e){let t=e,n=s.x,i=s.y,r=-1/0,o;if(Fo(s,t))return t;do{if(Fo(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let d=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=n&&d>r&&(r=d,o=t.x<t.next.x?t:t.next,d===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&R0(i<c?n:r,i,l,c,i<c?r:n,i,t.x,t.y)){let d=Math.abs(i-t.y)/(n-t.x);tl(t,s)&&(d<u||d===u&&(t.x>o.x||t.x===o.x&&aS(o,t)))&&(o=t,u=d)}t=t.next}while(t!==a);return o}function aS(s,e){return Zt(s.prev,s,e.prev)<0&&Zt(e.next,s,s.next)<0}function lS(s,e,t,n){let i=s;do i.z===0&&(i.z=nd(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,cS(i)}function cS(s){let e,t=1;do{let n=s,i;s=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(i=n,n=n.nextZ,a--):(i=o,o=o.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;n=o}r.nextZ=null,t*=2}while(e>1);return s}function nd(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function uS(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function R0(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ua(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&R0(s,e,t,n,i,r,o,a)}function hS(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!fS(s,e)&&(tl(s,e)&&tl(e,s)&&dS(s,e)&&(Zt(s.prev,s,e.prev)||Zt(s,e.prev,e))||Fo(s,e)&&Zt(s.prev,s,s.next)>0&&Zt(e.prev,e,e.next)>0)}function Zt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Fo(s,e){return s.x===e.x&&s.y===e.y}function P0(s,e,t,n){let i=Oc(Zt(s,e,t)),r=Oc(Zt(s,e,n)),o=Oc(Zt(t,n,s)),a=Oc(Zt(t,n,e));return!!(i!==r&&o!==a||i===0&&Uc(s,t,e)||r===0&&Uc(s,n,e)||o===0&&Uc(t,s,n)||a===0&&Uc(t,e,n))}function Uc(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Oc(s){return s>0?1:s<0?-1:0}function fS(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&P0(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function tl(s,e){return Zt(s.prev,s,s.next)<0?Zt(s,e,s.next)>=0&&Zt(s,s.prev,e)>=0:Zt(s,e,s.prev)<0||Zt(s,s.next,e)<0}function dS(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function I0(s,e){let t=id(s.i,s.x,s.y),n=id(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Ng(s,e,t,n){let i=id(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function nl(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function id(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pS(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}function Fg(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Ug(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}function Hr(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(Og(i))i.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(Og(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Vn(s){let e={};for(let t=0;t<s.length;t++){let n=Hr(s[t]);for(let i in n)e[i]=n[i]}return e}function Og(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function mS(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Od(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}function To(s,e){return!s||s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Bc(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}function L0(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function vS(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function xS(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=L0(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=vS(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Bg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function zg(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}function yS(){this._document.hidden===!1&&this.reset()}function kd(s,e,t,n){let i=RS(n);switch(t){case wd:return s*e;case Ad:return s*e/i.components*i.byteLength;case Eu:return s*e/i.components*i.byteLength;case ar:return s*e*2/i.components*i.byteLength;case Au:return s*e*2/i.components*i.byteLength;case Ed:return s*e*3/i.components*i.byteLength;case Gi:return s*e*4/i.components*i.byteLength;case Cu:return s*e*4/i.components*i.byteLength;case ul:case hl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case fl:case dl:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case Pu:case Lu:return Math.max(s,16)*Math.max(e,8)/4;case Ru:case Iu:return Math.max(s,8)*Math.max(e,8)/2;case Du:case Nu:case Uu:case Ou:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Fu:case pl:case Bu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case zu:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case ku:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Hu:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Vu:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Gu:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case Wu:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case Xu:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case qu:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case Yu:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case $u:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case Zu:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case Ku:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case Qu:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case ju:case eh:case th:return Math.ceil(s/4)*Math.ceil(e/4)*16;case nh:case ih:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ml:case sh:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function RS(s){switch(s){case Si:case Sd:return{byteLength:1,components:1};case ko:case Md:case on:return{byteLength:2,components:1};case Tu:case wu:return{byteLength:2,components:4};case Hi:case bu:case Vi:return{byteLength:4,components:1};case bd:case Td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}var Vg,ad,Gg,al,Wg,Bo,rr,Mn,yi,Es,or,ll,ld,cd,Xg,Br,qg,Yg,$g,Zg,Jg,Kg,Qg,jg,ud,hd,e0,t0,n0,i0,s0,r0,o0,a0,l0,Gc,Wc,Xc,Co,qc,Yc,$c,Zc,fd,c0,u0,ts,dd,pd,md,gd,_d,vd,xd,yd,zr,zo,yu,Su,Jc,Qi,Kc,Sn,h0,cl,An,Mu,As,Si,Sd,Md,ko,bu,Hi,Vi,on,Tu,wu,kr,bd,Td,wd,Ed,Gi,bs,Cs,Ad,Eu,ar,Au,Cu,ul,hl,fl,dl,Ru,Pu,Iu,Lu,Du,Nu,Fu,Uu,Ou,pl,Bu,zu,ku,Hu,Vu,Gu,Wu,Xu,qu,Yu,$u,Zu,Ju,Ku,Qu,ju,eh,th,nh,ih,ml,sh,ka,Qc,Hc,Kf,Qf,jf,ed,f0,Cd,d0,Mi,jn,Ha,Va,Ct,Vc,p0,m0,g0,_0,Rd,v0,x0,Pd,Id,y0,Ld,Li,Ga,mg,Ro,T0,ji,Bn,gg,Ba,Po,gl,Hd,Xe,es,Vd,X,Lf,_g,Gd,et,Df,vg,xg,dt,po,jc,Fy,Io,Uy,Ff,Cn,Wd,Ht,eu,Jt,Xa,tu,xu,kt,mo,Bi,Oy,By,qs,_c,pi,yg,Sg,Qs,qa,zy,Mg,go,gs,vc,La,ky,Hy,bg,Tg,wg,Eg,Vy,_o,Uf,vi,Ss,Gy,Lo,A0,Ys,xc,qe,zn,Nr,zi,_s,Bf,vs,vo,xo,Ag,zf,kf,Hf,Vf,Gf,Wf,Ks,js,xs,ki,yc,yo,So,Mo,$s,Zs,Pr,Da,Sc,Mc,Ir,un,bc,Wy,_i,Ya,$a,Dt,Xy,Na,qf,Fr,qy,Ii,Yf,bo,mi,Fa,yn,Hn,$f,Yy,$y,gi,Zy,er,ys,Zf,Tc,wc,Za,Ts,Cg,Lr,Ec,Rg,Ac,Cc,Rc,Jf,Pc,Pg,Ic,Pt,nu,Dr,Ky,Dc,Ur,Ig,iu,su,Lg,td,Nc,Fc,Ja,Ka,Do,ws,Qa,ja,No,sd,il,Di,Uo,Rs,gS,_S,bt,ru,ou,au,tr,lu,cu,uu,hu,xi,nr,fu,du,pu,sl,ir,mu,gu,D0,_u,zc,kc,Ki,rl,Js,kg,Hg,kn,sr,wo,Eo,Oo,vu,ol,Bd,SS,zd,MS,bS,TS,wS,ES,AS,CS,rd,Vt,TE,Xd,od,qd=zt(()=>{Vg=0,ad=1,Gg=2,al=1,Wg=2,Bo=3,rr=0,Mn=1,yi=2,Es=0,or=1,ll=2,ld=3,cd=4,Xg=5,Br=100,qg=101,Yg=102,$g=103,Zg=104,Jg=200,Kg=201,Qg=202,jg=203,ud=204,hd=205,e0=206,t0=207,n0=208,i0=209,s0=210,r0=211,o0=212,a0=213,l0=214,Gc=0,Wc=1,Xc=2,Co=3,qc=4,Yc=5,$c=6,Zc=7,fd=0,c0=1,u0=2,ts=0,dd=1,pd=2,md=3,gd=4,_d=5,vd=6,xd=7,yd=300,zr=301,zo=302,yu=303,Su=304,Jc=1e3,Qi=1001,Kc=1002,Sn=1003,h0=1004,cl=1005,An=1006,Mu=1007,As=1008,Si=1009,Sd=1010,Md=1011,ko=1012,bu=1013,Hi=1014,Vi=1015,on=1016,Tu=1017,wu=1018,kr=1020,bd=35902,Td=35899,wd=1021,Ed=1022,Gi=1023,bs=1026,Cs=1027,Ad=1028,Eu=1029,ar=1030,Au=1031,Cu=1033,ul=33776,hl=33777,fl=33778,dl=33779,Ru=35840,Pu=35841,Iu=35842,Lu=35843,Du=36196,Nu=37492,Fu=37496,Uu=37488,Ou=37489,pl=37490,Bu=37491,zu=37808,ku=37809,Hu=37810,Vu=37811,Gu=37812,Wu=37813,Xu=37814,qu=37815,Yu=37816,$u=37817,Zu=37818,Ju=37819,Ku=37820,Qu=37821,ju=36492,eh=36494,th=36495,nh=36283,ih=36284,ml=36285,sh=36286,ka=2300,Qc=2301,Hc=2302,Kf=2303,Qf=2400,jf=2401,ed=2402,f0=3200,Cd=0,d0=1,Mi="",jn="srgb",Ha="srgb-linear",Va="linear",Ct="srgb",Vc=7680,p0=519,m0=512,g0=513,_0=514,Rd=515,v0=516,x0=517,Pd=518,Id=519,y0=35044,Ld="300 es",Li=2e3,Ga=2001;mg={},Ro=null;T0={[Gc]:Gc,[Xc]:$c,[qc]:qc,[Co]:Yc,[Wc]:Wc,[$c]:Xc,[Zc]:Zc,[Yc]:Co},ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],gg=1234567,Ba=Math.PI/180,Po=180/Math.PI;gl={DEG2RAD:Ba,RAD2DEG:Po,generateUUID:Ho,clamp:pt,euclideanModulo:Nd,mapLinear:xy,inverseLerp:yy,lerp:za,damp:Sy,pingpong:My,smoothstep:by,smootherstep:Ty,randInt:wy,randFloat:Ey,randFloatSpread:Ay,seededRandom:Cy,degToRad:Ry,radToDeg:Py,isPowerOfTwo:Iy,ceilPowerOfTwo:Ly,floorPowerOfTwo:Fd,setQuaternionFromProperEuler:Dy,normalize:E0,denormalize:w0},Hd=class Hd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Hd.prototype.isVector2=!0;Xe=Hd,es=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],d=n[i+3],f=r[o+0],h=r[o+1],p=r[o+2],_=r[o+3];if(d!==_||l!==f||c!==h||u!==p){let m=l*f+c*h+u*p+d*_;m<0&&(f=-f,h=-h,p=-p,_=-_,m=-m);let g=1-a;if(m<.9995){let x=Math.acos(m),M=Math.sin(x);g=Math.sin(g*x)/M,a=Math.sin(a*x)/M,l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a}else{l=l*g+f*a,c=c*g+h*a,u=u*g+p*a,d=d*g+_*a;let x=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=x,c*=x,u*=x,d*=x}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],d=r[o],f=r[o+1],h=r[o+2],p=r[o+3];return e[t]=a*p+u*d+l*h-c*f,e[t+1]=l*p+u*f+c*d-a*h,e[t+2]=c*p+u*h+a*f-l*d,e[t+3]=u*p-a*d-l*f-c*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),d=a(r/2),f=l(n/2),h=l(i/2),p=l(r/2);switch(o){case"XYZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"YXZ":this._x=f*u*d+c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"ZXY":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d-f*h*p;break;case"ZYX":this._x=f*u*d-c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d+f*h*p;break;case"YZX":this._x=f*u*d+c*h*p,this._y=c*h*d+f*u*p,this._z=c*u*p-f*h*d,this._w=c*u*d-f*h*p;break;case"XZY":this._x=f*u*d-c*h*p,this._y=c*h*d-f*u*p,this._z=c*u*p+f*h*d,this._w=c*u*d+f*h*p;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],d=t[10],f=n+a+d;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(u-l)*h,this._y=(r-c)*h,this._z=(o-i)*h}else if(n>a&&n>d){let h=2*Math.sqrt(1+n-a-d);this._w=(u-l)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(r+c)/h}else if(a>d){let h=2*Math.sqrt(1+a-n-d);this._w=(r-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+d-n-a);this._w=(o-i)/h,this._x=(r+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Vd=class Vd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_g.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_g.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),d=2*(r*n-o*t);return this.x=t+l*c+o*d-a*u,this.y=n+l*u+a*c-r*d,this.z=i+l*d+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lf.copy(this).projectOnVector(e),this.sub(Lf)}reflect(e){return this.sub(Lf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vd.prototype.isVector3=!0;X=Vd,Lf=new X,_g=new es,Gd=class Gd{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],d=n[7],f=n[2],h=n[5],p=n[8],_=i[0],m=i[3],g=i[6],x=i[1],M=i[4],y=i[7],T=i[2],w=i[5],v=i[8];return r[0]=o*_+a*x+l*T,r[3]=o*m+a*M+l*w,r[6]=o*g+a*y+l*v,r[1]=c*_+u*x+d*T,r[4]=c*m+u*M+d*w,r[7]=c*g+u*y+d*v,r[2]=f*_+h*x+p*T,r[5]=f*m+h*M+p*w,r[8]=f*g+h*y+p*v,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=u*o-a*c,f=a*l-u*r,h=c*r-o*l,p=t*d+n*f+i*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/p;return e[0]=d*_,e[1]=(i*c-u*n)*_,e[2]=(a*n-i*o)*_,e[3]=f*_,e[4]=(u*t-i*l)*_,e[5]=(i*r-a*t)*_,e[6]=h*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Oa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Df.makeScale(e,t)),this}rotate(e){return Oa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Df.makeRotation(-e)),this}translate(e,t){return Oa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Df.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Gd.prototype.isMatrix3=!0;et=Gd,Df=new et,vg=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xg=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);dt=Ny();jc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{po===void 0&&(po=Wa("canvas")),po.width=e.width,po.height=e.height;let i=po.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=po}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Wa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=Ms(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ms(t[n]/255)*255):t[n]=Ms(t[n]);return{data:t,width:e.width,height:e.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Fy=0,Io=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Fy++}),this.uuid=Ho(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Nf(i[o].image)):r.push(Nf(i[o]))}else r=Nf(i);n.url=r}return t||(e.images[this.uuid]=n),n}};Uy=0,Ff=new X,Cn=class s extends ji{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Qi,i=Qi,r=An,o=As,a=Gi,l=Si,c=s.DEFAULT_ANISOTROPY,u=Mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uy++}),this.uuid=Ho(),this.name="",this.source=new Io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ff).x}get height(){return this.source.getSize(Ff).y}get depth(){return this.source.getSize(Ff).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){$e(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Texture.setValues(): property '${t}' does not exist.`);continue}i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Jc:e.x=e.x-Math.floor(e.x);break;case Qi:e.x=e.x<0?0:1;break;case Kc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Jc:e.y=e.y-Math.floor(e.y);break;case Qi:e.y=e.y<0?0:1;break;case Kc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=yd;Cn.DEFAULT_ANISOTROPY=1;Wd=class Wd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],d=l[8],f=l[1],h=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(u-f)<.01&&Math.abs(d-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+h+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,y=(h+1)/2,T=(g+1)/2,w=(u+f)/4,v=(d+_)/4,b=(p+m)/4;return M>y&&M>T?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=w/n,r=v/n):y>T?y<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(y),n=w/i,r=b/i):T<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(T),n=v/r,i=b/r),this.set(n,i,r,t),this}let x=Math.sqrt((m-p)*(m-p)+(d-_)*(d-_)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(m-p)/x,this.y=(d-_)/x,this.z=(f-u)/x,this.w=Math.acos((c+h+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Wd.prototype.isVector4=!0;Ht=Wd,eu=class extends ji{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new Cn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new Io(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jt=class extends eu{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xa=class extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},tu=class extends Cn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=Qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},xu=class xu{constructor(e,t,n,i,r,o,a,l,c,u,d,f,h,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,d,f,h,p,_,m)}set(e,t,n,i,r,o,a,l,c,u,d,f,h,p,_,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=d,g[14]=f,g[3]=h,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new xu().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/mo.setFromMatrixColumn(e,0).length(),r=1/mo.setFromMatrixColumn(e,1).length(),o=1/mo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=h+p*c,t[5]=f-_*c,t[9]=-a*l,t[2]=_-f*c,t[6]=p+h*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f+_*a,t[4]=p*a-h,t[8]=o*c,t[1]=o*d,t[5]=o*u,t[9]=-a,t[2]=h*a-p,t[6]=_+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,h=l*d,p=c*u,_=c*d;t[0]=f-_*a,t[4]=-o*d,t[8]=p+h*a,t[1]=h+p*a,t[5]=o*u,t[9]=_-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,h=o*d,p=a*u,_=a*d;t[0]=l*u,t[4]=p*c-h,t[8]=f*c+_,t[1]=l*d,t[5]=_*c+f,t[9]=h*c-p,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=_-f*d,t[8]=p*d+h,t[1]=d,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=h*d+p,t[10]=f-_*d}else if(e.order==="XZY"){let f=o*l,h=o*c,p=a*l,_=a*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=f*d+_,t[5]=o*u,t[9]=h*d-p,t[2]=p*d-h,t[6]=a*u,t[10]=_*d+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oy,e,By)}lookAt(e,t,n){let i=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),qs.crossVectors(n,pi),qs.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),qs.crossVectors(n,pi)),qs.normalize(),_c.crossVectors(pi,qs),i[0]=qs.x,i[4]=_c.x,i[8]=pi.x,i[1]=qs.y,i[5]=_c.y,i[9]=pi.y,i[2]=qs.z,i[6]=_c.z,i[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],d=n[5],f=n[9],h=n[13],p=n[2],_=n[6],m=n[10],g=n[14],x=n[3],M=n[7],y=n[11],T=n[15],w=i[0],v=i[4],b=i[8],I=i[12],C=i[1],N=i[5],F=i[9],G=i[13],D=i[2],W=i[6],Z=i[10],B=i[14],re=i[3],Y=i[7],R=i[11],j=i[15];return r[0]=o*w+a*C+l*D+c*re,r[4]=o*v+a*N+l*W+c*Y,r[8]=o*b+a*F+l*Z+c*R,r[12]=o*I+a*G+l*B+c*j,r[1]=u*w+d*C+f*D+h*re,r[5]=u*v+d*N+f*W+h*Y,r[9]=u*b+d*F+f*Z+h*R,r[13]=u*I+d*G+f*B+h*j,r[2]=p*w+_*C+m*D+g*re,r[6]=p*v+_*N+m*W+g*Y,r[10]=p*b+_*F+m*Z+g*R,r[14]=p*I+_*G+m*B+g*j,r[3]=x*w+M*C+y*D+T*re,r[7]=x*v+M*N+y*W+T*Y,r[11]=x*b+M*F+y*Z+T*R,r[15]=x*I+M*G+y*B+T*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],d=e[6],f=e[10],h=e[14],p=e[3],_=e[7],m=e[11],g=e[15],x=l*h-c*f,M=a*h-c*d,y=a*f-l*d,T=o*h-c*u,w=o*f-l*u,v=o*d-a*u;return t*(_*x-m*M+g*y)-n*(p*x-m*T+g*w)+i*(p*M-_*T+g*v)-r*(p*y-_*w+m*v)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],u=e[10];return t*(o*u-a*c)-n*(r*u-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],d=e[9],f=e[10],h=e[11],p=e[12],_=e[13],m=e[14],g=e[15],x=t*a-n*o,M=t*l-i*o,y=t*c-r*o,T=n*l-i*a,w=n*c-r*a,v=i*c-r*l,b=u*_-d*p,I=u*m-f*p,C=u*g-h*p,N=d*m-f*_,F=d*g-h*_,G=f*g-h*m,D=x*G-M*F+y*N+T*C-w*I+v*b;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/D;return e[0]=(a*G-l*F+c*N)*W,e[1]=(i*F-n*G-r*N)*W,e[2]=(_*v-m*w+g*T)*W,e[3]=(f*w-d*v-h*T)*W,e[4]=(l*C-o*G-c*I)*W,e[5]=(t*G-i*C+r*I)*W,e[6]=(m*y-p*v-g*M)*W,e[7]=(u*v-f*y+h*M)*W,e[8]=(o*F-a*C+c*b)*W,e[9]=(n*C-t*F-r*b)*W,e[10]=(p*w-_*y+g*x)*W,e[11]=(d*y-u*w-h*x)*W,e[12]=(a*I-o*N-l*b)*W,e[13]=(t*N-n*I+i*b)*W,e[14]=(_*M-p*T-m*x)*W,e[15]=(u*T-d*M+f*x)*W,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,d=a+a,f=r*c,h=r*u,p=r*d,_=o*u,m=o*d,g=a*d,x=l*c,M=l*u,y=l*d,T=n.x,w=n.y,v=n.z;return i[0]=(1-(_+g))*T,i[1]=(h+y)*T,i[2]=(p-M)*T,i[3]=0,i[4]=(h-y)*w,i[5]=(1-(f+g))*w,i[6]=(m+x)*w,i[7]=0,i[8]=(p+M)*v,i[9]=(m-x)*v,i[10]=(1-(f+_))*v,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=mo.set(i[0],i[1],i[2]).length(),a=mo.set(i[4],i[5],i[6]).length(),l=mo.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Bi.copy(this);let c=1/o,u=1/a,d=1/l;return Bi.elements[0]*=c,Bi.elements[1]*=c,Bi.elements[2]*=c,Bi.elements[4]*=u,Bi.elements[5]*=u,Bi.elements[6]*=u,Bi.elements[8]*=d,Bi.elements[9]*=d,Bi.elements[10]*=d,t.setFromRotationMatrix(Bi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=Li,l=!1){let c=this.elements,u=2*r/(t-e),d=2*r/(n-i),f=(t+e)/(t-e),h=(n+i)/(n-i),p,_;if(l)p=r/(o-r),_=o*r/(o-r);else if(a===Li)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===Ga)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Li,l=!1){let c=this.elements,u=2/(t-e),d=2/(n-i),f=-(t+e)/(t-e),h=-(n+i)/(n-i),p,_;if(l)p=1/(o-r),_=o/(o-r);else if(a===Li)p=-2/(o-r),_=-(o+r)/(o-r);else if(a===Ga)p=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};xu.prototype.isMatrix4=!0;kt=xu,mo=new X,Bi=new kt,Oy=new X(0,0,0),By=new X(1,1,1),qs=new X,_c=new X,pi=new X,yg=new kt,Sg=new es,Qs=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],d=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(pt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-pt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,h),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return yg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sg.setFromEuler(this),this.setFromQuaternion(Sg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qs.DEFAULT_ORDER="XYZ";qa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zy=0,Mg=new X,go=new es,gs=new kt,vc=new X,La=new X,ky=new X,Hy=new es,bg=new X(1,0,0),Tg=new X(0,1,0),wg=new X(0,0,1),Eg={type:"added"},Vy={type:"removed"},_o={type:"childadded",child:null},Uf={type:"childremoved",child:null},vi=class s extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=Ho(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new X,t=new Qs,n=new es,i=new X(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new kt},normalMatrix:{value:new et}}),this.matrix=new kt,this.matrixWorld=new kt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(bg,e)}rotateY(e){return this.rotateOnAxis(Tg,e)}rotateZ(e){return this.rotateOnAxis(wg,e)}translateOnAxis(e,t){return Mg.copy(e).applyQuaternion(this.quaternion),this.position.add(Mg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(bg,e)}translateY(e){return this.translateOnAxis(Tg,e)}translateZ(e){return this.translateOnAxis(wg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gs.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?vc.copy(e):vc.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gs.lookAt(La,vc,this.up):gs.lookAt(vc,La,this.up),this.quaternion.setFromRotationMatrix(gs),i&&(gs.extractRotation(i.matrixWorld),go.setFromRotationMatrix(gs),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Eg),_o.child=e,this.dispatchEvent(_o),_o.child=null):Qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vy),Uf.child=e,this.dispatchEvent(Uf),Uf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gs.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gs.multiply(e.parent.matrixWorld)),e.applyMatrix4(gs),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Eg),_o.child=e,this.dispatchEvent(_o),_o.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,ky),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,Hy,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),d=o(e.shapes),f=o(e.skeletons),h=o(e.animations),p=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),h.length>0&&(n.animations=h),p.length>0&&(n.nodes=p)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};vi.DEFAULT_UP=new X(0,1,0);vi.DEFAULT_MATRIX_AUTO_UPDATE=!0;vi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;Ss=class extends vi{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gy={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),h=.02,p=.005;c.inputState.pinching&&f>h+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=h-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Gy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ss;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},xc={h:0,s:0,l:0};qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=dt.workingColorSpace){if(e=Nd(e,1),t=pt(t,0,1),n=pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Of(o,r,e+1/3),this.g=Of(o,r,e),this.b=Of(o,r,e-1/3)}return dt.colorSpaceToWorking(this,i),this}setStyle(e,t=jn){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:$e("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);$e("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jn){let n=A0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):$e("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ms(e.r),this.g=Ms(e.g),this.b=Ms(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jn){return dt.workingToColorSpace(zn.copy(this),e),Math.round(pt(zn.r*255,0,255))*65536+Math.round(pt(zn.g*255,0,255))*256+Math.round(pt(zn.b*255,0,255))}getHexString(e=jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(zn.copy(this),t);let n=zn.r,i=zn.g,r=zn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let d=o-a;switch(c=u<=.5?d/(o+a):d/(2-o-a),o){case n:l=(i-r)/d+(i<r?6:0);break;case i:l=(r-n)/d+2;break;case r:l=(n-i)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=jn){dt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,i=zn.b;return e!==jn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ys),this.setHSL(Ys.h+e,Ys.s+t,Ys.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ys),e.getHSL(xc);let n=za(Ys.h,xc.h,t),i=za(Ys.s,xc.s,t),r=za(Ys.l,xc.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new qe;qe.NAMES=A0;Nr=class extends vi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qs,this.environmentIntensity=1,this.environmentRotation=new Qs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},zi=new X,_s=new X,Bf=new X,vs=new X,vo=new X,xo=new X,Ag=new X,zf=new X,kf=new X,Hf=new X,Vf=new Ht,Gf=new Ht,Wf=new Ht,Ks=class s{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),zi.subVectors(e,t),i.cross(zi);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){zi.subVectors(i,t),_s.subVectors(n,t),Bf.subVectors(e,t);let o=zi.dot(zi),a=zi.dot(_s),l=zi.dot(Bf),c=_s.dot(_s),u=_s.dot(Bf),d=o*c-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,h=(c*l-a*u)*f,p=(o*u-a*l)*f;return r.set(1-h-p,p,h)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vs)===null?!1:vs.x>=0&&vs.y>=0&&vs.x+vs.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,vs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vs.x),l.addScaledVector(o,vs.y),l.addScaledVector(a,vs.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Vf.setScalar(0),Gf.setScalar(0),Wf.setScalar(0),Vf.fromBufferAttribute(e,t),Gf.fromBufferAttribute(e,n),Wf.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Vf,r.x),o.addScaledVector(Gf,r.y),o.addScaledVector(Wf,r.z),o}static isFrontFacing(e,t,n,i){return zi.subVectors(n,t),_s.subVectors(e,t),zi.cross(_s).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return zi.subVectors(this.c,this.b),_s.subVectors(this.a,this.b),zi.cross(_s).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;vo.subVectors(i,n),xo.subVectors(r,n),zf.subVectors(e,n);let l=vo.dot(zf),c=xo.dot(zf);if(l<=0&&c<=0)return t.copy(n);kf.subVectors(e,i);let u=vo.dot(kf),d=xo.dot(kf);if(u>=0&&d<=u)return t.copy(i);let f=l*d-u*c;if(f<=0&&l>=0&&u<=0&&l-u>0)return o=l/(l-u),t.copy(n).addScaledVector(vo,o);Hf.subVectors(e,r);let h=vo.dot(Hf),p=xo.dot(Hf);if(p>=0&&h<=p)return t.copy(r);let _=h*c-l*p;if(_<=0&&c>=0&&p<=0)return a=c/(c-p),t.copy(n).addScaledVector(xo,a);let m=u*p-h*d;if(m<=0&&d-u>=0&&h-p>=0)return Ag.subVectors(r,i),a=(d-u)/(d-u+(h-p)),t.copy(i).addScaledVector(Ag,a);let g=1/(m+_+f);return o=_*g,a=f*g,t.copy(n).addScaledVector(vo,o).addScaledVector(xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},js=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ki.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ki.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ki.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ki):ki.fromBufferAttribute(r,o),ki.applyMatrix4(e.matrixWorld),this.expandByPoint(ki);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),yc.copy(n.boundingBox)),yc.applyMatrix4(e.matrixWorld),this.union(yc)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ki),ki.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Da),Sc.subVectors(this.max,Da),yo.subVectors(e.a,Da),So.subVectors(e.b,Da),Mo.subVectors(e.c,Da),$s.subVectors(So,yo),Zs.subVectors(Mo,So),Pr.subVectors(yo,Mo);let t=[0,-$s.z,$s.y,0,-Zs.z,Zs.y,0,-Pr.z,Pr.y,$s.z,0,-$s.x,Zs.z,0,-Zs.x,Pr.z,0,-Pr.x,-$s.y,$s.x,0,-Zs.y,Zs.x,0,-Pr.y,Pr.x,0];return!Xf(t,yo,So,Mo,Sc)||(t=[1,0,0,0,1,0,0,0,1],!Xf(t,yo,So,Mo,Sc))?!1:(Mc.crossVectors($s,Zs),t=[Mc.x,Mc.y,Mc.z],Xf(t,yo,So,Mo,Sc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ki).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ki).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new X,new X,new X,new X,new X,new X,new X,new X],ki=new X,yc=new js,yo=new X,So=new X,Mo=new X,$s=new X,Zs=new X,Pr=new X,Da=new X,Sc=new X,Mc=new X,Ir=new X;un=new X,bc=new Xe,Wy=0,_i=class extends ji{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Wy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=y0,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?Ud(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)bc.fromBufferAttribute(this,t),bc.applyMatrix3(e),this.setXY(t,bc.x,bc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):w0(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):E0(e,this.array)}},Ya=class extends _i{constructor(e,t,n){super(new Uint16Array(e),t,n)}},$a=class extends _i{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Dt=class extends _i{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xy=new js,Na=new X,qf=new X,Fr=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xy.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Na.subVectors(e,this.center);let t=Na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Na,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Na.copy(e.center).add(qf)),this.expandByPoint(Na.copy(e.center).sub(qf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qy=0,Ii=new kt,Yf=new vi,bo=new X,mi=new js,Fa=new js,yn=new X,Hn=class s extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qy++}),this.uuid=Ho(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_y(e)?$a:Ya)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new et().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,n){return Ii.makeTranslation(e,t,n),this.applyMatrix4(Ii),this}scale(e,t,n){return Ii.makeScale(e,t,n),this.applyMatrix4(Ii),this}lookAt(e){return Yf.lookAt(e),Yf.updateMatrix(),this.applyMatrix4(Yf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bo).negate(),this.translate(bo.x,bo.y,bo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Dt(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new js);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Fa.setFromBufferAttribute(a),this.morphTargetsRelative?(yn.addVectors(mi.min,Fa.min),mi.expandByPoint(yn),yn.addVectors(mi.max,Fa.max),mi.expandByPoint(yn)):(mi.expandByPoint(Fa.min),mi.expandByPoint(Fa.max))}mi.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)yn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(yn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)yn.fromBufferAttribute(a,c),l&&(bo.fromBufferAttribute(e,c),yn.add(bo)),i=Math.max(i,n.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&Qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new _i(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)a[I]=new X,l[I]=new X;let u=new X,d=new X,f=new X,h=new Xe,p=new Xe,_=new Xe,m=new X,g=new X;function x(I,C,N){c[I]=c[C]=c[N]=1,u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,C),f.fromBufferAttribute(n,N),h.fromBufferAttribute(r,I),p.fromBufferAttribute(r,C),_.fromBufferAttribute(r,N),d.sub(u),f.sub(u),p.sub(h),_.sub(h);let F=1/(p.x*_.y-_.x*p.y);isFinite(F)&&(m.copy(d).multiplyScalar(_.y).addScaledVector(f,-p.y).multiplyScalar(F),g.copy(f).multiplyScalar(p.x).addScaledVector(d,-_.x).multiplyScalar(F),a[I].add(m),a[C].add(m),a[N].add(m),l[I].add(g),l[C].add(g),l[N].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let I=0,C=M.length;I<C;++I){let N=M[I],F=N.start,G=N.count;for(let D=F,W=F+G;D<W;D+=3)x(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let y=new X,T=new X,w=new X,v=new X;function b(I){w.fromBufferAttribute(i,I),v.copy(w);let C=a[I];y.copy(C),y.sub(w.multiplyScalar(w.dot(C))).normalize(),T.crossVectors(v,C);let F=T.dot(l[I])<0?-1:1;o.setXYZW(I,y.x,y.y,y.z,F)}for(let I=0,C=n.count;I<C;++I)c[I]&&b(I);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new _i(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,h=n.count;f<h;f++)n.setXYZ(f,0,0,0);let i=new X,r=new X,o=new X,a=new X,l=new X,c=new X,u=new X,d=new X;if(e)for(let f=0,h=e.count;f<h;f+=3){let p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,m),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),a.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),d.subVectors(i,r),u.cross(d),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)yn.fromBufferAttribute(e,t),yn.normalize(),e.setXYZ(t,yn.x,yn.y,yn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,d=a.normalized,f=new c.constructor(l.length*u),h=0,p=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?h=l[_]*a.data.stride+a.offset:h=l[_]*u;for(let g=0;g<u;g++)f[p++]=c[h++]}return new _i(f,u,d)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,d=c.length;u<d;u++){let f=c[u],h=e(f,n);l.push(h)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let d=0,f=c.length;d<f;d++){let h=c[d];u.push(h.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,h=d.length;f<h;f++)u.push(d[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},$f=new X,Yy=new X,$y=new et,gi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=$f.subVectors(n,t).cross(Yy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta($f),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||$y.getNormalMatrix(e),i=this.coplanarPoint($f).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Zy=0,er=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=Ho(),this.name="",this.type="Material",this.blending=or,this.side=rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ud,this.blendDst=hd,this.blendEquation=Br,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Vc,this.stencilZFail=Vc,this.stencilZPass=Vc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){$e(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){$e(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new gi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Xe().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Xe().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ys=new X,Zf=new X,Tc=new X,wc=new X,Za=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ys)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ys.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ys.copy(this.origin).addScaledVector(this.direction,t),ys.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Zf.copy(e).add(t).multiplyScalar(.5),Tc.copy(t).sub(e).normalize(),wc.copy(this.origin).sub(Zf);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Tc),a=wc.dot(this.direction),l=-wc.dot(Tc),c=wc.lengthSq(),u=Math.abs(1-o*o),d,f,h,p;if(u>0)if(d=o*l-a,f=o*a-l,p=r*u,d>=0)if(f>=-p)if(f<=p){let _=1/u;d*=_,f*=_,h=d*(d+o*f+2*a)+f*(o*d+f+2*l)+c}else f=r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;else f<=-p?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c):f<=p?(d=0,f=Math.min(Math.max(-r,-l),r),h=f*(f+2*l)+c):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-l),r),h=-d*d+f*(f+2*l)+c);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),h=-d*d+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Zf).addScaledVector(Tc,f),h}intersectSphere(e,t){if(e.radius<0)return null;ys.subVectors(e.center,this.origin);let n=ys.dot(this.direction),i=ys.dot(ys)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(e.min.z-f.z)*d,l=(e.max.z-f.z)*d):(a=(e.max.z-f.z)*d,l=(e.min.z-f.z)*d),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ys)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,u=a.z,d=e.x-o.x,f=e.y-o.y,h=e.z-o.z,p=t.x-o.x,_=t.y-o.y,m=t.z-o.z,g=n.x-o.x,x=n.y-o.y,M=n.z-o.z,y=Math.abs(l),T=Math.abs(c),w=Math.abs(u),v,b,I,C,N,F,G,D,W,Z,B,re;if(y>=T&&y>=w?(I=l,F=d,W=p,re=g,l>=0?(v=c,b=u,C=f,N=h,G=_,D=m,Z=x,B=M):(v=u,b=c,C=h,N=f,G=m,D=_,Z=M,B=x)):T>=w?(I=c,F=f,W=_,re=x,c>=0?(v=u,b=l,C=h,N=d,G=m,D=p,Z=M,B=g):(v=l,b=u,C=d,N=h,G=p,D=m,Z=g,B=M)):(I=u,F=h,W=m,re=M,u>=0?(v=l,b=c,C=d,N=f,G=p,D=_,Z=g,B=x):(v=c,b=l,C=f,N=d,G=_,D=p,Z=x,B=g)),I===0)return null;let Y=v/I,R=b/I,j=1/I,me=C-Y*F,Le=N-R*F,ee=G-Y*W,be=D-R*W,Ee=Z-Y*re,ne=B-R*re,ce=Ee*be-ne*ee,ye=me*ne-Le*Ee,Oe=ee*Le-be*me;if(i){if(ce<0||ye<0||Oe<0)return null}else if((ce<0||ye<0||Oe<0)&&(ce>0||ye>0||Oe>0))return null;let Ae=ce+ye+Oe;if(Ae===0)return null;let ke=j*(ce*F+ye*W+Oe*re);return(Ae>0?ke<0:ke>0)?null:this.at(ke/Ae,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ts=class extends er{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qs,this.combine=fd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cg=new kt,Lr=new Za,Ec=new Fr,Rg=new X,Ac=new X,Cc=new X,Rc=new X,Jf=new X,Pc=new X,Pg=new X,Ic=new X,Pt=class extends vi{constructor(e=new Hn,t=new Ts){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Pc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],d=r[l];u!==0&&(Jf.fromBufferAttribute(d,e),o?Pc.addScaledVector(Jf,u):Pc.addScaledVector(Jf.sub(t),u))}t.add(Pc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ec.copy(n.boundingSphere),Ec.applyMatrix4(r),Lr.copy(e.ray).recast(e.near),!(Ec.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Ec,Rg)===null||Lr.origin.distanceToSquared(Rg)>(e.far-e.near)**2))&&(Cg.copy(r).invert(),Lr.copy(e.ray).applyMatrix4(Cg),!(n.boundingBox!==null&&Lr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,h=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,T=M;y<T;y+=3){let w=a.getX(y),v=a.getX(y+1),b=a.getX(y+2);i=Lc(this,g,e,n,c,u,d,w,v,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(a.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let x=a.getX(m),M=a.getX(m+1),y=a.getX(m+2);i=Lc(this,o,e,n,c,u,d,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let p=0,_=f.length;p<_;p++){let m=f[p],g=o[m.materialIndex],x=Math.max(m.start,h.start),M=Math.min(l.count,Math.min(m.start+m.count,h.start+h.count));for(let y=x,T=M;y<T;y+=3){let w=y,v=y+1,b=y+2;i=Lc(this,g,e,n,c,u,d,w,v,b),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let p=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let m=p,g=_;m<g;m+=3){let x=m,M=m+1,y=m+2;i=Lc(this,o,e,n,c,u,d,x,M,y),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};nu=class extends Cn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Sn,u=Sn,d,f){super(null,o,a,l,c,u,i,r,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dr=new Fr,Ky=new Xe(.5,.5),Dc=new X,Ur=class{constructor(e=new gi,t=new gi,n=new gi,i=new gi,r=new gi,o=new gi){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Li,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],u=r[4],d=r[5],f=r[6],h=r[7],p=r[8],_=r[9],m=r[10],g=r[11],x=r[12],M=r[13],y=r[14],T=r[15];if(i[0].setComponents(c-o,h-u,g-p,T-x).normalize(),i[1].setComponents(c+o,h+u,g+p,T+x).normalize(),i[2].setComponents(c+a,h+d,g+_,T+M).normalize(),i[3].setComponents(c-a,h-d,g-_,T-M).normalize(),n)i[4].setComponents(l,f,m,y).normalize(),i[5].setComponents(c-l,h-f,g-m,T-y).normalize();else if(i[4].setComponents(c-l,h-f,g-m,T-y).normalize(),t===Li)i[5].setComponents(c+l,h+f,g+m,T+y).normalize();else if(t===Ga)i[5].setComponents(l,f,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Dr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Dr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Dr)}intersectsSprite(e){Dr.center.set(0,0,0);let t=Ky.distanceTo(e.center);return Dr.radius=.7071067811865476+t,Dr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Dr)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Dc.x=i.normal.x>0?e.max.x:e.min.x,Dc.y=i.normal.y>0?e.max.y:e.min.y,Dc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ig=new kt,iu=class s{constructor(){this.coordinateSystem=Li,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Ig.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Ur),n[i].setFromProjectionMatrix(Ig,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Ur),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}},su=class extends er{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Lg=new kt,td=new Za,Nc=new Fr,Fc=new X,Ja=class extends vi{constructor(e=new Hn,t=new su){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nc.copy(n.boundingSphere),Nc.applyMatrix4(i),Nc.radius+=r,e.ray.intersectsSphere(Nc)===!1)return;Lg.copy(i).invert(),td.copy(e.ray).applyMatrix4(Lg);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,d=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let p=f,_=h;p<_;p++){let m=c.getX(p);Fc.fromBufferAttribute(d,m),Dg(Fc,m,l,i,e,t,this)}}else{let f=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let p=f,_=h;p<_;p++)Fc.fromBufferAttribute(d,p),Dg(Fc,p,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Ka=class extends Cn{constructor(e=[],t=zr,n,i,r,o,a,l,c,u){super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Do=class extends Cn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ws=class extends Cn{constructor(e,t,n=Hi,i,r,o,a=Sn,l=Sn,c,u=bs,d=1){if(u!==bs&&u!==Cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:d};super(f,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qa=class extends ws{constructor(e,t=Hi,n=zr,i,r,o=Sn,a=Sn,l,c=bs){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,r,o,a,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ja=class extends Cn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},No=class s extends Hn{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],d=[],f=0,h=0;p("z","y","x",-1,-1,n,t,e,o,r,0),p("z","y","x",1,-1,n,t,-e,o,r,1),p("x","z","y",1,1,e,n,t,i,o,2),p("x","z","y",1,-1,e,n,-t,i,o,3),p("x","y","z",1,-1,e,t,n,i,r,4),p("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Dt(c,3)),this.setAttribute("normal",new Dt(u,3)),this.setAttribute("uv",new Dt(d,2));function p(_,m,g,x,M,y,T,w,v,b,I){let C=y/v,N=T/b,F=y/2,G=T/2,D=w/2,W=v+1,Z=b+1,B=0,re=0,Y=new X;for(let R=0;R<Z;R++){let j=R*N-G;for(let me=0;me<W;me++){let Le=me*C-F;Y[_]=Le*x,Y[m]=j*M,Y[g]=D,c.push(Y.x,Y.y,Y.z),Y[_]=0,Y[m]=0,Y[g]=w>0?1:-1,u.push(Y.x,Y.y,Y.z),d.push(me/v),d.push(1-R/b),B+=1}}for(let R=0;R<b;R++)for(let j=0;j<v;j++){let me=f+j+W*R,Le=f+j+W*(R+1),ee=f+(j+1)+W*(R+1),be=f+(j+1)+W*R;l.push(me,Le,be),l.push(Le,ee,be),re+=6}a.addGroup(h,re,I),h+=re,f+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};sd=class{static triangulate(e,t,n=2){return Qy(e,t,n)}},il=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Fg(e),Ug(n,e);let o=e.length;t.forEach(Fg);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Ug(n,t[l]);let a=sd.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};Di=class s extends Hn{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,d=e/a,f=t/l,h=[],p=[],_=[],m=[];for(let g=0;g<u;g++){let x=g*f-o;for(let M=0;M<c;M++){let y=M*d-r;p.push(y,-x,0),_.push(0,0,1),m.push(M/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let x=0;x<a;x++){let M=x+c*g,y=x+c*(g+1),T=x+1+c*(g+1),w=x+1+c*g;h.push(M,y,w),h.push(y,T,w)}this.setIndex(h),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Uo=class s extends Hn{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],d=new X,f=new X,h=[],p=[],_=[],m=[];for(let g=0;g<=n;g++){let x=[],M=g/n,y=o+M*a,T=e*Math.cos(y),w=Math.sqrt(e*e-T*T),v=0;g===0&&o===0?v=.5/t:g===n&&l===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let I=b/t,C=i+I*r;d.x=-w*Math.cos(C),d.y=T,d.z=w*Math.sin(C),p.push(d.x,d.y,d.z),f.copy(d).normalize(),_.push(f.x,f.y,f.z),m.push(I+v,1-M),x.push(c++)}u.push(x)}for(let g=0;g<n;g++)for(let x=0;x<t;x++){let M=u[g][x+1],y=u[g][x],T=u[g+1][x],w=u[g+1][x+1];(g!==0||o>0)&&h.push(M,y,w),(g!==n-1||l<Math.PI)&&h.push(y,T,w)}this.setIndex(h),this.setAttribute("position",new Dt(p,3)),this.setAttribute("normal",new Dt(_,3)),this.setAttribute("uv",new Dt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};Rs={clone:Hr,merge:Vn},gS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_S=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends er{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gS,this.fragmentShader=_S,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hr(e.uniforms),this.uniformsGroups=mS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(i.value);break;case"v2":this.uniforms[n].value=new Xe().fromArray(i.value);break;case"v3":this.uniforms[n].value=new X().fromArray(i.value);break;case"v4":this.uniforms[n].value=new Ht().fromArray(i.value);break;case"m3":this.uniforms[n].value=new et().fromArray(i.value);break;case"m4":this.uniforms[n].value=new kt().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ru=class extends bt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},ou=class extends er{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},au=class extends er{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};tr=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lu=class extends tr{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Qf,endingEnd:Qf}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case jf:r=e,a=2*t-n;break;case ed:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case jf:o=e,l=2*n-t;break;case ed:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,h=this._weightNext,p=(n-t)/(i-t),_=p*p,m=_*p,g=-f*m+2*f*_-f*p,x=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*p+1,M=(-1-h)*m+(1.5+h)*_+.5*p,y=h*m-h*_;for(let T=0;T!==a;++T)r[T]=g*o[u+T]+x*o[c+T]+M*o[l+T]+y*o[d+T];return r}},cu=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),d=1-u;for(let f=0;f!==a;++f)r[f]=o[c+f]*d+o[l+f]*u;return r}},uu=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},hu=class extends tr{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this.inTangents,d=this.outTangents;if(!u||!d){let p=(n-t)/(i-t),_=1-p;for(let m=0;m!==a;++m)r[m]=o[c+m]*_+o[l+m]*p;return r}let f=a*2,h=e-1;for(let p=0;p!==a;++p){let _=o[c+p],m=o[l+p],g=h*f+p*2,x=d[g],M=d[g+1],y=e*f+p*2,T=u[y],w=u[y+1],v=xS(n,t,x,T,i);r[p]=L0(v,_,M,w,m)}return r}};xi=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=To(t,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:To(e.times,Array),values:To(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Bc(e.settings)&&(n.settings={inTangents:To(e.settings.inTangents,Array),outTangents:To(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new uu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new lu(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new hu(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ka:t=this.InterpolantFactoryMethodDiscrete;break;case Qc:t=this.InterpolantFactoryMethodLinear;break;case Hc:t=this.InterpolantFactoryMethodSmooth;break;case Kf:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ka;case this.InterpolantFactoryMethodLinear:return Qc;case this.InterpolantFactoryMethodSmooth:return Hc;case this.InterpolantFactoryMethodBezier:return Kf}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Bc(this.settings)&&(Bg(this.settings.inTangents,e),Bg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Bc(this.settings)&&(zg(this.settings.inTangents,e),zg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Qe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(Qe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Qe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Qe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&vy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){Qe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Hc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let d=a*n,f=d-n,h=d+n;for(let p=0;p!==n;++p){let _=t[d+p];if(_!==t[f+p]||_!==t[h+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let d=a*n,f=o*n;for(let h=0;h!==n;++h)t[f+h]=t[d+h]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,Bc(this.settings)&&(i.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),i}};xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Qc;nr=class extends xi{constructor(e,t,n){super(e,t,n)}};nr.prototype.ValueTypeName="bool";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=ka;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;fu=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}};fu.prototype.ValueTypeName="color";du=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}};du.prototype.ValueTypeName="number";pu=class extends tr{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)es.slerpFlat(r,0,o,c-a,o,c,l);return r}},sl=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new pu(this.times,this.values,this.getValueSize(),e)}};sl.prototype.ValueTypeName="quaternion";sl.prototype.InterpolantFactoryMethodSmooth=void 0;ir=class extends xi{constructor(e,t,n){super(e,t,n)}};ir.prototype.ValueTypeName="string";ir.prototype.ValueBufferType=Array;ir.prototype.DefaultInterpolation=ka;ir.prototype.InterpolantFactoryMethodLinear=void 0;ir.prototype.InterpolantFactoryMethodSmooth=void 0;mu=class extends xi{constructor(e,t,n,i){super(e,t,n,i)}};mu.prototype.ValueTypeName="vector";gu=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let h=c[d],p=c[d+1];if(h.global&&(h.lastIndex=0),h.test(u))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},D0=new gu,_u=class{constructor(e){this.manager=e!==void 0?e:D0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_u.DEFAULT_MATERIAL_NAME="__DEFAULT";zc=new X,kc=new es,Ki=new X,rl=class extends vi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new kt,this.projectionMatrix=new kt,this.projectionMatrixInverse=new kt,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(zc,kc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,kc,Ki.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(zc,kc,Ki),Ki.x===1&&Ki.y===1&&Ki.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(zc,kc,Ki.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Js=new X,kg=new Xe,Hg=new Xe,kn=class extends rl{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Po*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Js.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Js.x,Js.y).multiplyScalar(-e/Js.z),Js.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Js.x,Js.y).multiplyScalar(-e/Js.z)}getViewSize(e,t){return this.getViewBounds(e,kg,Hg),t.subVectors(Hg,kg)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ba*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sr=class extends rl{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wo=-90,Eo=1,Oo=class extends vi{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new kn(wo,Eo,e,t);i.layers=this.layers,this.add(i);let r=new kn(wo,Eo,e,t);r.layers=this.layers,this.add(r);let o=new kn(wo,Eo,e,t);o.layers=this.layers,this.add(o);let a=new kn(wo,Eo,e,t);a.layers=this.layers,this.add(a);let l=new kn(wo,Eo,e,t);l.layers=this.layers,this.add(l);let c=new kn(wo,Eo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Li)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,d=e.getRenderTarget(),f=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(d,f,h),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},vu=class extends kn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ol=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=yS.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Bd="\\[\\]\\.:\\/",SS=new RegExp("["+Bd+"]","g"),zd="[^"+Bd+"]",MS="[^"+Bd.replace("\\.","")+"]",bS=/((?:WC+[\/:])*)/.source.replace("WC",zd),TS=/(WCOD+)?/.source.replace("WCOD",MS),wS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zd),ES=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zd),AS=new RegExp("^"+bS+TS+wS+ES+"$"),CS=["material","materials","bones","map"],rd=class{constructor(e,t,n){let i=n||Vt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Vt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(SS,"")}static parseTrackName(e){let t=AS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);CS.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Qe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Qe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Qe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Qe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Qe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Qe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;Qe("PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Qe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Vt.Composite=rd;Vt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Vt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Vt.prototype.GetterByBindingType=[Vt.prototype._getValue_direct,Vt.prototype._getValue_array,Vt.prototype._getValue_arrayElement,Vt.prototype._getValue_toArray];Vt.prototype.SetterByBindingTypeAndVersioning=[[Vt.prototype._setValue_direct,Vt.prototype._setValue_direct_setNeedsUpdate,Vt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_array,Vt.prototype._setValue_array_setNeedsUpdate,Vt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_arrayElement,Vt.prototype._setValue_arrayElement_setNeedsUpdate,Vt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Vt.prototype._setValue_fromArray,Vt.prototype._setValue_fromArray_setNeedsUpdate,Vt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];TE=new Float32Array(1),Xd=class Xd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};Xd.prototype.isMatrix2=!0;od=Xd;typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187")});function t_(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function IS(s){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,d=c.byteLength,f=s.createBuffer();s.bindBuffer(l,f),s.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=s.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=s.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=s.HALF_FLOAT:h=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=s.SHORT;else if(c instanceof Uint32Array)h=s.UNSIGNED_INT;else if(c instanceof Int32Array)h=s.INT;else if(c instanceof Int8Array)h=s.BYTE;else if(c instanceof Uint8Array)h=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,l,c){let u=l.array,d=l.updateRanges;if(s.bindBuffer(c,a),d.length===0)s.bufferSubData(c,0,u);else{d.sort((h,p)=>h.start-p.start);let f=0;for(let h=1;h<d.length;h++){let p=d[f],_=d[h];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,d[f]=_)}d.length=f+1;for(let h=0,p=d.length;h<p;h++){let _=d[h];s.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(s.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:r,update:o}}function fb(s,e,t,n,i,r){let o=new qe(0),a=i===!0?0:1,l,c,u=null,d=0,f=null;function h(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=e.get(M,y)}return M}function p(x){let M=!1,y=h(x);y===null?m(o,a):y&&y.isColor&&(m(y,1),M=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function _(x,M){let y=h(M);y&&y.isCubeTexture?(c===void 0&&(c=new Pt(new No(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:Hr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,w,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hb.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(n_),c.material.toneMapped=dt.getTransfer(y.colorSpace)!==Ct,(u!==y||d!==y.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Pt(new Di(2,2),new bt({name:"BackgroundMaterial",uniforms:Hr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=dt.getTransfer(y.colorSpace)!==Ct,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,u=y,d=y.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(rh,Od(s)),t.buffers.color.setClear(rh.r,rh.g,rh.b,M,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,m(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,m(o,a)},render:p,addToRenderList:_,dispose:g}}function db(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null),r=i,o=!1;function a(N,F,G,D,W){let Z=!1,B=d(N,D,G,F);r!==B&&(r=B,c(r.object)),Z=h(N,D,G,W),Z&&p(N,D,G,W),W!==null&&e.update(W,s.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,y(N,F,G,D),W!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return s.createVertexArray()}function c(N){return s.bindVertexArray(N)}function u(N){return s.deleteVertexArray(N)}function d(N,F,G,D){let W=D.wireframe===!0,Z=n[F.id];Z===void 0&&(Z={},n[F.id]=Z);let B=N.isInstancedMesh===!0?N.id:0,re=Z[B];re===void 0&&(re={},Z[B]=re);let Y=re[G.id];Y===void 0&&(Y={},re[G.id]=Y);let R=Y[W];return R===void 0&&(R=f(l()),Y[W]=R),R}function f(N){let F=[],G=[],D=[];for(let W=0;W<t;W++)F[W]=0,G[W]=0,D[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:G,attributeDivisors:D,object:N,attributes:{},index:null}}function h(N,F,G,D){let W=r.attributes,Z=F.attributes,B=0,re=G.getAttributes();for(let Y in re)if(re[Y].location>=0){let j=W[Y],me=Z[Y];if(me===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(me=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(me=N.instanceColor)),j===void 0||j.attribute!==me||me&&j.data!==me.data)return!0;B++}return r.attributesNum!==B||r.index!==D}function p(N,F,G,D){let W={},Z=F.attributes,B=0,re=G.getAttributes();for(let Y in re)if(re[Y].location>=0){let j=Z[Y];j===void 0&&(Y==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),Y==="instanceColor"&&N.instanceColor&&(j=N.instanceColor));let me={};me.attribute=j,j&&j.data&&(me.data=j.data),W[Y]=me,B++}r.attributes=W,r.attributesNum=B,r.index=D}function _(){let N=r.newAttributes;for(let F=0,G=N.length;F<G;F++)N[F]=0}function m(N){g(N,0)}function g(N,F){let G=r.newAttributes,D=r.enabledAttributes,W=r.attributeDivisors;G[N]=1,D[N]===0&&(s.enableVertexAttribArray(N),D[N]=1),W[N]!==F&&(s.vertexAttribDivisor(N,F),W[N]=F)}function x(){let N=r.newAttributes,F=r.enabledAttributes;for(let G=0,D=F.length;G<D;G++)F[G]!==N[G]&&(s.disableVertexAttribArray(G),F[G]=0)}function M(N,F,G,D,W,Z,B){B===!0?s.vertexAttribIPointer(N,F,G,W,Z):s.vertexAttribPointer(N,F,G,D,W,Z)}function y(N,F,G,D){_();let W=D.attributes,Z=G.getAttributes(),B=F.defaultAttributeValues;for(let re in Z){let Y=Z[re];if(Y.location>=0){let R=W[re];if(R===void 0&&(re==="instanceMatrix"&&N.instanceMatrix&&(R=N.instanceMatrix),re==="instanceColor"&&N.instanceColor&&(R=N.instanceColor)),R!==void 0){let j=R.normalized,me=R.itemSize,Le=e.get(R);if(Le===void 0)continue;let ee=Le.buffer,be=Le.type,Ee=Le.bytesPerElement,ne=be===s.INT||be===s.UNSIGNED_INT||R.gpuType===bu;if(R.isInterleavedBufferAttribute){let ce=R.data,ye=ce.isInterleavedBuffer===!0?ce.stride:ce.itemSize,Oe=R.offset;if(ce.isInstancedInterleavedBuffer||ce.isInstancedBufferAttribute){for(let Ae=0;Ae<Y.locationSize;Ae++)g(Y.location+Ae,ce.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ae=0;Ae<Y.locationSize;Ae++)m(Y.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let Ae=0;Ae<Y.locationSize;Ae++)M(Y.location+Ae,me/Y.locationSize,be,j,ye*Ee,(Oe+me/Y.locationSize*Ae)*Ee,ne)}else{if(R.isInstancedBufferAttribute){for(let ce=0;ce<Y.locationSize;ce++)g(Y.location+ce,R.meshPerAttribute);N.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=R.meshPerAttribute*R.count)}else for(let ce=0;ce<Y.locationSize;ce++)m(Y.location+ce);s.bindBuffer(s.ARRAY_BUFFER,ee);for(let ce=0;ce<Y.locationSize;ce++)M(Y.location+ce,me/Y.locationSize,be,j,me*Ee,me/Y.locationSize*ce*Ee,ne)}}else if(B!==void 0){let j=B[re];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(Y.location,j);break;case 3:s.vertexAttrib3fv(Y.location,j);break;case 4:s.vertexAttrib4fv(Y.location,j);break;default:s.vertexAttrib1fv(Y.location,j)}}}}x()}function T(){I();for(let N in n){let F=n[N];for(let G in F){let D=F[G];for(let W in D){let Z=D[W];for(let B in Z)u(Z[B].object),delete Z[B];delete D[W]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let F=n[N.id];for(let G in F){let D=F[G];for(let W in D){let Z=D[W];for(let B in Z)u(Z[B].object),delete Z[B];delete D[W]}}delete n[N.id]}function v(N){for(let F in n){let G=n[F];for(let D in G){let W=G[D];if(W[N.id]===void 0)continue;let Z=W[N.id];for(let B in Z)u(Z[B].object),delete Z[B];delete W[N.id]}}}function b(N){for(let F in n){let G=n[F],D=N.isInstancedMesh===!0?N.id:0,W=G[D];if(W!==void 0){for(let Z in W){let B=W[Z];for(let re in B)u(B[re].object),delete B[re];delete W[Z]}delete G[D],Object.keys(G).length===0&&delete n[F]}}}function I(){C(),o=!0,r!==i&&(r=i,c(r.object))}function C(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:b,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:x}}function pb(s,e,t){let n;function i(l){n=l}function r(l,c){s.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,u){u!==0&&(s.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function a(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let f=0;for(let h=0;h<u;h++)f+=c[h];t.update(f,n,1)}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function mb(s,e,t,n){let i;function r(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let v=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(v){return!(v!==Gi&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(v){let b=v===on&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==Si&&v!==Vi&&!b&&n.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&($e("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),w=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:T,samples:w}}function gb(s){let e=this,t=null,n=0,i=!1,r=!1,o=new gi,a=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let h=d.length!==0||f||n!==0||i;return i=f,n=d.length,h},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){t=u(d,f,0)},this.setState=function(d,f,h){let p=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,g=s.get(d);if(!i||p===null||p.length===0||r&&!m)r?u(null):c();else{let x=r?0:n,M=x*4,y=g.clippingState||null;l.value=y,y=u(p,f,M,h);for(let T=0;T!==M;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(d,f,h,p){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,p!==!0||m===null){let g=h+_*4,x=f.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<g)&&(m=new Float32Array(g));for(let M=0,y=h;M!==_;++M,y+=4)o.copy(d[M]).applyMatrix4(x,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function F0(s,e,t){return new xl(s,{minFilter:As,generateMipmaps:e,type:on,colorSpace:Ha,depthBuffer:t})}function yl(s,e,t){return new bt({name:s,uniforms:e,vertexShader:ot.cube_vert,fragmentShader:t,side:Mn,blending:Es,depthTest:!1,depthWrite:!1})}function Mb(){return yl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${i_}u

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
	`)}function bb(){return yl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:s_}},`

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
	`)}function Tb(){return yl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vb}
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
	`)}function U0(){return yl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(){return yl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(f,h=!1){return f==null?null:h?o(f):r(f)}function r(f){if(f&&f.isTexture){let h=f.mapping;if(h===yu||h===Su)if(e.has(f)){let p=e.get(f).texture;return a(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let _=new xl(p.height);return _.fromEquirectangularTexture(s,f),e.set(f,_),f.addEventListener("dispose",c),a(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let h=f.mapping,p=h===yu||h===Su,_=h===zr||h===zo;if(p||_){let m=t.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new ah(s)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let x=f.image;return p&&x&&x.height>0||_&&x&&l(x)?(n===null&&(n=new ah(s)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",u),m.texture):null}}}return f}function a(f,h){return h===yu?f.mapping=zr:h===Su&&(f.mapping=zo),f}function l(f){let h=0,p=6;for(let _=0;_<p;_++)f[_]!==void 0&&h++;return h===p}function c(f){let h=f.target;h.removeEventListener("dispose",c);let p=e.get(h);p!==void 0&&(e.delete(h),p.dispose())}function u(f){let h=f.target;h.removeEventListener("dispose",u);let p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:d}}function Eb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&Oa("WebGLRenderer: "+n+" extension not supported."),i}}}function Ab(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(p=>delete i[p]);function a(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(let m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",a),delete i[p.id],o.unregister(p);let _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return i[_.id]!==void 0||(_.addEventListener("dispose",a),i[_.id]=new WeakRef(_),o.register(_,_.id,_),t.memory.geometries++),_}function u(p){let _=p.attributes;for(let m in _)e.update(_[m],s.ARRAY_BUFFER)}function d(p){let _=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let x=_!==null?_.array.length:m.array.length/3-1,M=m.count>=65535?$a:Ya,y=new M(Math.ceil(x/3)*6,1),T=y.array;if(_!==null){let v=_.array;g=_.version;for(let b=0,I=0;b<x;b+=3){let C=v[b+0],N=v[b+1],F=v[b+2];T[I++]=C,T[I++]=N,T[I++]=N,T[I++]=F,T[I++]=F,T[I++]=C}}else{g=m.version;for(let v=0,b=0;v<x;v+=3){let I=v+0,C=v+1,N=v+2;T[b++]=I,T[b++]=C,T[b++]=C,T[b++]=N,T[b++]=N,T[b++]=I}}y.version=g;let w=r.get(p);w&&e.remove(w),r.set(p,y)}function f(p){let _=r.get(p);if(_){let m=p.index;m!==null&&_.version<m.version&&d(p)}else d(p);return r.get(p)}function h(){for(let p in i){let _=i[p].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:f,dispose:h}}function Cb(s,e,t){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,f){s.drawElements(n,f,r,d*o),t.update(f,n,1)}function c(d,f,h){h!==0&&(s.drawElementsInstanced(n,f,r,d*o,h),t.update(f,n,h))}function u(d,f,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,h);let _=0;for(let m=0;m<h;m++)_+=f[m];t.update(_,n,1)}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function Rb(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:Qe("WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Pb(s,e,t){let n=new WeakMap,i=new Ht;function r(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==d){let I=function(){v.dispose(),n.delete(a),a.removeEventListener("dispose",I)};f!==void 0&&f.texture.dispose();let h=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;h===!0&&(M=1),p===!0&&(M=2),_===!0&&(M=3);let y=a.attributes.position.count*M,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*T*4*d),v=new Xa(w,y,T,d);v.type=Vi,v.needsUpdate=!0;let b=M*4;for(let C=0;C<d;C++){let N=m[C],F=g[C],G=x[C],D=y*T*4*C;for(let W=0;W<N.count;W++){let Z=W*b;h===!0&&(i.fromBufferAttribute(N,W),w[D+Z+0]=i.x,w[D+Z+1]=i.y,w[D+Z+2]=i.z,w[D+Z+3]=0),p===!0&&(i.fromBufferAttribute(F,W),w[D+Z+4]=i.x,w[D+Z+5]=i.y,w[D+Z+6]=i.z,w[D+Z+7]=0),_===!0&&(i.fromBufferAttribute(G,W),w[D+Z+8]=i.x,w[D+Z+9]=i.y,w[D+Z+10]=i.z,w[D+Z+11]=G.itemSize===4?i.w:1)}}f={count:d,texture:v,size:new Xe(y,T)},n.set(a,f),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",o.morphTexture,t);else{let h=0;for(let _=0;_<c.length;_++)h+=c[_];let p=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(s,"morphTargetBaseInfluence",p),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function Ib(s,e,t,n,i){let r=new WeakMap;function o(c){let u=i.render.frame,d=c.geometry,f=e.get(c,d);if(r.get(f)!==u&&(e.update(f),r.set(f,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let h=c.skeleton;r.get(h)!==u&&(h.update(),r.set(h,u))}return f}function a(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:o,dispose:a}}function Db(s,e,t,n,i,r){let o=new Jt(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,u=new Hn;u.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Dt([0,2,0,0,2,0],2));let d=new ru({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Pt(u,d),h=new sr(-1,1,1,-1,0,1),p=null,_=null,m=!1,g,x=null,M=[],y=!1;this.setSize=function(T,w){o.setSize(T,w),a!==null&&a.setSize(T,w),l!==null&&l.setSize(T,w);for(let v=0;v<M.length;v++){let b=M[v];b.setSize&&b.setSize(T,w)}},this.setEffects=function(T){M=T,y=M.length>0&&M[0].isRenderPass===!0;let w=o.width,v=o.height;M.length>0&&a===null&&(a=new Jt(w,v,{type:on,depthBuffer:!1,stencilBuffer:!1}),l=new Jt(w,v,{type:on,depthBuffer:!1,stencilBuffer:!1}));let b=i===!0&&M.some(I=>I.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new ws(w,v),r===!0&&(c.format=Cs,c.type=kr)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let I=0;I<M.length;I++){let C=M[I];C.setSize&&C.setSize(w,v),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(T,w){if(m||T.toneMapping===ts&&M.length===0)return!1;if(x=w,w!==null){let v=w.width,b=w.height;(o.width!==v||o.height!==b)&&this.setSize(v,b)}return y===!1&&T.setRenderTarget(o),g=T.toneMapping,T.toneMapping=ts,!0},this.hasRenderPass=function(){return y},this.end=function(T,w){T.toneMapping=g,m=!0;let v=o,b=a;for(let I=0;I<M.length;I++){let C=M[I];C.enabled!==!1&&(C.render(T,b,v,w),C.needsSwap!==!1&&(v=b,b=b===a?l:a))}if(p!==T.outputColorSpace||_!==T.toneMapping){p=T.outputColorSpace,_=T.toneMapping,d.defines={},dt.getTransfer(p)===Ct&&(d.defines.SRGB_TRANSFER="");let I=Lb[_];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=v.texture,T.setRenderTarget(x),T.render(f,h),x=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}function Go(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=B0[i];if(r===void 0&&(r=new Float32Array(i),B0[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function mn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function gn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ch(s,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Nb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Fb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2fv(this.addr,e),gn(t,e)}}function Ub(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mn(t,e))return;s.uniform3fv(this.addr,e),gn(t,e)}}function Ob(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4fv(this.addr,e),gn(t,e)}}function Bb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;V0.set(n),s.uniformMatrix2fv(this.addr,!1,V0),gn(t,n)}}function zb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;H0.set(n),s.uniformMatrix3fv(this.addr,!1,H0),gn(t,n)}}function kb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(mn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),gn(t,e)}else{if(mn(t,n))return;k0.set(n),s.uniformMatrix4fv(this.addr,!1,k0),gn(t,n)}}function Hb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Vb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2iv(this.addr,e),gn(t,e)}}function Gb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3iv(this.addr,e),gn(t,e)}}function Wb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4iv(this.addr,e),gn(t,e)}}function Xb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function qb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mn(t,e))return;s.uniform2uiv(this.addr,e),gn(t,e)}}function Yb(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mn(t,e))return;s.uniform3uiv(this.addr,e),gn(t,e)}}function $b(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mn(t,e))return;s.uniform4uiv(this.addr,e),gn(t,e)}}function uh(s){return s.version===0&&(s.compareFunction=Id,s.needsUpdate=!0),s}function Zb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?r=uh(o_):r=r_,t.setTexture2D(e||r,i)}function Jb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||c_,i)}function Kb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=uh(a_):r=u_,t.setTextureCube(e||r,i)}function Qb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||l_,i)}function jb(s){switch(s){case 5126:return Nb;case 35664:return Fb;case 35665:return Ub;case 35666:return Ob;case 35674:return Bb;case 35675:return zb;case 35676:return kb;case 5124:case 35670:return Hb;case 35667:case 35671:return Vb;case 35668:case 35672:return Gb;case 35669:case 35673:return Wb;case 5125:return Xb;case 36294:return qb;case 36295:return Yb;case 36296:return $b;case 35678:case 36198:case 36298:case 36306:case 35682:return Zb;case 35679:case 36299:case 36307:return Jb;case 35680:case 36300:case 36308:case 36293:return Kb;case 36289:case 36303:case 36311:case 36292:return Qb}}function eT(s,e){s.uniform1fv(this.addr,e)}function tT(s,e){let t=Go(e,this.size,2);s.uniform2fv(this.addr,t)}function nT(s,e){let t=Go(e,this.size,3);s.uniform3fv(this.addr,t)}function iT(s,e){let t=Go(e,this.size,4);s.uniform4fv(this.addr,t)}function sT(s,e){let t=Go(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function rT(s,e){let t=Go(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function oT(s,e){let t=Go(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function aT(s,e){s.uniform1iv(this.addr,e)}function lT(s,e){s.uniform2iv(this.addr,e)}function cT(s,e){s.uniform3iv(this.addr,e)}function uT(s,e){s.uniform4iv(this.addr,e)}function hT(s,e){s.uniform1uiv(this.addr,e)}function fT(s,e){s.uniform2uiv(this.addr,e)}function dT(s,e){s.uniform3uiv(this.addr,e)}function pT(s,e){s.uniform4uiv(this.addr,e)}function mT(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let o;this.type===s.SAMPLER_2D_SHADOW?o=uh(o_):o=r_;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function gT(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||c_,r[o])}function _T(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));let o;this.type===s.SAMPLER_CUBE_SHADOW?o=uh(a_):o=u_;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function vT(s,e,t){let n=this.cache,i=e.length,r=ch(t,i);mn(n,r)||(s.uniform1iv(this.addr,r),gn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||l_,r[o])}function xT(s){switch(s){case 5126:return eT;case 35664:return tT;case 35665:return nT;case 35666:return iT;case 35674:return sT;case 35675:return rT;case 35676:return oT;case 5124:case 35670:return aT;case 35667:case 35671:return lT;case 35668:case 35672:return cT;case 35669:case 35673:return uT;case 5125:return hT;case 36294:return fT;case 36295:return dT;case 36296:return pT;case 35678:case 36198:case 36298:case 36306:case 35682:return mT;case 35679:case 36299:case 36307:return gT;case 35680:case 36300:case 36308:case 36293:return _T;case 36289:case 36303:case 36311:case 36292:return vT}}function G0(s,e){s.seq.push(e),s.map[e.id]=e}function yT(s,e,t){let n=s.name,i=n.length;for(Yd.lastIndex=0;;){let r=Yd.exec(n),o=Yd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){G0(t,c===void 0?new Zd(a,s,e):new Jd(a,s,e));break}else{let d=t.map[a];d===void 0&&(d=new Kd(a),G0(t,d)),t=d}}}function W0(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}function bT(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function TT(s){dt._getMatrix(X0,dt.workingColorSpace,s);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(s)){case Va:return[e,"LinearTransferOETF"];case Ct:return[e,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function q0(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),r=(s.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+bT(s.getShaderSource(e),a)}else return r}function wT(s,e){let t=TT(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function AT(s,e){let t=ET[e];return t===void 0?($e("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function CT(){dt.getLuminanceCoefficients(oh);let s=oh.x.toFixed(4),e=oh.y.toFixed(4),t=oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RT(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function PT(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function IT(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function vl(s){return s!==""}function Y0(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function $0(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Qd(s){return s.replace(LT,DT)}function DT(s,e){let t=ot[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Qd(t)}function Z0(s){return s.replace(NT,FT)}function FT(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function J0(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}function OT(s){return UT[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function zT(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":BT[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}function HT(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":kT[s.combine]||"ENVMAP_BLENDING_NONE"}function VT(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=OT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=zT(t),d=HT(t),f=RT(t),h=PT(r),p=i.createProgram(),_,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vl).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h].filter(vl).join(`
`),m.length>0&&(m+=`
`)):(_=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),m=[J0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,h,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ts?"#define TONE_MAPPING":"",t.toneMapping!==ts?ot.tonemapping_pars_fragment:"",t.toneMapping!==ts?AT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,wT("linearToOutputTexel",t.outputColorSpace),CT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vl).join(`
`)),o=Qd(o),o=Y0(o,t),o=$0(o,t),a=Qd(a),a=Y0(a,t),a=$0(a,t),o=Z0(o),a=Z0(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ld?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ld?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let x=g+_+o,M=g+m+a,y=W0(i,i.VERTEX_SHADER,x),T=W0(i,i.FRAGMENT_SHADER,M);i.attachShader(p,y),i.attachShader(p,T),t.index0AttributeName!==void 0?i.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(p,0,"position"),i.linkProgram(p);function w(C){if(s.debug.checkShaderErrors){let N=i.getProgramInfoLog(p)||"",F=i.getShaderInfoLog(y)||"",G=i.getShaderInfoLog(T)||"",D=N.trim(),W=F.trim(),Z=G.trim(),B=!0,re=!0;if(i.getProgramParameter(p,i.LINK_STATUS)===!1)if(B=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,p,y,T);else{let Y=q0(i,y,"vertex"),R=q0(i,T,"fragment");Qe("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(p,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+D+`
`+Y+`
`+R)}else D!==""?$e("WebGLProgram: Program Info Log:",D):(W===""||Z==="")&&(re=!1);re&&(C.diagnostics={runnable:B,programLog:D,vertexShader:{log:W,prefix:_},fragmentShader:{log:Z,prefix:m}})}i.deleteShader(y),i.deleteShader(T),v=new Vo(i,p),b=IT(i,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let I=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=i.getProgramParameter(p,ST)),I},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=MT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}function WT(s){return s===ar||s===pl||s===ml}function XT(s,e,t,n,i,r){let o=new qa,a=new jd,l=new Set,c=[],u=new Map,d=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function h(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,b,I,C,N,F){let G=C.fog,D=N.geometry,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=e.get(v.envMap||W,Z),re=f[v.type],Y=n.precision;v.precision!==null&&(Y=n.getMaxPrecision(v.precision),Y!==v.precision&&$e("WebGLProgram.getParameters:",v.precision,"not supported, using",Y,"instead."));let R=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,j=R!==void 0?R.length:0,me=0;D.morphAttributes.position!==void 0&&(me=1),D.morphAttributes.normal!==void 0&&(me=2),D.morphAttributes.color!==void 0&&(me=3);let Le,ee,be,Ee;if(re){let ue=is[re];Le=ue.vertexShader,ee=ue.fragmentShader}else{Le=v.vertexShader,ee=v.fragmentShader;let ue=a.getVertexShaderStage(v),Ce=a.getFragmentShaderStage(v);a.update(v,ue,Ce),be=ue.id,Ee=Ce.id}let ne=s.getRenderTarget(),ce=s.state.buffers.depth.getReversed(),ye=N.isInstancedMesh===!0,Oe=N.isBatchedMesh===!0,Ae=!!v.map,ke=!!v.matcap,Me=!!B,Te=Me&&B.isPMREMTexture===!0,Fe=!!v.aoMap,Ze=!!v.lightMap,J=!!v.bumpMap&&v.wireframe===!1,Be=!!v.normalMap,ut=!!v.displacementMap,mt=!!v.emissiveMap,je=!!v.metalnessMap,Tt=!!v.roughnessMap,vt=v.anisotropy>0,k=v.clearcoat>0,ct=v.diffuseRoughness>0,tt=v.dispersion>0,K=v.retroreflectivity>0,oe=v.iridescence>0,fe=v.sheen>0,ge=v.transmission>0,Re=vt&&!!v.anisotropyMap,A=k&&!!v.clearcoatMap,S=k&&!!v.clearcoatNormalMap,V=k&&!!v.clearcoatRoughnessMap,pe=ct&&!!v.diffuseRoughnessMap,ie=oe&&!!v.iridescenceMap,ve=oe&&!!v.iridescenceThicknessMap,O=fe&&!!v.sheenColorMap,P=fe&&!!v.sheenRoughnessMap,U=!!v.specularMap,H=!!v.specularColorMap,L=!!v.specularIntensityMap,Q=ge&&!!v.transmissionMap,q=ge&&!!v.thicknessMap,xe=!!v.gradientMap,he=!!v.alphaMap,_e=v.alphaTest>0,de=!!v.alphaHash,Se=!!v.extensions,le=ts;v.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(le=s.toneMapping);let ae=Te?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,we={shaderID:re,shaderType:v.type,shaderName:v.name,vertexShader:Le,fragmentShader:ee,defines:v.defines,customVertexShaderID:be,customFragmentShaderID:Ee,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:Y,batching:Oe,batchingColor:Oe&&N._colorsTexture!==null,instancing:ye,instancingColor:ye&&N.instanceColor!==null,instancingMorph:ye&&N.morphTexture!==null,outputColorSpace:ne===null?s.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:dt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Ae,matcap:ke,envMap:Me,envMapMode:Me&&B.mapping,envMapPMREM:Te,envMapMaxLod:Te?ae.length-1:null,envMapSize:Te?ae[0].width:null,aoMap:Fe,lightMap:Ze,bumpMap:J,normalMap:Be,displacementMap:ut,emissiveMap:mt,normalMapObjectSpace:Be&&v.normalMapType===d0,normalMapTangentSpace:Be&&v.normalMapType===Cd,packedNormalMap:Be&&v.normalMapType===Cd&&WT(v.normalMap.format),metalnessMap:je,roughnessMap:Tt,anisotropy:vt,anisotropyMap:Re,clearcoat:k,clearcoatMap:A,clearcoatNormalMap:S,clearcoatRoughnessMap:V,diffuseRoughness:ct,diffuseRoughnessMap:pe,dispersion:tt,retroreflection:K,iridescence:oe,iridescenceMap:ie,iridescenceThicknessMap:ve,sheen:fe,sheenColorMap:O,sheenRoughnessMap:P,specularMap:U,specularColorMap:H,specularIntensityMap:L,transmission:ge,transmissionMap:Q,thicknessMap:q,gradientMap:xe,opaque:v.transparent===!1&&v.blending===or&&v.alphaToCoverage===!1,alphaMap:he,alphaTest:_e,alphaHash:de,combine:v.combine,mapUv:Ae&&h(v.map.channel),aoMapUv:Fe&&h(v.aoMap.channel),lightMapUv:Ze&&h(v.lightMap.channel),bumpMapUv:J&&h(v.bumpMap.channel),normalMapUv:Be&&h(v.normalMap.channel),displacementMapUv:ut&&h(v.displacementMap.channel),emissiveMapUv:mt&&h(v.emissiveMap.channel),metalnessMapUv:je&&h(v.metalnessMap.channel),roughnessMapUv:Tt&&h(v.roughnessMap.channel),anisotropyMapUv:Re&&h(v.anisotropyMap.channel),clearcoatMapUv:A&&h(v.clearcoatMap.channel),clearcoatNormalMapUv:S&&h(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&h(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:pe&&h(v.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&h(v.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&h(v.iridescenceThicknessMap.channel),sheenColorMapUv:O&&h(v.sheenColorMap.channel),sheenRoughnessMapUv:P&&h(v.sheenRoughnessMap.channel),specularMapUv:U&&h(v.specularMap.channel),specularColorMapUv:H&&h(v.specularColorMap.channel),specularIntensityMapUv:L&&h(v.specularIntensityMap.channel),transmissionMapUv:Q&&h(v.transmissionMap.channel),thicknessMapUv:q&&h(v.thicknessMap.channel),alphaMapUv:he&&h(v.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Be||vt),vertexNormals:!!D.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!D.attributes.uv&&(Ae||he),fog:!!G,useFog:v.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||D.attributes.normal===void 0&&Be===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ce,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:D.attributes.position!==void 0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:me,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:F.filter(ue=>ue.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:le,decodeVideoTexture:Ae&&v.map.isVideoTexture===!0&&dt.getTransfer(v.map.colorSpace)===Ct,decodeVideoTextureEmissive:mt&&v.emissiveMap.isVideoTexture===!0&&dt.getTransfer(v.emissiveMap.colorSpace)===Ct,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===yi,flipSided:v.side===Mn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Se&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&v.extensions.multiDraw===!0||Oe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return we.vertexUv1s=l.has(1),we.vertexUv2s=l.has(2),we.vertexUv3s=l.has(3),l.clear(),we}function _(v){let b=[];if(v.shaderID?b.push(v.shaderID):(b.push(v.customVertexShaderID),b.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)b.push(I),b.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(b,v),g(b,v),b.push(s.outputColorSpace)),b.push(v.customProgramCacheKey),b.join()}function m(v,b){v.push(b.precision),v.push(b.outputColorSpace),v.push(b.envMapMode),v.push(b.envMapPMREM),v.push(b.envMapMaxLod),v.push(b.envMapSize),v.push(b.mapUv),v.push(b.alphaMapUv),v.push(b.lightMapUv),v.push(b.aoMapUv),v.push(b.bumpMapUv),v.push(b.normalMapUv),v.push(b.displacementMapUv),v.push(b.emissiveMapUv),v.push(b.metalnessMapUv),v.push(b.roughnessMapUv),v.push(b.anisotropyMapUv),v.push(b.clearcoatMapUv),v.push(b.clearcoatNormalMapUv),v.push(b.clearcoatRoughnessMapUv),v.push(b.diffuseRoughnessMapUv),v.push(b.iridescenceMapUv),v.push(b.iridescenceThicknessMapUv),v.push(b.sheenColorMapUv),v.push(b.sheenRoughnessMapUv),v.push(b.specularMapUv),v.push(b.specularColorMapUv),v.push(b.specularIntensityMapUv),v.push(b.transmissionMapUv),v.push(b.thicknessMapUv),v.push(b.combine),v.push(b.fogExp2),v.push(b.sizeAttenuation),v.push(b.morphTargetsCount),v.push(b.numSunLights),v.push(b.numDirLights),v.push(b.numPointLights),v.push(b.numSpotLights),v.push(b.numSpotLightMaps),v.push(b.numHemiLights),v.push(b.numRectAreaLights),v.push(b.numSunLightShadows),v.push(b.numDirLightShadows),v.push(b.numPointLightShadows),v.push(b.numSpotLightShadows),v.push(b.numSpotLightShadowsWithMaps),v.push(b.numLightProbes),v.push(b.numLightProbeGrids),v.push(b.shadowMapType),v.push(b.toneMapping),v.push(b.numClippingPlanes),v.push(b.numClipIntersection),v.push(b.depthPacking)}function g(v,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function x(v){let b=f[v.type],I;if(b){let C=is[b];I=Rs.clone(C.uniforms)}else I=v.uniforms;return I}function M(v,b){let I=u.get(b);return I!==void 0?++I.usedTimes:(I=new VT(s,b,v,i),c.push(I),u.set(b,I)),I}function y(v){if(--v.usedTimes===0){let b=c.indexOf(v);c[b]=c[c.length-1],c.pop(),u.delete(v.cacheKey),v.destroy()}}function T(v){a.remove(v)}function w(){a.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:T,programs:c,dispose:w}}function qT(){let s=new WeakMap;function e(o){return s.has(o)}function t(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,l){s.get(o)[a]=l}function r(){s=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:r}}function YT(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function K0(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Q0(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(f){let h=0;return f.isInstancedMesh&&(h+=2),f.isSkinnedMesh&&(h+=1),h}function a(f,h,p,_,m,g){let x=s[e];return x===void 0?(x={id:f.id,object:f,geometry:h,material:p,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},s[e]=x):(x.id=f.id,x.object=f,x.geometry=h,x.material=p,x.materialVariant=o(f),x.groupOrder=_,x.renderOrder=f.renderOrder,x.z=m,x.group=g),e++,x}function l(f,h,p,_,m,g,x){x.reversedDepth===!0&&(m=-m);let M=a(f,h,p,_,m,g);p.transmission>0?n.push(M):p.transparent===!0?i.push(M):t.push(M)}function c(f,h,p,_,m,g){let x=a(f,h,p,_,m,g);p.transmission>0?n.unshift(x):p.transparent===!0?i.unshift(x):t.unshift(x)}function u(f,h){t.length>1&&t.sort(f||YT),n.length>1&&n.sort(h||K0),i.length>1&&i.sort(h||K0)}function d(){for(let f=e,h=s.length;f<h;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:l,unshift:c,finish:d,sort:u}}function $T(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Q0,s.set(n,[o])):i>=r.length?(o=new Q0,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function ZT(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new qe};break;case"SpotLight":t={position:new X,direction:new X,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new X,halfWidth:new X,halfHeight:new X};break}return s[e.id]=t,t}}}function JT(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}function QT(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function jT(s){let e=new ZT,t=JT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let i=new X,r=new kt,o=new kt;function a(c){let u=0,d=0,f=0;for(let F=0;F<9;F++)n.probe[F].set(0,0,0);let h=0,p=0,_=0,m=0,g=0,x=0,M=0,y=0,T=0,w=0,v=0,b=0,I=0,C=0;c.sort(QT);for(let F=0,G=c.length;F<G;F++){let D=c[F],W=D.color,Z=D.intensity,B=D.distance,re=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ar?re=D.shadow.map.texture:re=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)u+=W.r*Z,d+=W.g*Z,f+=W.b*Z;else if(D.isLightProbe){for(let Y=0;Y<9;Y++)n.probe[Y].addScaledVector(D.sh.coefficients[Y],Z);C++}else if(D.isSunLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,j=t.get(D);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize.copy(R.mapSize).multiply(R.getFrameExtents()),n.sunShadow[p]=j,n.sunShadowMap[p]=re;let me=R.getViewportCount();for(let Le=0;Le<me;Le++)n.sunShadowMatrix[_+Le]=R.getMatrix(Le),n.sunShadowCascade[_+Le]=R._cascadeData[Le];_+=me,p++}n.sun[h]=Y,h++}else if(D.isDirectionalLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let R=D.shadow,j=t.get(D);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=re,n.directionalShadowMatrix[m]=D.shadow.matrix,T++}n.directional[m]=Y,m++}else if(D.isSpotLight){let Y=e.get(D);Y.position.setFromMatrixPosition(D.matrixWorld),Y.color.copy(W).multiplyScalar(Z),Y.distance=B,Y.coneCos=Math.cos(D.angle),Y.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Y.decay=D.decay,n.spot[x]=Y;let R=D.shadow;if(D.map&&(n.spotLightMap[b]=D.map,b++,R.updateMatrices(D),D.castShadow&&I++),n.spotLightMatrix[x]=R.matrix,D.castShadow){let j=t.get(D);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,n.spotShadow[x]=j,n.spotShadowMap[x]=re,v++}x++}else if(D.isRectAreaLight){let Y=e.get(D);Y.color.copy(W).multiplyScalar(Z),Y.halfWidth.set(D.width*.5,0,0),Y.halfHeight.set(0,D.height*.5,0),n.rectArea[M]=Y,M++}else if(D.isPointLight){let Y=e.get(D);if(Y.color.copy(D.color).multiplyScalar(D.intensity),Y.distance=D.distance,Y.decay=D.decay,D.castShadow){let R=D.shadow,j=t.get(D);j.shadowIntensity=R.intensity,j.shadowBias=R.bias,j.shadowNormalBias=R.normalBias,j.shadowRadius=R.radius,j.shadowMapSize=R.mapSize,j.shadowCameraNear=R.camera.near,j.shadowCameraFar=R.camera.far,n.pointShadow[g]=j,n.pointShadowMap[g]=re,n.pointShadowMatrix[g]=D.shadow.matrix,w++}n.point[g]=Y,g++}else if(D.isHemisphereLight){let Y=e.get(D);Y.skyColor.copy(D.color).multiplyScalar(Z),Y.groundColor.copy(D.groundColor).multiplyScalar(Z),n.hemi[y]=Y,y++}}M>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=De.LTC_FLOAT_1,n.rectAreaLTC2=De.LTC_FLOAT_2):(n.rectAreaLTC1=De.LTC_HALF_1,n.rectAreaLTC2=De.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=f;let N=n.hash;(N.sunLength!==h||N.directionalLength!==m||N.pointLength!==g||N.spotLength!==x||N.rectAreaLength!==M||N.hemiLength!==y||N.numSunShadows!==p||N.numDirectionalShadows!==T||N.numPointShadows!==w||N.numSpotShadows!==v||N.numSpotMaps!==b||N.numLightProbes!==C)&&(n.sun.length=h,n.directional.length=m,n.spot.length=x,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+b-I,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=C,N.sunLength=h,N.directionalLength=m,N.pointLength=g,N.spotLength=x,N.rectAreaLength=M,N.hemiLength=y,N.numSunShadows=p,N.numDirectionalShadows=T,N.numPointShadows=w,N.numSpotShadows=v,N.numSpotMaps=b,N.numLightProbes=C,n.version=KT++)}function l(c,u){let d=0,f=0,h=0,p=0,_=0,m=0,g=u.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let T=n.sun[d];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),d++}else if(y.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),f++}else if(y.isSpotLight){let T=n.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(i),T.direction.transformDirection(g),p++}else if(y.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(y.isPointLight){let T=n.point[h];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(g),h++}else if(y.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:a,setupView:l,state:n}}function j0(s){let e=new jT(s),t=[],n=[],i=[];function r(d){u.camera=d,t.length=0,n.length=0,i.length=0}function o(d){d.isLightProbeGrid?i.push(d):t.push(d)}function a(d){n.push(d)}function l(){e.setup(t),i.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){e.setupView(t,d)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function ew(s){let e=new WeakMap;function t(i,r=0){let o=e.get(i),a;return o===void 0?(a=new j0(s),e.set(i,[a])):r>=o.length?(a=new j0(s),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function rw(s,e,t){let n=new Ur,i=new Xe,r=new Xe,o=new Ht,a=new ou,l=new au,c={},u=t.maxTextureSize,d={[rr]:Mn,[Mn]:rr,[yi]:yi},f=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:tw,fragmentShader:nw}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let p=new Hn;p.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Pt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=al;let g=this.type;this.render=function(w,v,b){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===Wg&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=al);let I=s.getRenderTarget(),C=s.getActiveCubeFace(),N=s.getActiveMipmapLevel(),F=s.state;F.setBlending(Es),F.buffers.depth.getReversed()===!0?F.buffers.color.setClear(0,0,0,0):F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);let G=g!==this.type;G&&v.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(W=>W.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,W=w.length;D<W;D++){let Z=w[D],B=Z.shadow;if(B===void 0){$e("WebGLShadowMap:",Z,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;i.copy(B.mapSize);let re=B.getFrameExtents();i.multiply(re),r.copy(B.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/re.x),i.x=r.x*re.x,B.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/re.y),i.y=r.y*re.y,B.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(B.camera._reversedDepth=Y,B.map===null||G===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Bo){if(Z.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Jt(i.x,i.y,{format:ar,type:on,minFilter:An,magFilter:An,generateMipmaps:!1}),B.map.texture.name=Z.name+".shadowMap",B.map.depthTexture=new ws(i.x,i.y,Vi),B.map.depthTexture.name=Z.name+".shadowMapDepth",B.map.depthTexture.format=bs,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Sn,B.map.depthTexture.magFilter=Sn}else Z.isPointLight?(B.map=new xl(i.x),B.map.depthTexture=new Qa(i.x,Hi)):(B.map=new Jt(i.x,i.y),B.map.depthTexture=new ws(i.x,i.y,Hi)),B.map.depthTexture.name=Z.name+".shadowMap",B.map.depthTexture.format=bs,this.type===al?(B.map.depthTexture.compareFunction=Y?Pd:Rd,B.map.depthTexture.minFilter=An,B.map.depthTexture.magFilter=An):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Sn,B.map.depthTexture.magFilter=Sn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==i.x||B.map.height!==i.y)&&B.map.setSize(i.x,i.y);let R=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();Z.isPointLight!==!0&&B.updateMatrices(Z,b);let j=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let me=0;me<R;me++){let Le=B.getCamera(me);if(Z.isPointLight){let ee=B.camera,be=B.matrix,Ee=Z.distance||ee.far;Ee!==ee.far&&(ee.far=Ee,ee.updateProjectionMatrix()),_l.setFromMatrixPosition(Z.matrixWorld),ee.position.copy(_l),$d.copy(ee.position),$d.add(iw[me]),ee.up.copy(sw[me]),ee.lookAt($d),ee.updateMatrixWorld(),be.makeTranslation(-_l.x,-_l.y,-_l.z),e_.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),B._frustum.setFromProjectionMatrix(e_,ee.coordinateSystem,ee.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)s.setRenderTarget(B.map,me),s.clear();else{me===0&&(s.setRenderTarget(B.map),s.clear());let ee=B.getViewport(me);o.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),F.viewport(o)}n=B.getFrustum(me),y(v,b,Le,Z,j,this.type)}B.isPointLightShadow!==!0&&this.type===Bo&&x(B,b),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(I,C,N)};function x(w,v){let b=e.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,h.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),w.mapPass===null?w.mapPass=new Jt(i.x,i.y,{format:ar,type:on}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(v,null,b,f,_,null),h.uniforms.shadow_pass.value=w.mapPass.texture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(v,null,b,h,_,null)}function M(w,v,b,I){let C=null,N=b.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)C=N;else if(C=b.isPointLight===!0?l:a,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let F=C.uuid,G=v.uuid,D=c[F];D===void 0&&(D={},c[F]=D);let W=D[G];W===void 0&&(W=C.clone(),D[G]=W,v.addEventListener("dispose",T)),C=W}if(C.visible=v.visible,C.wireframe=v.wireframe,I===Bo?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let F=s.properties.get(C);F.light=b}return C}function y(w,v,b,I,C,N){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Bo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,w.matrixWorld);let D=e.update(w),W=w.material;if(Array.isArray(W)){let Z=D.groups;for(let B=0,re=Z.length;B<re;B++){let Y=Z[B],R=W[Y.materialIndex];if(R&&R.visible){let j=M(w,R,I,N);w.onBeforeShadow(s,w,v,b,D,j,Y),s.renderBufferDirect(b,null,D,j,w,Y),w.onAfterShadow(s,w,v,b,D,j,Y)}}}else if(W.visible){let Z=M(w,W,I,N);w.onBeforeShadow(s,w,v,b,D,Z,null),s.renderBufferDirect(b,null,D,Z,w,null),w.onAfterShadow(s,w,v,b,D,Z,null)}}let G=w.children;for(let D=0,W=G.length;D<W;D++)y(G[D],v,b,I,C,N)}function T(w){w.target.removeEventListener("dispose",T);for(let b in c){let I=c[b],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function ow(s,e){function t(){let L=!1,Q=new Ht,q=null,xe=new Ht(0,0,0,0);return{setMask:function(he){q!==he&&!L&&(s.colorMask(he,he,he,he),q=he)},setLocked:function(he){L=he},setClear:function(he,_e,de,Se,le){le===!0&&(he*=Se,_e*=Se,de*=Se),Q.set(he,_e,de,Se),xe.equals(Q)===!1&&(s.clearColor(he,_e,de,Se),xe.copy(Q))},reset:function(){L=!1,q=null,xe.set(-1,0,0,0)}}}function n(){let L=!1,Q=!1,q=null,xe=null,he=null;return{setReversed:function(_e){if(Q!==_e){let de=e.get("EXT_clip_control");_e?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),Q=_e;let Se=he;he=null,this.setClear(Se)}},getReversed:function(){return Q},setTest:function(_e){_e?ce(s.DEPTH_TEST):ye(s.DEPTH_TEST)},setMask:function(_e){q!==_e&&!L&&(s.depthMask(_e),q=_e)},setFunc:function(_e){if(Q&&(_e=T0[_e]),xe!==_e){switch(_e){case Gc:s.depthFunc(s.NEVER);break;case Wc:s.depthFunc(s.ALWAYS);break;case Xc:s.depthFunc(s.LESS);break;case Co:s.depthFunc(s.LEQUAL);break;case qc:s.depthFunc(s.EQUAL);break;case Yc:s.depthFunc(s.GEQUAL);break;case $c:s.depthFunc(s.GREATER);break;case Zc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}xe=_e}},setLocked:function(_e){L=_e},setClear:function(_e){he!==_e&&(he=_e,Q&&(_e=1-_e),s.clearDepth(_e))},reset:function(){L=!1,q=null,xe=null,he=null,Q=!1}}}function i(){let L=!1,Q=null,q=null,xe=null,he=null,_e=null,de=null,Se=null,le=null;return{setTest:function(ae){L||(ae?ce(s.STENCIL_TEST):ye(s.STENCIL_TEST))},setMask:function(ae){Q!==ae&&!L&&(s.stencilMask(ae),Q=ae)},setFunc:function(ae,we,ue){(q!==ae||xe!==we||he!==ue)&&(s.stencilFunc(ae,we,ue),q=ae,xe=we,he=ue)},setOp:function(ae,we,ue){(_e!==ae||de!==we||Se!==ue)&&(s.stencilOp(ae,we,ue),_e=ae,de=we,Se=ue)},setLocked:function(ae){L=ae},setClear:function(ae){le!==ae&&(s.clearStencil(ae),le=ae)},reset:function(){L=!1,Q=null,q=null,xe=null,he=null,_e=null,de=null,Se=null,le=null}}}let r=new t,o=new n,a=new i,l={},c=new WeakMap,u={},d={},f={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,T=null,w=null,v=null,b=new qe(0,0,0),I=0,C=!1,N=null,F=null,G=null,D=null,W=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,re=0,Y=s.getParameter(s.VERSION);Y.indexOf("WebGL")!==-1?(re=parseFloat(/^WebGL (\d)/.exec(Y)[1]),B=re>=1):Y.indexOf("OpenGL ES")!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),B=re>=2);let R=null,j={},me=s.getParameter(s.SCISSOR_BOX),Le=s.getParameter(s.VIEWPORT),ee=new Ht().fromArray(me),be=new Ht().fromArray(Le);function Ee(L,Q,q,xe){let he=new Uint8Array(4),_e=s.createTexture();s.bindTexture(L,_e),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let de=0;de<q;de++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,xe,0,s.RGBA,s.UNSIGNED_BYTE,he):s.texImage2D(Q+de,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,he);return _e}let ne={};ne[s.TEXTURE_2D]=Ee(s.TEXTURE_2D,s.TEXTURE_2D,1),ne[s.TEXTURE_CUBE_MAP]=Ee(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[s.TEXTURE_2D_ARRAY]=Ee(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ne[s.TEXTURE_3D]=Ee(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ce(s.DEPTH_TEST),o.setFunc(Co),J(!1),Be(ad),ce(s.CULL_FACE),Fe(Es);function ce(L){u[L]!==!0&&(s.enable(L),u[L]=!0)}function ye(L){u[L]!==!1&&(s.disable(L),u[L]=!1)}function Oe(L,Q){return f[L]!==Q?(s.bindFramebuffer(L,Q),f[L]=Q,L===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=Q),L===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function Ae(L,Q){let q=p,xe=!1;if(L){q=h.get(Q),q===void 0&&(q=[],h.set(Q,q));let he=L.textures;if(q.length!==he.length||q[0]!==s.COLOR_ATTACHMENT0){for(let _e=0,de=he.length;_e<de;_e++)q[_e]=s.COLOR_ATTACHMENT0+_e;q.length=he.length,xe=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,xe=!0);xe&&s.drawBuffers(q)}function ke(L){return _!==L?(s.useProgram(L),_=L,!0):!1}let Me={[Br]:s.FUNC_ADD,[qg]:s.FUNC_SUBTRACT,[Yg]:s.FUNC_REVERSE_SUBTRACT};Me[$g]=s.MIN,Me[Zg]=s.MAX;let Te={[Jg]:s.ZERO,[Kg]:s.ONE,[Qg]:s.SRC_COLOR,[ud]:s.SRC_ALPHA,[s0]:s.SRC_ALPHA_SATURATE,[n0]:s.DST_COLOR,[e0]:s.DST_ALPHA,[jg]:s.ONE_MINUS_SRC_COLOR,[hd]:s.ONE_MINUS_SRC_ALPHA,[i0]:s.ONE_MINUS_DST_COLOR,[t0]:s.ONE_MINUS_DST_ALPHA,[r0]:s.CONSTANT_COLOR,[o0]:s.ONE_MINUS_CONSTANT_COLOR,[a0]:s.CONSTANT_ALPHA,[l0]:s.ONE_MINUS_CONSTANT_ALPHA};function Fe(L,Q,q,xe,he,_e,de,Se,le,ae){if(L===Es){m===!0&&(ye(s.BLEND),m=!1);return}if(m===!1&&(ce(s.BLEND),m=!0),L!==Xg){if(L!==g||ae!==C){if((x!==Br||T!==Br)&&(s.blendEquation(s.FUNC_ADD),x=Br,T=Br),ae)switch(L){case or:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFunc(s.ONE,s.ONE);break;case ld:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cd:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Qe("WebGLState: Invalid blending: ",L);break}else switch(L){case or:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ll:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ld:Qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cd:Qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Qe("WebGLState: Invalid blending: ",L);break}M=null,y=null,w=null,v=null,b.set(0,0,0),I=0,g=L,C=ae}return}he=he||Q,_e=_e||q,de=de||xe,(Q!==x||he!==T)&&(s.blendEquationSeparate(Me[Q],Me[he]),x=Q,T=he),(q!==M||xe!==y||_e!==w||de!==v)&&(s.blendFuncSeparate(Te[q],Te[xe],Te[_e],Te[de]),M=q,y=xe,w=_e,v=de),(Se.equals(b)===!1||le!==I)&&(s.blendColor(Se.r,Se.g,Se.b,le),b.copy(Se),I=le),g=L,C=!1}function Ze(L,Q){L.side===yi?ye(s.CULL_FACE):ce(s.CULL_FACE);let q=L.side===Mn;Q&&(q=!q),J(q),L.blending===or&&L.transparent===!1?Fe(Es):Fe(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let xe=L.stencilWrite;a.setTest(xe),xe&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),mt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ce(s.SAMPLE_ALPHA_TO_COVERAGE):ye(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(L){N!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),N=L)}function Be(L){L!==Vg?(ce(s.CULL_FACE),L!==F&&(L===ad?s.cullFace(s.BACK):L===Gg?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ye(s.CULL_FACE),F=L}function ut(L){L!==G&&(B&&s.lineWidth(L),G=L)}function mt(L,Q,q){L?(ce(s.POLYGON_OFFSET_FILL),(D!==Q||W!==q)&&(D=Q,W=q,o.getReversed()&&(Q=-Q,q=-q),s.polygonOffset(Q,q))):ye(s.POLYGON_OFFSET_FILL)}function je(L){L?ce(s.SCISSOR_TEST):ye(s.SCISSOR_TEST)}function Tt(L){L===void 0&&(L=s.TEXTURE0+Z-1),R!==L&&(s.activeTexture(L),R=L)}function vt(L,Q,q){q===void 0&&(R===null?q=s.TEXTURE0+Z-1:q=R);let xe=j[q];xe===void 0&&(xe={type:void 0,texture:void 0},j[q]=xe),(xe.type!==L||xe.texture!==Q)&&(R!==q&&(s.activeTexture(q),R=q),s.bindTexture(L,Q||ne[L]),xe.type=L,xe.texture=Q)}function k(){let L=j[R];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function ct(){try{s.compressedTexImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function tt(){try{s.compressedTexImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function K(){try{s.texSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function oe(){try{s.texSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function fe(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function ge(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function Re(){try{s.texStorage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function A(){try{s.texStorage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function S(){try{s.texImage2D(...arguments)}catch(L){Qe("WebGLState:",L)}}function V(){try{s.texImage3D(...arguments)}catch(L){Qe("WebGLState:",L)}}function pe(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function ie(L,Q){d[L]!==Q&&(s.pixelStorei(L,Q),d[L]=Q)}function ve(L){ee.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),ee.copy(L))}function O(L){be.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),be.copy(L))}function P(L,Q){let q=c.get(Q);q===void 0&&(q=new WeakMap,c.set(Q,q));let xe=q.get(L);xe===void 0&&(xe=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,xe,xe),q.set(L,xe))}function U(L,Q,q){let he=c.get(Q).get(L);l[he]!==q&&(s.bindBufferBase(s.UNIFORM_BUFFER,he,q),l[he]=q)}function H(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),u={},d={},R=null,j={},f={},l={},h=new WeakMap,p=[],_=null,m=!1,g=null,x=null,M=null,y=null,T=null,w=null,v=null,b=new qe(0,0,0),I=0,C=!1,N=null,F=null,G=null,D=null,W=null,ee.set(0,0,s.canvas.width,s.canvas.height),be.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ce,disable:ye,bindFramebuffer:Oe,drawBuffers:Ae,useProgram:ke,setBlending:Fe,setMaterial:Ze,setFlipSided:J,setCullFace:Be,setLineWidth:ut,setPolygonOffset:mt,setScissorTest:je,activeTexture:Tt,bindTexture:vt,unbindTexture:k,compressedTexImage2D:ct,compressedTexImage3D:tt,texImage2D:S,texImage3D:V,pixelStorei:ie,getParameter:pe,updateUBOMapping:P,uniformBlockBinding:U,texStorage2D:Re,texStorage3D:A,texSubImage2D:K,texSubImage3D:oe,compressedTexSubImage2D:fe,compressedTexSubImage3D:ge,scissor:ve,viewport:O,reset:H}}function aw(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xe,u=new WeakMap,d=new Set,f,h=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,S){return m?new OffscreenCanvas(A,S):Wa("canvas")}function x(A,S,V){let pe=1,ie=Re(A);if((ie.width>V||ie.height>V)&&(pe=V/Math.max(ie.width,ie.height)),pe<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ve=Math.floor(pe*ie.width),O=Math.floor(pe*ie.height);f===void 0&&(f=g(ve,O));let P=S?g(ve,O):f;return P.width=ve,P.height=O,P.getContext("2d").drawImage(A,0,0,ve,O),$e("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ve+"x"+O+")."),P}else return"data"in A&&$e("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),A;return A}function M(A){return A.generateMipmaps}function y(A){s.generateMipmap(A)}function T(A){return A.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?s.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function w(A,S,V,pe,ie,ve=!1){if(A!==null){if(s[A]!==void 0)return s[A];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let O;pe&&(O=e.get("EXT_texture_norm16"),O||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let P=S;if(S===s.RED&&(V===s.FLOAT&&(P=s.R32F),V===s.HALF_FLOAT&&(P=s.R16F),V===s.UNSIGNED_BYTE&&(P=s.R8),V===s.UNSIGNED_SHORT&&O&&(P=O.R16_EXT),V===s.SHORT&&O&&(P=O.R16_SNORM_EXT)),S===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(P=s.R8UI),V===s.UNSIGNED_SHORT&&(P=s.R16UI),V===s.UNSIGNED_INT&&(P=s.R32UI),V===s.BYTE&&(P=s.R8I),V===s.SHORT&&(P=s.R16I),V===s.INT&&(P=s.R32I)),S===s.RG&&(V===s.FLOAT&&(P=s.RG32F),V===s.HALF_FLOAT&&(P=s.RG16F),V===s.UNSIGNED_BYTE&&(P=s.RG8),V===s.UNSIGNED_SHORT&&O&&(P=O.RG16_EXT),V===s.SHORT&&O&&(P=O.RG16_SNORM_EXT)),S===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(P=s.RG8UI),V===s.UNSIGNED_SHORT&&(P=s.RG16UI),V===s.UNSIGNED_INT&&(P=s.RG32UI),V===s.BYTE&&(P=s.RG8I),V===s.SHORT&&(P=s.RG16I),V===s.INT&&(P=s.RG32I)),S===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(P=s.RGB8UI),V===s.UNSIGNED_SHORT&&(P=s.RGB16UI),V===s.UNSIGNED_INT&&(P=s.RGB32UI),V===s.BYTE&&(P=s.RGB8I),V===s.SHORT&&(P=s.RGB16I),V===s.INT&&(P=s.RGB32I)),S===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(P=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(P=s.RGBA16UI),V===s.UNSIGNED_INT&&(P=s.RGBA32UI),V===s.BYTE&&(P=s.RGBA8I),V===s.SHORT&&(P=s.RGBA16I),V===s.INT&&(P=s.RGBA32I)),S===s.RGB&&(V===s.UNSIGNED_SHORT&&O&&(P=O.RGB16_EXT),V===s.SHORT&&O&&(P=O.RGB16_SNORM_EXT),V===s.UNSIGNED_INT_5_9_9_9_REV&&(P=s.RGB9_E5),V===s.UNSIGNED_INT_10F_11F_11F_REV&&(P=s.R11F_G11F_B10F)),S===s.RGBA){let U=ve?Va:dt.getTransfer(ie);V===s.FLOAT&&(P=s.RGBA32F),V===s.HALF_FLOAT&&(P=s.RGBA16F),V===s.UNSIGNED_BYTE&&(P=U===Ct?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT&&O&&(P=O.RGBA16_EXT),V===s.SHORT&&O&&(P=O.RGBA16_SNORM_EXT),V===s.UNSIGNED_SHORT_4_4_4_4&&(P=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(P=s.RGB5_A1)}return(P===s.R16F||P===s.R32F||P===s.RG16F||P===s.RG32F||P===s.RGBA16F||P===s.RGBA32F)&&e.get("EXT_color_buffer_float"),P}function v(A,S){let V;return A?S===null||S===Hi||S===kr?V=s.DEPTH24_STENCIL8:S===Vi?V=s.DEPTH32F_STENCIL8:S===ko&&(V=s.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hi||S===kr?V=s.DEPTH_COMPONENT24:S===Vi?V=s.DEPTH_COMPONENT32F:S===ko&&(V=s.DEPTH_COMPONENT16),V}function b(A,S){return M(A)===!0||A.isFramebufferTexture&&A.minFilter!==Sn&&A.minFilter!==An?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function I(A){let S=new WeakRef(A);n.get(A).__ref=S,p.add(S),_.register(A,S,S)}function C(A){let S=n.get(A).__ref;S!==void 0&&(p.delete(S),_.unregister(S))}function N(A){G(A.target)}function F(A){D(A.target)}function G(A){A.removeEventListener("dispose",N),C(A),Z(A),A.isVideoTexture&&u.delete(A),A.isHTMLTexture&&d.delete(A)}function D(A){A.removeEventListener("dispose",F),C(A),re(A)}function W(){for(let A of p){let S=A.deref();S!==void 0&&(S.isRenderTarget===!0?D(S):G(S))}p.clear(),d.clear()}function Z(A){let S=n.get(A);if(S.__webglInit===void 0)return;let V=A.source,pe=h.get(V);if(pe){let ie=pe[S.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&B(A),Object.keys(pe).length===0&&h.delete(V)}n.remove(A)}function B(A){let S=n.get(A);s.deleteTexture(S.__webglTexture);let V=A.source,pe=h.get(V);delete pe[S.__cacheKey],o.memory.textures--}function re(A){let S=n.get(A);S.__depthDisposeCallback&&S.__depthDisposeCallback();let V=A.depthTexture;if(V&&V.renderTarget===A&&G(V),A.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(S.__webglFramebuffer[ie]))for(let ve=0;ve<S.__webglFramebuffer[ie].length;ve++)s.deleteFramebuffer(S.__webglFramebuffer[ie][ve]);else s.deleteFramebuffer(S.__webglFramebuffer[ie]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[ie])}else{if(Array.isArray(S.__webglFramebuffer))for(let ie=0;ie<S.__webglFramebuffer.length;ie++)s.deleteFramebuffer(S.__webglFramebuffer[ie]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ie=0;ie<S.__webglColorRenderbuffer.length;ie++)S.__webglColorRenderbuffer[ie]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[ie]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let pe=A.textures;for(let ie=0,ve=pe.length;ie<ve;ie++){let O=n.get(pe[ie]);O.__webglTexture&&(s.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(pe[ie])}n.remove(A)}let Y=0;function R(){Y=0}function j(){return Y}function me(A){Y=A}function Le(){let A=Y;return A>=i.maxTextures&&$e("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+i.maxTextures),Y+=1,A}function ee(A){let S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.mipmapsAutoUpdate),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function be(A,S){let V=n.get(A);if(A.isVideoTexture&&fe(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&V.__version!==A.version){let pe=A.image;if(pe===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{Ze(V,A,S);return}}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+S)}function Ee(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ze(V,A,S);return}else A.isExternalTexture&&(V.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+S)}function ne(A,S){let V=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&V.__version!==A.version){Ze(V,A,S);return}t.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+S)}function ce(A,S){let V=n.get(A);if(A.version>0&&V.__version!==A.version){J(V,A,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+S)}let ye={[Jc]:s.REPEAT,[Qi]:s.CLAMP_TO_EDGE,[Kc]:s.MIRRORED_REPEAT},Oe={[Sn]:s.NEAREST,[h0]:s.NEAREST_MIPMAP_NEAREST,[cl]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Mu]:s.LINEAR_MIPMAP_NEAREST,[As]:s.LINEAR_MIPMAP_LINEAR},Ae={[m0]:s.NEVER,[Id]:s.ALWAYS,[g0]:s.LESS,[Rd]:s.LEQUAL,[_0]:s.EQUAL,[Pd]:s.GEQUAL,[v0]:s.GREATER,[x0]:s.NOTEQUAL};function ke(A,S){if(S.type===Vi&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===An||S.magFilter===Mu||S.magFilter===cl||S.magFilter===As||S.minFilter===An||S.minFilter===Mu||S.minFilter===cl||S.minFilter===As)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(A,s.TEXTURE_WRAP_S,ye[S.wrapS]),s.texParameteri(A,s.TEXTURE_WRAP_T,ye[S.wrapT]),(A===s.TEXTURE_3D||A===s.TEXTURE_2D_ARRAY)&&s.texParameteri(A,s.TEXTURE_WRAP_R,ye[S.wrapR]),s.texParameteri(A,s.TEXTURE_MAG_FILTER,Oe[S.magFilter]),s.texParameteri(A,s.TEXTURE_MIN_FILTER,Oe[S.minFilter]),S.compareFunction&&(s.texParameteri(A,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(A,s.TEXTURE_COMPARE_FUNC,Ae[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Sn||S.minFilter!==cl&&S.minFilter!==As||S.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");s.texParameterf(A,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Me(A,S){let V=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",N),I(S));let pe=S.source,ie=h.get(pe);ie===void 0&&(ie={},h.set(pe,ie));let ve=ee(S);if(ve!==A.__cacheKey){ie[ve]===void 0&&(ie[ve]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),ie[ve].usedTimes++;let O=ie[A.__cacheKey];O!==void 0&&(ie[A.__cacheKey].usedTimes--,O.usedTimes===0&&B(S)),A.__cacheKey=ve,A.__webglTexture=ie[ve].texture}return V}function Te(A,S,V){return Math.floor(Math.floor(A/V)/S)}function Fe(A,S,V,pe){let ve=A.updateRanges;if(ve.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,S.width,S.height,V,pe,S.data);else{ve.sort((L,Q)=>L.start-Q.start);let O=0;for(let L=1;L<ve.length;L++){let Q=ve[O],q=ve[L],xe=Q.start+Q.count,he=Te(q.start,S.width,4),_e=Te(Q.start,S.width,4);q.start<=xe+1&&he===_e&&Te(q.start+q.count-1,S.width,4)===he?Q.count=Math.max(Q.count,q.start+q.count-Q.start):(++O,ve[O]=q)}ve.length=O+1;let P=t.getParameter(s.UNPACK_ROW_LENGTH),U=t.getParameter(s.UNPACK_SKIP_PIXELS),H=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,S.width);for(let L=0,Q=ve.length;L<Q;L++){let q=ve[L],xe=Math.floor(q.start/4),he=Math.ceil(q.count/4),_e=xe%S.width,de=Math.floor(xe/S.width),Se=he,le=1;t.pixelStorei(s.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(s.UNPACK_SKIP_ROWS,de),t.texSubImage2D(s.TEXTURE_2D,0,_e,de,Se,le,V,pe,S.data)}A.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,P),t.pixelStorei(s.UNPACK_SKIP_PIXELS,U),t.pixelStorei(s.UNPACK_SKIP_ROWS,H)}}function Ze(A,S,V){let pe=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(pe=s.TEXTURE_3D);let ie=Me(A,S),ve=S.source;t.bindTexture(pe,A.__webglTexture,s.TEXTURE0+V);let O=n.get(ve);if(ve.version!==O.__version||ie===!0){if(t.activeTexture(s.TEXTURE0+V),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let le=dt.getPrimaries(dt.workingColorSpace),ae=S.colorSpace===Mi?null:dt.getPrimaries(S.colorSpace),we=S.colorSpace===Mi||le===ae?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,we)}t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment);let U=x(S.image,!1,i.maxTextureSize);U=ge(S,U);let H=r.convert(S.format,S.colorSpace),L=r.convert(S.type),Q=w(S.internalFormat,H,L,S.normalized,S.colorSpace,S.isVideoTexture);ke(pe,S);let q,xe=S.mipmaps,he=S.isVideoTexture!==!0,_e=O.__version===void 0||ie===!0,de=ve.dataReady,Se=b(S,U);if(S.isDepthTexture)Q=v(S.format===Cs,S.type),_e&&(he?t.texStorage2D(s.TEXTURE_2D,1,Q,U.width,U.height):t.texImage2D(s.TEXTURE_2D,0,Q,U.width,U.height,0,H,L,null));else if(S.isDataTexture)if(xe.length>0){he&&_e&&t.texStorage2D(s.TEXTURE_2D,Se,Q,xe[0].width,xe[0].height);for(let le=0,ae=xe.length;le<ae;le++)q=xe[le],he?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,q.width,q.height,H,L,q.data):t.texImage2D(s.TEXTURE_2D,le,Q,q.width,q.height,0,H,L,q.data);S.generateMipmaps=!1}else he?(_e&&t.texStorage2D(s.TEXTURE_2D,Se,Q,U.width,U.height),de&&Fe(S,U,H,L)):t.texImage2D(s.TEXTURE_2D,0,Q,U.width,U.height,0,H,L,U.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){he&&_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Q,xe[0].width,xe[0].height,U.depth);for(let le=0,ae=xe.length;le<ae;le++)if(q=xe[le],S.format!==Gi)if(H!==null)if(he){if(de)if(S.layerUpdates.size>0){let we=kd(q.width,q.height,S.format,S.type);for(let ue of S.layerUpdates){let Ce=q.data.subarray(ue*we/q.data.BYTES_PER_ELEMENT,(ue+1)*we/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,ue,q.width,q.height,1,H,Ce)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,U.depth,H,q.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,Q,q.width,q.height,U.depth,0,q.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?de&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,q.width,q.height,U.depth,H,L,q.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,Q,q.width,q.height,U.depth,0,H,L,q.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{he&&_e&&t.texStorage2D(s.TEXTURE_2D,Se,Q,xe[0].width,xe[0].height);for(let le=0,ae=xe.length;le<ae;le++)q=xe[le],S.format!==Gi?H!==null?he?de&&t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,q.width,q.height,H,q.data):t.compressedTexImage2D(s.TEXTURE_2D,le,Q,q.width,q.height,0,q.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,q.width,q.height,H,L,q.data):t.texImage2D(s.TEXTURE_2D,le,Q,q.width,q.height,0,H,L,q.data)}else if(S.isDataArrayTexture)if(he){if(_e&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Se,Q,U.width,U.height,U.depth),de)if(S.layerUpdates.size>0){let le=kd(U.width,U.height,S.format,S.type);for(let ae of S.layerUpdates){let we=U.data.subarray(ae*le/U.data.BYTES_PER_ELEMENT,(ae+1)*le/U.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ae,U.width,U.height,1,H,L,we)}S.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,U.width,U.height,U.depth,H,L,U.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,U.width,U.height,U.depth,0,H,L,U.data);else if(S.isData3DTexture)he?(_e&&t.texStorage3D(s.TEXTURE_3D,Se,Q,U.width,U.height,U.depth),de&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,U.width,U.height,U.depth,H,L,U.data)):t.texImage3D(s.TEXTURE_3D,0,Q,U.width,U.height,U.depth,0,H,L,U.data);else if(S.isFramebufferTexture){if(_e)if(he)t.texStorage2D(s.TEXTURE_2D,Se,Q,U.width,U.height);else{let le=U.width,ae=U.height;for(let we=0;we<Se;we++)t.texImage2D(s.TEXTURE_2D,we,Q,le,ae,0,H,L,null),le>>=1,ae>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in s){let le=s.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),U.parentNode!==le){le.appendChild(U),d.add(S),le.onpaint=ae=>{let we=ae.changedElements;for(let ue of d)we.includes(ue.image)&&(ue.needsUpdate=!0)},le.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,U);else{let we=s.RGBA,ue=s.RGBA,Ce=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,we,ue,Ce,U)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(xe.length>0){if(he&&_e){let le=Re(xe[0]);t.texStorage2D(s.TEXTURE_2D,Se,Q,le.width,le.height)}for(let le=0,ae=xe.length;le<ae;le++)q=xe[le],he?de&&t.texSubImage2D(s.TEXTURE_2D,le,0,0,H,L,q):t.texImage2D(s.TEXTURE_2D,le,Q,H,L,q);S.generateMipmaps=!1}else if(he){if(_e){let le=Re(U);t.texStorage2D(s.TEXTURE_2D,Se,Q,le.width,le.height)}de&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,H,L,U)}else t.texImage2D(s.TEXTURE_2D,0,Q,H,L,U);M(S)&&S.mipmapsAutoUpdate===!0&&y(pe),O.__version=ve.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function J(A,S,V){if(S.image.length!==6)return;let pe=Me(A,S),ie=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,A.__webglTexture,s.TEXTURE0+V);let ve=n.get(ie);if(ie.version!==ve.__version||pe===!0){t.activeTexture(s.TEXTURE0+V);let O=dt.getPrimaries(dt.workingColorSpace),P=S.colorSpace===Mi?null:dt.getPrimaries(S.colorSpace),U=S.colorSpace===Mi||O===P?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let H=S.isCompressedTexture||S.image[0].isCompressedTexture,L=S.image[0]&&S.image[0].isDataTexture,Q=[];for(let ue=0;ue<6;ue++)!H&&!L?Q[ue]=x(S.image[ue],!0,i.maxCubemapSize):Q[ue]=L?S.image[ue].image:S.image[ue],Q[ue]=ge(S,Q[ue]);let q=Q[0],xe=r.convert(S.format,S.colorSpace),he=r.convert(S.type),_e=w(S.internalFormat,xe,he,S.normalized,S.colorSpace),de=S.isVideoTexture!==!0,Se=ve.__version===void 0||pe===!0,le=ie.dataReady,ae=b(S,q);ke(s.TEXTURE_CUBE_MAP,S);let we;if(S.isDepthTexture){if(_e=v(S.format===Cs,S.type),Se)if(de)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,_e,q.width,q.height);else for(let ue=0;ue<6;ue++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,_e,q.width,q.height,0,xe,he,null)}else if(H){de&&Se&&t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,_e,q.width,q.height);for(let ue=0;ue<6;ue++){we=Q[ue].mipmaps;for(let Ce=0;Ce<we.length;Ce++){let Je=we[Ce];S.format!==Gi?xe!==null?de?le&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,Je.width,Je.height,xe,Je.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,_e,Je.width,Je.height,0,Je.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):de?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,0,0,Je.width,Je.height,xe,he,Je.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce,_e,Je.width,Je.height,0,xe,he,Je.data)}}}else{if(we=S.mipmaps,de&&Se){we.length>0&&ae++;let ue=Re(Q[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,ae,_e,ue.width,ue.height)}for(let ue=0;ue<6;ue++)if(L){de?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Q[ue].width,Q[ue].height,xe,he,Q[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,_e,Q[ue].width,Q[ue].height,0,xe,he,Q[ue].data);for(let Ce=0;Ce<we.length;Ce++){let Ye=we[Ce].image[ue].image;de?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,Ye.width,Ye.height,xe,he,Ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,_e,Ye.width,Ye.height,0,xe,he,Ye.data)}}else{de?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,xe,he,Q[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,_e,xe,he,Q[ue]);for(let Ce=0;Ce<we.length;Ce++){let Je=we[Ce];de?le&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,0,0,xe,he,Je.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,Ce+1,_e,xe,he,Je.image[ue])}}}M(S)&&S.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ve.__version=ie.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function Be(A,S,V,pe,ie,ve){let O=r.convert(V.format,V.colorSpace),P=r.convert(V.type),U=w(V.internalFormat,O,P,V.normalized,V.colorSpace),H=n.get(S),L=n.get(V);if(L.__renderTarget=S,!H.__hasExternalTextures){let Q=Math.max(1,S.width>>ve),q=Math.max(1,S.height>>ve);ie===s.TEXTURE_3D||ie===s.TEXTURE_2D_ARRAY?t.texImage3D(ie,ve,U,Q,q,S.depth,0,O,P,null):t.texImage2D(ie,ve,U,Q,q,0,O,P,null)}t.bindFramebuffer(s.FRAMEBUFFER,A),oe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ie,L.__webglTexture,0,K(S)):(ie===s.TEXTURE_2D||ie>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,ie,L.__webglTexture,ve),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(A,S,V){if(s.bindRenderbuffer(s.RENDERBUFFER,A),S.depthBuffer){let pe=S.depthTexture,ie=pe&&pe.isDepthTexture?pe.type:null,ve=v(S.stencilBuffer,ie),O=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;oe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K(S),ve,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,K(S),ve,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,ve,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,O,s.RENDERBUFFER,A)}else{let pe=S.textures;for(let ie=0;ie<pe.length;ie++){let ve=pe[ie],O=r.convert(ve.format,ve.colorSpace),P=r.convert(ve.type),U=w(ve.internalFormat,O,P,ve.normalized,ve.colorSpace);oe(S)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K(S),U,S.width,S.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,K(S),U,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,U,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function mt(A,S,V){let pe=S.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(S.depthTexture);ie.__renderTarget=S;let ve=pe?S.depthTexture.image[0]:S.depthTexture.image;(!ie.__webglTexture||ve.width!==S.width||ve.height!==S.height)&&(ve.width=S.width,ve.height=S.height,S.depthTexture.needsUpdate=!0),pe?ce(S.depthTexture,0):be(S.depthTexture,0);let O=ie.__webglTexture,P=K(S),U=pe?s.TEXTURE_CUBE_MAP_POSITIVE_X+V:s.TEXTURE_2D,H=S.depthTexture.format===Cs?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(S.depthTexture.format===bs)oe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,H,U,O,0,P):s.framebufferTexture2D(s.FRAMEBUFFER,H,U,O,0);else if(S.depthTexture.format===Cs)oe(S)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,H,U,O,0,P):s.framebufferTexture2D(s.FRAMEBUFFER,H,U,O,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(A){let S=n.get(A),V=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){let pe=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),pe){let ie=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,pe.removeEventListener("dispose",ie)};pe.addEventListener("dispose",ie),S.__depthDisposeCallback=ie}S.__boundDepthTexture=pe}if(A.depthTexture&&!S.__autoAllocateDepthBuffer)if(V)for(let pe=0;pe<6;pe++)mt(S.__webglFramebuffer[pe],A,pe);else A.texture.mipmaps.length>0?mt(S.__webglFramebuffer[0],A,0):mt(S.__webglFramebuffer,A,0);else if(V){S.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[pe]),S.__webglDepthbuffer[pe]===void 0)S.__webglDepthbuffer[pe]=s.createRenderbuffer(),ut(S.__webglDepthbuffer[pe],A,!1);else{let ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ve)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ut(S.__webglDepthbuffer,A,!1);else{let ie=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,ie,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(A,S,V){let pe=n.get(A);S!==void 0&&Be(pe.__webglFramebuffer,A,A.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&je(A)}function vt(A){let S=A.texture,V=n.get(A),pe=n.get(S);A.addEventListener("dispose",F),I(A);let ie=A.textures,ve=A.isWebGLCubeRenderTarget===!0,O=ie.length>1;if(O||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=S.version,o.memory.textures++),ve){V.__webglFramebuffer=[];for(let P=0;P<6;P++)if(S.mipmaps.length>0){V.__webglFramebuffer[P]=[];for(let U=0;U<S.mipmaps.length;U++)V.__webglFramebuffer[P][U]=s.createFramebuffer()}else V.__webglFramebuffer[P]=s.createFramebuffer()}else{if(S.mipmaps.length>0){V.__webglFramebuffer=[];for(let P=0;P<S.mipmaps.length;P++)V.__webglFramebuffer[P]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(O)for(let P=0,U=ie.length;P<U;P++){let H=n.get(ie[P]);H.__webglTexture===void 0&&(H.__webglTexture=s.createTexture(),o.memory.textures++)}if(A.samples>0&&oe(A)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let P=0;P<ie.length;P++){let U=ie[P];V.__webglColorRenderbuffer[P]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[P]);let H=r.convert(U.format,U.colorSpace),L=r.convert(U.type),Q=w(U.internalFormat,H,L,U.normalized,U.colorSpace,A.isXRRenderTarget===!0),q=K(A);s.renderbufferStorageMultisample(s.RENDERBUFFER,q,Q,A.width,A.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+P,s.RENDERBUFFER,V.__webglColorRenderbuffer[P])}s.bindRenderbuffer(s.RENDERBUFFER,null),A.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ve){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),ke(s.TEXTURE_CUBE_MAP,S);for(let P=0;P<6;P++)if(S.mipmaps.length>0)for(let U=0;U<S.mipmaps.length;U++)Be(V.__webglFramebuffer[P][U],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+P,U);else Be(V.__webglFramebuffer[P],A,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+P,0);M(S)?y(s.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}else if(O){for(let P=0,U=ie.length;P<U;P++){let H=ie[P],L=n.get(H),Q=s.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(Q,L.__webglTexture),ke(Q,H),Be(V.__webglFramebuffer,A,H,s.COLOR_ATTACHMENT0+P,Q,0),M(H)&&y(Q)}t.unbindTexture()}else{let P=s.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(P=A.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(P,pe.__webglTexture),ke(P,S),S.mipmaps.length>0)for(let U=0;U<S.mipmaps.length;U++)Be(V.__webglFramebuffer[U],A,S,s.COLOR_ATTACHMENT0,P,U);else Be(V.__webglFramebuffer,A,S,s.COLOR_ATTACHMENT0,P,0);M(S)?y(P):S.mipmaps.length>0&&s.texParameteri(P,s.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&je(A)}function k(A){let S=A.textures;for(let V=0,pe=S.length;V<pe;V++){let ie=S[V];if(M(ie)&&ie.mipmapsAutoUpdate===!0){let ve=T(A),O=n.get(ie).__webglTexture;t.bindTexture(ve,O),y(ve),t.unbindTexture()}}}let ct=[];function tt(A){if(A.samples>0){if(oe(A)===!1){let S=A.textures,V=A.width,pe=A.height,ie=s.COLOR_BUFFER_BIT,ve=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,O=n.get(A),P=S.length>1;if(P)for(let H=0;H<S.length;H++)t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,O.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglFramebuffer);for(let H=0;H<S.length;H++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ie|=s.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ie|=s.STENCIL_BUFFER_BIT)),P){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,O.__webglColorRenderbuffer[H]);let L=n.get(S[H]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,L,0)}s.blitFramebuffer(0,0,V,pe,0,0,V,pe,ie,s.NEAREST),l===!0&&(ct.length=0,ct.push(s.COLOR_ATTACHMENT0+H),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&ct.push(ve),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ct))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),P)for(let H=0;H<S.length;H++){t.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.RENDERBUFFER,O.__webglColorRenderbuffer[H]);let L=n.get(S[H]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,O.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+H,s.TEXTURE_2D,L,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,O.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let S=A.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function K(A){return Math.min(i.maxSamples,A.samples)}function oe(A){let S=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function fe(A){let S=o.render.frame;u.get(A)!==S&&(u.set(A,S),A.update())}function ge(A,S){let V=A.colorSpace,pe=A.format,ie=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||V!==Ha&&V!==Mi&&(dt.getTransfer(V)===Ct?(pe!==Gi||ie!==Si)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Qe("WebGLTextures: Unsupported texture color space:",V)),S}function Re(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Le,this.resetTextureUnits=R,this.getTextureUnits=j,this.setTextureUnits=me,this.setTexture2D=be,this.setTexture2DArray=Ee,this.setTexture3D=ne,this.setTextureCube=ce,this.rebindTextures=Tt,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=tt,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=Be,this.useMultisampledRTT=oe,this.dispose=W}function lw(s,e){function t(n,i=Mi){let r,o=dt.getTransfer(i);if(n===Si)return s.UNSIGNED_BYTE;if(n===Tu)return s.UNSIGNED_SHORT_4_4_4_4;if(n===wu)return s.UNSIGNED_SHORT_5_5_5_1;if(n===bd)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Td)return s.UNSIGNED_INT_10F_11F_11F_REV;if(n===Sd)return s.BYTE;if(n===Md)return s.SHORT;if(n===ko)return s.UNSIGNED_SHORT;if(n===bu)return s.INT;if(n===Hi)return s.UNSIGNED_INT;if(n===Vi)return s.FLOAT;if(n===on)return s.HALF_FLOAT;if(n===wd)return s.ALPHA;if(n===Ed)return s.RGB;if(n===Gi)return s.RGBA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Cs)return s.DEPTH_STENCIL;if(n===Ad)return s.RED;if(n===Eu)return s.RED_INTEGER;if(n===ar)return s.RG;if(n===Au)return s.RG_INTEGER;if(n===Cu)return s.RGBA_INTEGER;if(n===ul||n===hl||n===fl||n===dl)if(o===Ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ru||n===Pu||n===Iu||n===Lu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Pu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Iu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Lu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Du||n===Nu||n===Fu||n===Uu||n===Ou||n===pl||n===Bu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Du||n===Nu)return o===Ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Uu)return r.COMPRESSED_R11_EAC;if(n===Ou)return r.COMPRESSED_SIGNED_R11_EAC;if(n===pl)return r.COMPRESSED_RG11_EAC;if(n===Bu)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===zu||n===ku||n===Hu||n===Vu||n===Gu||n===Wu||n===Xu||n===qu||n===Yu||n===$u||n===Zu||n===Ju||n===Ku||n===Qu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ku)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Hu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Gu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===$u)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ju)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ku)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qu)return o===Ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ju||n===eh||n===th)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===ju)return o===Ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===eh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===th)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nh||n===ih||n===ml||n===sh)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===nh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ih)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ml)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:t}}function fw(s,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Od(s)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function i(m,g,x,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&h(m,g,y)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&a(m,g)):g.isPointsMaterial?l(m,g,x,M):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Mn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Mn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let x=e.get(g),M=x.envMap,y=x.envMapRotation;M&&(m.envMap.value=M,m.envMapRotation.value.setFromMatrix4(hw.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(h_),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function a(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,x,M){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*x,m.scale.value=M*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function h(m,g,x){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Mn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let x=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function dw(s,e,t,n){let i={},r={};function o(x,M){let y=M.program;n.uniformBlockBinding(x,y,i[x.id])}function a(x,M){let y=i[x.id];y===void 0&&(p(x),y=l(x),i[x.id]=y,x.addEventListener("dispose",m));let T=M.program;n.updateUBOMapping(x,T);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let M=s.createBuffer(),y=x.__size,T=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),M}function c(x){let M=i[x.id],y=x.uniforms,T=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let w=0,v=y.length;w<v;w++){let b=y[w];if(Array.isArray(b))for(let I=0,C=b.length;I<C;I++)u(b[I],w,I,T);else u(b,w,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,M,y,T){if(f(x,M,y,T)===!0){let w=x.__offset,v=x.value;if(Array.isArray(v)){let b=0;for(let I=0;I<v.length;I++){let C=v[I],N=_(C,!0);d(C,x.__data,b),b+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,x.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,w,x.__data)}}function d(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function f(x,M,y,T){let w=x.value,v=M+"_"+y;if(Array.isArray(w)){T[v]===void 0&&(T[v]=[]);let b=T[v],I=!1;for(let C=0;C<w.length;C++)h(w[C],b,C)===!0&&(I=!0);return I}return h(w,T,v)}function h(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let T=M[y];if(typeof x=="number"||typeof x=="boolean"){if(T!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(T.equals(x)===!1)return T.copy(x),!0}}return!1}function p(x){let M=x.uniforms,y=0,T=16;for(let v=0,b=M.length;v<b;v++){let I=Array.isArray(M[v])?M[v]:[M[v]];for(let C=0,N=I.length;C<N;C++){let F=I[C],G=Array.isArray(F.value)?F.value:[F.value],D=Array.isArray(M[v])||Array.isArray(F.value),W=y;for(let B=0,re=G.length;B<re;B++){let Y=G[B],R=_(Y,D),j=y%T,me=j%R.boundary,Le=j+me;y+=me,Le!==0&&T-Le<R.storage&&(y+=T-Le),B===0&&(W=y),y+=R.storage}let Z=F.type==="int"?Int32Array:F.type==="uint"?Uint32Array:Float32Array;F.__data=new Z((y-W)/Float32Array.BYTES_PER_ELEMENT),F.__offset=W}}let w=y%T;return w>0&&(y+=T-w),x.__size=y,x.__cache={},this}function _(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function m(x){let M=x.target;M.removeEventListener("dispose",m),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(let x in i)s.deleteBuffer(i[x]);i={},r={}}return{bind:o,update:a,dispose:g}}function mw(){return ns===null&&(ns=new nu(pw,16,16,ar,on),ns.name="DFG_LUT",ns.minFilter=An,ns.magFilter=An,ns.wrapS=Qi,ns.wrapT=Qi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var LS,DS,NS,FS,US,OS,BS,zS,kS,HS,VS,GS,WS,XS,qS,YS,$S,ZS,JS,KS,QS,jS,eM,tM,nM,iM,sM,rM,oM,aM,lM,cM,uM,hM,fM,dM,pM,mM,gM,_M,vM,xM,yM,SM,MM,bM,TM,wM,EM,AM,CM,RM,PM,IM,LM,DM,NM,FM,UM,OM,BM,zM,kM,HM,VM,GM,WM,XM,qM,YM,$M,ZM,JM,KM,QM,jM,e1,t1,n1,i1,s1,r1,o1,a1,l1,c1,u1,h1,f1,d1,p1,m1,g1,_1,v1,x1,y1,S1,M1,b1,T1,w1,E1,A1,C1,R1,P1,I1,L1,D1,N1,F1,U1,O1,B1,z1,k1,H1,V1,G1,W1,X1,q1,Y1,$1,Z1,J1,K1,Q1,j1,eb,tb,nb,ib,sb,rb,ob,ab,lb,cb,ub,ot,De,is,rh,hb,n_,xl,N0,_b,vb,i_,s_,xb,yb,Sb,ah,Lb,r_,o_,a_,l_,c_,u_,B0,z0,k0,H0,V0,Zd,Jd,Kd,Yd,Vo,ST,MT,X0,ET,oh,LT,NT,UT,BT,kT,GT,jd,ep,KT,tw,nw,iw,sw,e_,_l,$d,cw,uw,tp,np,hw,h_,pw,ns,lh,ss=zt(()=>{qd();qd();LS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,DS=`#ifdef USE_ALPHAHASH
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
#endif`,NS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,FS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,US=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,OS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,BS=`#ifdef USE_AOMAP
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
#endif`,zS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kS=`#ifdef USE_BATCHING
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
#endif`,HS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,VS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,WS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,XS=`#ifdef USE_IRIDESCENCE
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
#endif`,qS=`#ifdef USE_BUMPMAP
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
#endif`,YS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$S=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,KS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,QS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,jS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,tM=`#define PI 3.141592653589793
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
} // validated`,nM=`vec3 transformedNormal = objectNormal;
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
#endif`,iM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,aM="gl_FragColor = linearToOutputTexel( gl_FragColor );",lM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cM=`#ifdef USE_ENVMAP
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
#endif`,uM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hM=`#ifdef USE_ENVMAP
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
#endif`,fM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dM=`#ifdef USE_ENVMAP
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
#endif`,pM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_M=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vM=`#ifdef USE_GRADIENTMAP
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
}`,xM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,bM=`#ifdef USE_ENVMAP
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
#endif`,TM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,EM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CM=`PhysicalMaterial material;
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
#endif`,RM=`uniform sampler2D dfgLUT;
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
}`,PM=`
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
#endif`,IM=`#if defined( RE_IndirectDiffuse )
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
#endif`,LM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,DM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,NM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,UM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,HM=`#if defined( USE_POINTS_UV )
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
#endif`,VM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,GM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XM=`#if defined( USE_MORPHCOLORS )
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
#endif`,qM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YM=`#ifdef USE_MORPHTARGETS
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
#endif`,$M=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,JM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,KM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e1=`#ifdef USE_NORMALMAP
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
#endif`,t1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,n1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,i1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,s1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,r1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,a1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,l1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,c1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,h1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,d1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,p1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,g1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v1=`#ifdef USE_SKINNING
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
#endif`,x1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,y1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,M1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,b1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,T1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,w1=`#ifdef USE_TRANSMISSION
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
#endif`,E1=`#ifdef USE_TRANSMISSION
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
#endif`,A1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,R1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,L1=`uniform sampler2D t2D;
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
}`,D1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,N1=`uniform float backgroundBlurriness;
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
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O1=`#include <common>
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
}`,B1=`#if DEPTH_PACKING == 3200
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
}`,z1=`#define DISTANCE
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
}`,k1=`#define DISTANCE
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
}`,H1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,G1=`uniform float scale;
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
}`,W1=`uniform vec3 diffuse;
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
}`,X1=`#include <common>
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
}`,q1=`uniform vec3 diffuse;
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
}`,Y1=`#define LAMBERT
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
}`,$1=`#define LAMBERT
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
}`,Z1=`#define MATCAP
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
}`,J1=`#define MATCAP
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
}`,K1=`#define NORMAL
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
}`,Q1=`#define NORMAL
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
}`,j1=`#define PHONG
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
}`,eb=`#define PHONG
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
}`,tb=`#define STANDARD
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
}`,nb=`#define STANDARD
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
}`,ib=`#define TOON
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
}`,sb=`#define TOON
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
}`,rb=`uniform float size;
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
}`,ob=`uniform vec3 diffuse;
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
}`,ab=`#include <common>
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
}`,lb=`uniform vec3 color;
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
}`,cb=`uniform float rotation;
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
}`,ub=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:LS,alphahash_pars_fragment:DS,alphamap_fragment:NS,alphamap_pars_fragment:FS,alphatest_fragment:US,alphatest_pars_fragment:OS,aomap_fragment:BS,aomap_pars_fragment:zS,batching_pars_vertex:kS,batching_vertex:HS,begin_vertex:VS,beginnormal_vertex:GS,bsdfs:WS,iridescence_fragment:XS,bumpmap_pars_fragment:qS,clipping_planes_fragment:YS,clipping_planes_pars_fragment:$S,clipping_planes_pars_vertex:ZS,clipping_planes_vertex:JS,color_fragment:KS,color_pars_fragment:QS,color_pars_vertex:jS,color_vertex:eM,common:tM,defaultnormal_vertex:nM,displacementmap_pars_vertex:iM,displacementmap_vertex:sM,emissivemap_fragment:rM,emissivemap_pars_fragment:oM,colorspace_fragment:aM,colorspace_pars_fragment:lM,envmap_fragment:cM,envmap_common_pars_fragment:uM,envmap_pars_fragment:hM,envmap_pars_vertex:fM,envmap_physical_pars_fragment:bM,envmap_vertex:dM,fog_vertex:pM,fog_pars_vertex:mM,fog_fragment:gM,fog_pars_fragment:_M,gradientmap_pars_fragment:vM,lightmap_pars_fragment:xM,lights_lambert_fragment:yM,lights_lambert_pars_fragment:SM,lights_pars_begin:MM,lights_toon_fragment:TM,lights_toon_pars_fragment:wM,lights_phong_fragment:EM,lights_phong_pars_fragment:AM,lights_physical_fragment:CM,lights_physical_pars_fragment:RM,lights_fragment_begin:PM,lights_fragment_maps:IM,lights_fragment_end:LM,lightprobes_pars_fragment:DM,logdepthbuf_fragment:NM,logdepthbuf_pars_fragment:FM,logdepthbuf_pars_vertex:UM,logdepthbuf_vertex:OM,map_fragment:BM,map_pars_fragment:zM,map_particle_fragment:kM,map_particle_pars_fragment:HM,metalnessmap_fragment:VM,metalnessmap_pars_fragment:GM,morphinstance_vertex:WM,morphcolor_vertex:XM,morphnormal_vertex:qM,morphtarget_pars_vertex:YM,morphtarget_vertex:$M,normal_fragment_begin:ZM,normal_fragment_maps:JM,normal_pars_fragment:KM,normal_pars_vertex:QM,normal_vertex:jM,normalmap_pars_fragment:e1,clearcoat_normal_fragment_begin:t1,clearcoat_normal_fragment_maps:n1,clearcoat_pars_fragment:i1,iridescence_pars_fragment:s1,opaque_fragment:r1,packing:o1,premultiplied_alpha_fragment:a1,project_vertex:l1,dithering_fragment:c1,dithering_pars_fragment:u1,roughnessmap_fragment:h1,roughnessmap_pars_fragment:f1,shadowmap_pars_fragment:d1,shadowmap_pars_vertex:p1,shadowmap_vertex:m1,shadowmask_pars_fragment:g1,skinbase_vertex:_1,skinning_pars_vertex:v1,skinning_vertex:x1,skinnormal_vertex:y1,specularmap_fragment:S1,specularmap_pars_fragment:M1,tonemapping_fragment:b1,tonemapping_pars_fragment:T1,transmission_fragment:w1,transmission_pars_fragment:E1,uv_pars_fragment:A1,uv_pars_vertex:C1,uv_vertex:R1,worldpos_vertex:P1,background_vert:I1,background_frag:L1,backgroundCube_vert:D1,backgroundCube_frag:N1,cube_vert:F1,cube_frag:U1,depth_vert:O1,depth_frag:B1,distance_vert:z1,distance_frag:k1,equirect_vert:H1,equirect_frag:V1,linedashed_vert:G1,linedashed_frag:W1,meshbasic_vert:X1,meshbasic_frag:q1,meshlambert_vert:Y1,meshlambert_frag:$1,meshmatcap_vert:Z1,meshmatcap_frag:J1,meshnormal_vert:K1,meshnormal_frag:Q1,meshphong_vert:j1,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ob,shadow_vert:ab,shadow_frag:lb,sprite_vert:cb,sprite_frag:ub},De={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},is={basic:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Vn([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Vn([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Vn([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new qe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Vn([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Vn([De.points,De.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Vn([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Vn([De.common,De.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Vn([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Vn([De.sprite,De.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distance:{uniforms:Vn([De.common,De.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distance_vert,fragmentShader:ot.distance_frag},shadow:{uniforms:Vn([De.lights,De.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};is.physical={uniforms:Vn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new et},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};rh={r:0,b:0,g:0},hb=new kt,n_=new et;n_.set(-1,0,0,0,1,0,0,0,1);xl=class extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Ka(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new No(5,5,5),r=new bt({name:"CubemapFromEquirect",uniforms:Hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:Es});r.uniforms.tEquirect.value=t;let o=new Pt(i,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=An),new Oo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},N0=256,_b=3,vb=20,i_=256,s_=16,xb=3,yb=new X,Sb=new qe,ah=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Oo(1,10,null),this._boxMesh=new Pt(new No(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=yb}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,h=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Sb));let m=new Oo(n,i,u);return m.position.copy(a),m.update(l,e),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=h,l.autoClearStencil=p,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(N0,Fd(e))}_fromTexture(e,t){e.mapping===zr||e.mapping===zo?this._setSize(e.image.length===0?N0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=F0(e,!1,!1),n=Math.log2(e)-_b;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=F0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===zr||e.mapping===zo?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=U0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Mb(),this._integrationMaterial=bb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/s_);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-xb)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(i_*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Tb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};Lb={[dd]:"LINEAR_TONE_MAPPING",[pd]:"REINHARD_TONE_MAPPING",[md]:"CINEON_TONE_MAPPING",[gd]:"ACES_FILMIC_TONE_MAPPING",[vd]:"AGX_TONE_MAPPING",[xd]:"NEUTRAL_TONE_MAPPING",[_d]:"CUSTOM_TONE_MAPPING"};r_=new Cn,o_=new ws(1,1),a_=new Qa(1),l_=new Xa,c_=new tu,u_=new Ka,B0=[],z0=[],k0=new Float32Array(16),H0=new Float32Array(9),V0=new Float32Array(4);Zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=jb(t.type)}},Jd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xT(t.type)}},Kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Yd=/(\w+)(\])?(\[|\.)?/g;Vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);yT(a,l,this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};ST=37297,MT=0;X0=new et;ET={[dd]:"Linear",[pd]:"Reinhard",[md]:"Cineon",[gd]:"ACESFilmic",[vd]:"AgX",[xd]:"Neutral",[_d]:"Custom"};oh=new X;LT=/^[ \t]*#include +<([\w\d./]+)>/gm;NT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;UT={[al]:"SHADOWMAP_TYPE_PCF",[Bo]:"SHADOWMAP_TYPE_VSM"};BT={[zo]:"ENVMAP_MODE_REFRACTION"};kT={[fd]:"ENVMAP_BLENDING_MULTIPLY",[c0]:"ENVMAP_BLENDING_MIX",[u0]:"ENVMAP_BLENDING_ADD"};GT=0,jd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ep(e),t.set(e,n)),n}},ep=class{constructor(e){this.id=GT++,this.code=e,this.usedTimes=0}};KT=0;tw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,nw=`uniform sampler2D shadow_pass;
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
}`,iw=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],sw=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],e_=new kt,_l=new X,$d=new X;cw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,uw=`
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

}`,tp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ja(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:cw,fragmentShader:uw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pt(new Di(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},np=class extends ji{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,d=null,f=null,h=null,p=null,_=typeof XRWebGLBinding<"u",m=new tp,g={},x=t.getContextAttributes(),M=null,y=null,T=[],w=[],v=new Xe,b=null,I=null,C=new kn;C.viewport=new Ht;let N=new kn;N.viewport=new Ht;let F=[C,N],G=new vu,D=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let be=T[ee];return be===void 0&&(be=new Lo,T[ee]=be),be.getTargetRaySpace()},this.getControllerGrip=function(ee){let be=T[ee];return be===void 0&&(be=new Lo,T[ee]=be),be.getGripSpace()},this.getHand=function(ee){let be=T[ee];return be===void 0&&(be=new Lo,T[ee]=be),be.getHandSpace()};function Z(ee){let be=w.indexOf(ee.inputSource);if(be===-1)return;let Ee=T[be];Ee!==void 0&&(Ee.update(ee.inputSource,ee.frame,c||o),Ee.dispatchEvent({type:ee.type,data:ee.inputSource}))}function B(){i.removeEventListener("select",Z),i.removeEventListener("selectstart",Z),i.removeEventListener("selectend",Z),i.removeEventListener("squeeze",Z),i.removeEventListener("squeezestart",Z),i.removeEventListener("squeezeend",Z),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",re);for(let ee=0;ee<T.length;ee++){let be=w[ee];be!==null&&(w[ee]=null,T[ee].disconnect(be))}D=null,W=null,m.reset();for(let ee in g)delete g[ee];if(e.setRenderTarget(M),h=null,f=null,d=null,i=null,y=null,Le.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(v.width,v.height,!1),I!==null){let ee=I.camera;ee.fov=I.fov,ee.zoom=I.zoom,ee.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return d===null&&_&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return p},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(M=e.getRenderTarget(),i.addEventListener("select",Z),i.addEventListener("selectstart",Z),i.addEventListener("selectend",Z),i.addEventListener("squeeze",Z),i.addEventListener("squeezestart",Z),i.addEventListener("squeezeend",Z),i.addEventListener("end",B),i.addEventListener("inputsourceschange",re),x.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,ne=null,ce=null;x.depth&&(ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=x.stencil?Cs:bs,ne=x.stencil?kr:Hi);let ye={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(ye),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),y=new Jt(f.textureWidth,f.textureHeight,{format:Gi,type:Si,depthTexture:new ws(f.textureWidth,f.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ee={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};h=new XRWebGLLayer(i,t,Ee),i.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),y=new Jt(h.framebufferWidth,h.framebufferHeight,{format:Gi,type:Si,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Le.setContext(i),Le.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function re(ee){for(let be=0;be<ee.removed.length;be++){let Ee=ee.removed[be],ne=w.indexOf(Ee);ne>=0&&(w[ne]=null,T[ne].disconnect(Ee))}for(let be=0;be<ee.added.length;be++){let Ee=ee.added[be],ne=w.indexOf(Ee);if(ne===-1){for(let ye=0;ye<T.length;ye++)if(ye>=w.length){w.push(Ee),ne=ye;break}else if(w[ye]===null){w[ye]=Ee,ne=ye;break}if(ne===-1)break}let ce=T[ne];ce&&ce.connect(Ee)}}function Y(ee,be){be===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(be.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;let be=ee.near,Ee=ee.far;m.texture!==null&&(m.depthNear>0&&(be=m.depthNear),m.depthFar>0&&(Ee=m.depthFar)),G.near=N.near=C.near=be,G.far=N.far=C.far=Ee,(D!==G.near||W!==G.far)&&(i.updateRenderState({depthNear:G.near,depthFar:G.far}),D=G.near,W=G.far),G.layers.mask=ee.layers.mask|6,C.layers.mask=G.layers.mask&-5,N.layers.mask=G.layers.mask&-3;let ne=ee.parent,ce=G.cameras;Y(G,ne);for(let ye=0;ye<ce.length;ye++)Y(ce[ye],ne);G.projectionMatrix.copy(C.projectionMatrix),G.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&ee.isPerspectiveCamera&&(I={camera:ee,fov:ee.fov,zoom:ee.zoom}),R(ee,G,ne)};function R(ee,be,Ee){Ee===null?ee.matrix.copy(be.matrixWorld):(ee.matrix.copy(Ee.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(be.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(be.projectionMatrix),ee.projectionMatrixInverse.copy(be.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Po*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return G},this.getFoveation=function(){if(!(f===null&&h===null))return l},this.setFoveation=function(ee){l=ee,f!==null&&(f.fixedFoveation=ee),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=ee)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(G)},this.getCameraTexture=function(ee){return g[ee]};let j=null;function me(ee,be){if(u=be.getViewerPose(c||o),p=be,u!==null){let Ee=u.views;h!==null&&(e.setRenderTargetFramebuffer(y,h.framebuffer),e.setRenderTarget(y));let ne=!1;Ee.length!==G.cameras.length&&(G.cameras.length=0,ne=!0);for(let Ae=0;Ae<Ee.length;Ae++){let ke=Ee[Ae],Me=null;if(h!==null)Me=h.getViewport(ke);else{let Fe=d.getViewSubImage(f,ke);Me=Fe.viewport,Ae===0&&(e.setRenderTargetTextures(y,Fe.colorTexture,Fe.depthStencilTexture),e.setRenderTarget(y))}let Te=F[Ae];Te===void 0&&(Te=new kn,Te.layers.enable(Ae),Te.viewport=new Ht,F[Ae]=Te),Te.matrix.fromArray(ke.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(ke.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Me.x,Me.y,Me.width,Me.height),Ae===0&&(G.matrix.copy(Te.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale)),ne===!0&&G.cameras.push(Te)}let ce=i.enabledFeatures;if(ce&&ce.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&_){d=n.getBinding();let Ae=d.getDepthInformation(Ee[0]);Ae&&Ae.isValid&&Ae.texture&&m.init(Ae,i.renderState)}if(ce&&ce.includes("camera-access")&&_){e.state.unbindTexture(),d=n.getBinding();for(let Ae=0;Ae<Ee.length;Ae++){let ke=Ee[Ae].camera;if(ke){let Me=g[ke];Me||(Me=new ja,g[ke]=Me);let Te=d.getCameraImage(ke);Me.sourceTexture=Te}}}}for(let Ee=0;Ee<T.length;Ee++){let ne=w[Ee],ce=T[Ee];ne!==null&&ce!==void 0&&ce.update(ne,be,c||o)}j&&j(ee,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),p=null}let Le=new t_;Le.setAnimationLoop(me),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}},hw=new kt,h_=new et;h_.set(-1,0,0,0,1,0,0,0,1);pw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;lh=class{constructor(e={}){let{canvas:t=S0(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:h=Si}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let _=h,m=new Set([Cu,Au,Eu]),g=new Set([Si,Hi,ko,kr,Tu,wu]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,w=null,v=[],b=[],I=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ts,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,F=null,G=null,D=null,W=null;this._outputColorSpace=jn;let Z=0,B=0,re=null,Y=-1,R=null,j=new Ht,me=new Ht,Le=null,ee=new qe(0),be=0,Ee=t.width,ne=t.height,ce=1,ye=null,Oe=null,Ae=new Ht(0,0,Ee,ne),ke=new Ht(0,0,Ee,ne),Me=!1,Te=new Ur,Fe=new iu,Ze=!1,J=!1,Be=new kt,ut=new X,mt=new Ht,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Tt=!1;function vt(){return re===null?ce:1}let k=n;function ct(E,z){return t.getContext(E,z)}let tt,K,oe,fe,ge,Re,A,S,V,pe,ie,ve,O,P,U,H,L,Q,q,xe,he,_e,de;try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",ue,!1),k===null){let z="webgl2";if(k=ct(z,E),k===null)throw ct(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(E){throw t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),Qe("WebGLRenderer: "+E.message),E}function Se(){tt=new Eb(k),tt.init(),he=new lw(k,tt),K=new mb(k,tt,e,he),oe=new ow(k,tt),K.reversedDepthBuffer&&f&&oe.buffers.depth.setReversed(!0),G=k.createFramebuffer(),D=k.createFramebuffer(),W=k.createFramebuffer(),fe=new Rb(k),ge=new qT,Re=new aw(k,tt,oe,ge,K,he,fe),A=new wb(C),S=new IS(k),_e=new db(k,S),V=new Ab(k,S,fe,_e),pe=new Ib(k,V,S,_e,fe),Q=new Pb(k,K,Re),U=new gb(ge),ie=new XT(C,A,tt,K,_e,U),ve=new fw(C,ge),O=new $T,P=new ew(tt),L=new fb(C,A,oe,pe,p,l),H=new rw(C,pe,K),de=new dw(k,fe,K,oe),q=new pb(k,tt,fe),xe=new Cb(k,tt,fe),fe.programs=ie.programs,C.capabilities=K,C.extensions=tt,C.properties=ge,C.renderLists=O,C.shadowMap=H,C.state=oe,C.info=fe}_!==Si&&(I=new Db(_,t.width,t.height,a,i,r));let le=new np(C,k);this.xr=le,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(E){E!==void 0&&(ce=E,this.setSize(Ee,ne,!1))},this.getSize=function(E){return E.set(Ee,ne)},this.setSize=function(E,z,se=!0){if(le.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=E,ne=z,t.width=Math.floor(E*ce),t.height=Math.floor(z*ce),se===!0&&(t.style.width=E+"px",t.style.height=z+"px"),I!==null&&I.setSize(t.width,t.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Ee*ce,ne*ce).floor()},this.setDrawingBufferSize=function(E,z,se){Ee=E,ne=z,ce=se,t.width=Math.floor(E*se),t.height=Math.floor(z*se),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(_===Si){Qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(j)},this.getViewport=function(E){return E.copy(Ae)},this.setViewport=function(E,z,se,$){E.isVector4?Ae.set(E.x,E.y,E.z,E.w):Ae.set(E,z,se,$),oe.viewport(j.copy(Ae).multiplyScalar(vt()).round())},this.getScissor=function(E){return E.copy(ke)},this.setScissor=function(E,z,se,$){E.isVector4?ke.set(E.x,E.y,E.z,E.w):ke.set(E,z,se,$),oe.scissor(me.copy(ke).multiplyScalar(vt()).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(E){oe.setScissorTest(Me=E)},this.setOpaqueSort=function(E){ye=E},this.setTransparentSort=function(E){Oe=E},this.getClearColor=function(E){return E.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,se=!0){let $=0;if(E){let te=!1;if(re!==null){let Ie=re.texture.format;te=m.has(Ie)}if(te){let Ie=re.texture.type,He=g.has(Ie),Pe=L.getClearColor(),Ne=L.getClearAlpha(),We=Pe.r,it=Pe.g,ht=Pe.b;He?(x[0]=We,x[1]=it,x[2]=ht,x[3]=Ne,k.clearBufferuiv(k.COLOR,0,x)):(M[0]=We,M[1]=it,M[2]=ht,M[3]=Ne,k.clearBufferiv(k.COLOR,0,M))}else $|=k.COLOR_BUFFER_BIT}z&&($|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),se&&($|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&k.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),F=E},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",ue,!1),L.dispose(),O.dispose(),P.dispose(),Re.dispose(),ge.dispose(),A.dispose(),pe.dispose(),V.dispose(),_e.dispose(),de.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Et),le.removeEventListener("sessionend",St),sn.stop()};function ae(E){E.preventDefault(),Dd("WebGLRenderer: Context Lost."),N=!0}function we(){Dd("WebGLRenderer: Context Restored."),N=!1;let E=fe.autoReset,z=H.enabled,se=H.autoUpdate,$=H.needsUpdate,te=H.type;Se(),fe.autoReset=E,H.enabled=z,H.autoUpdate=se,H.needsUpdate=$,H.type=te}function ue(E){Qe("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ce(E){let z=E.target;z.removeEventListener("dispose",Ce),Je(z)}function Je(E){Ye(E),ge.remove(E)}function Ye(E){let z=ge.get(E).programs;z!==void 0&&(z.forEach(function(se){ie.releaseProgram(se)}),E.isShaderMaterial&&ie.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,se,$,te,Ie){z===null&&(z=je);let He=te.isMesh&&te.matrixWorld.determinantAffine()<0,Pe=Ti(E,z,se,$,te);oe.setMaterial($,He);let Ne=se.index,We=1;if($.wireframe===!0){if(Ne=V.getWireframeAttribute(se),Ne===void 0)return;We=2}let it=se.drawRange,ht=se.attributes.position,Ve=it.start*We,ft=(it.start+it.count)*We;Ie!==null&&(Ve=Math.max(Ve,Ie.start*We),ft=Math.min(ft,(Ie.start+Ie.count)*We)),Ne!==null?(Ve=Math.max(Ve,0),ft=Math.min(ft,Ne.count)):ht!=null&&(Ve=Math.max(Ve,0),ft=Math.min(ft,ht.count));let an=ft-Ve;if(an<0||an===1/0)return;_e.setup(te,$,Pe,se,Ne);let Bt,Ft=q;if(Ne!==null&&(Bt=S.get(Ne),Ft=xe,Ft.setIndex(Bt)),te.isMesh)$.wireframe===!0?(oe.setLineWidth($.wireframeLinewidth*vt()),Ft.setMode(k.LINES)):Ft.setMode(k.TRIANGLES);else if(te.isLine){let Rn=$.linewidth;Rn===void 0&&(Rn=1),oe.setLineWidth(Rn*vt()),te.isLineSegments?Ft.setMode(k.LINES):te.isLineLoop?Ft.setMode(k.LINE_LOOP):Ft.setMode(k.LINE_STRIP)}else te.isPoints?Ft.setMode(k.POINTS):te.isSprite&&Ft.setMode(k.TRIANGLES);if(te.isBatchedMesh)if(tt.get("WEBGL_multi_draw"))Ft.renderMultiDraw(te._multiDrawStarts,te._multiDrawCounts,te._multiDrawCount);else{let Rn=te._multiDrawStarts,Ge=te._multiDrawCounts,Wn=te._multiDrawCount,wt=Ne?S.get(Ne).bytesPerElement:1,cr=ge.get($).currentProgram.getUniforms();for(let Pn=0;Pn<Wn;Pn++)cr.setValue(k,"_gl_DrawID",Pn),Ft.render(Rn[Pn]/wt,Ge[Pn])}else if(te.isInstancedMesh)Ft.renderInstances(Ve,an,te.count);else if(se.isInstancedBufferGeometry){let Rn=se._maxInstanceCount!==void 0?se._maxInstanceCount:1/0,Ge=Math.min(se.instanceCount,Rn);Ft.renderInstances(Ve,an,Ge)}else Ft.render(Ve,an)};function xt(E,z,se,$){F!==null&&E.isNodeMaterial&&F.setObject($,E),Ze===!0&&U.setState(E,se,!1),E.transparent===!0&&E.side===yi&&E.forceSinglePass===!1?(E.side=Mn,E.needsUpdate=!0,Gn(E,z,$),E.side=rr,E.needsUpdate=!0,Gn(E,z,$),E.side=yi):Gn(E,z,$)}this.compile=function(E,z,se=null){se===null&&(se=E),F!==null&&F.renderStart(E,z,se),w=P.get(se),w.init(z),b.push(w),se.traverseVisible(function(te){te.isLight&&te.layers.test(z.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),E!==se&&E.traverseVisible(function(te){te.isLight&&te.layers.test(z.layers)&&(w.pushLight(te),te.castShadow&&w.pushShadow(te))}),w.setupLights(),F!==null&&F.updateLights(w.state.lightsArray),J=this.localClippingEnabled,Ze=U.init(this.clippingPlanes,J),Ze===!0&&U.setGlobalState(this.clippingPlanes,z),F!==null&&H.render(w.state.shadowsArray,se,z);let $=new Set;return E.traverse(function(te){if(!(te.isMesh||te.isPoints||te.isLine||te.isSprite))return;let Ie=te.material;if(Ie)if(Array.isArray(Ie))for(let He=0;He<Ie.length;He++){let Pe=Ie[He];xt(Pe,se,z,te),$.add(Pe)}else xt(Ie,se,z,te),$.add(Ie)}),w=b.pop(),F!==null&&F.renderEnd(),$},this.compileAsync=function(E,z,se=null){let $=this.compile(E,z,se);return new Promise(te=>{function Ie(){if($.forEach(function(He){let Ne=ge.get(He).currentProgram;(Ne===void 0||Ne.isReady())&&$.delete(He)}),$.size===0){te(E);return}setTimeout(Ie,10)}tt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let yt=null;function Ot(E){yt&&yt(E)}function Et(){sn.stop()}function St(){sn.start()}let sn=new t_;sn.setAnimationLoop(Ot),typeof self<"u"&&sn.setContext(self),this.setAnimationLoop=function(E){yt=E,le.setAnimationLoop(E),E===null?sn.stop():sn.start()},le.addEventListener("sessionstart",Et),le.addEventListener("sessionend",St),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){Qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;F!==null&&F.renderStart(E,z);let se=le.enabled===!0&&le.isPresenting===!0,$=I!==null&&(re===null||se)&&I.begin(C,re);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,z,re),w=P.get(E,b.length),w.init(z),w.state.textureUnits=Re.getTextureUnits(),b.push(w),Be.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Fe.setFromArrayCamera(z):Te.setFromProjectionMatrix(Be,Li,z.reversedDepth),J=this.localClippingEnabled,Ze=U.init(this.clippingPlanes,J),T=O.get(E,v.length),T.init(),v.push(T),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let He=C.xr.getDepthSensingMesh();He!==null&&st(He,z,-1/0,C.sortObjects)}st(E,z,0,C.sortObjects),T.finish(),F!==null&&F.updateLights(w.state.lightsArray),C.sortObjects===!0&&T.sort(ye,Oe),Tt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Tt&&L.addToRenderList(T,E),this.info.autoReset===!0&&this.info.reset(),Ze===!0&&U.beginShadows();let te=w.state.shadowsArray;if(H.render(te,E,z),Ze===!0&&U.endShadows(),($&&I.hasRenderPass())===!1){let He=T.opaque,Pe=T.transmissive;if(w.setupLights(),z.isArrayCamera){let Ne=z.cameras;if(Pe.length>0)for(let We=0,it=Ne.length;We<it;We++){let ht=Ne[We];hn(He,Pe,E,ht)}Tt&&L.render(E);for(let We=0,it=Ne.length;We<it;We++){let ht=Ne[We];Qt(T,E,ht,ht.viewport)}}else Pe.length>0&&hn(He,Pe,E,z),Tt&&L.render(E),Qt(T,E,z)}re!==null&&B===0&&(Re.updateMultisampleRenderTarget(re),Re.updateRenderTargetMipmap(re)),$&&I.end(C),E.isScene===!0&&E.onAfterRender(C,E,z),_e.resetDefaultState(),Y=-1,R=null,b.pop(),b.length>0?(w=b[b.length-1],Re.setTextureUnits(w.state.textureUnits),Ze===!0&&U.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?T=v[v.length-1]:T=null,F!==null&&F.renderEnd()};function st(E,z,se,$){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)se=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)w.pushLight(E),E.castShadow&&w.pushShadow(E);else if(E.isSprite){let He=z.isArrayCamera?Fe:Te;if(!E.frustumCulled||E.intersectsFrustum(He)){$&&mt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Be);let Pe=pe.update(E),Ne=E.material;Ne.visible&&T.push(E,Pe,Ne,se,mt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let He=z.isArrayCamera?Fe:Te;if(!E.frustumCulled||E.intersectsFrustum(He)){let Pe=pe.update(E),Ne=E.material;if($&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),mt.copy(E.boundingSphere.center)):(Pe.boundingSphere===null&&Pe.computeBoundingSphere(),mt.copy(Pe.boundingSphere.center)),mt.applyMatrix4(E.matrixWorld).applyMatrix4(Be)),Array.isArray(Ne)){let We=Pe.groups;for(let it=0,ht=We.length;it<ht;it++){let Ve=We[it],ft=Ne[Ve.materialIndex];ft&&ft.visible&&T.push(E,Pe,ft,se,mt.z,Ve,z)}}else Ne.visible&&T.push(E,Pe,Ne,se,mt.z,null,z)}}}let Ie=E.children;for(let He=0,Pe=Ie.length;He<Pe;He++)st(Ie[He],z,se,$)}function Qt(E,z,se,$){let{opaque:te,transmissive:Ie,transparent:He}=E;w.setupLightsView(se),Ze===!0&&U.setGlobalState(C.clippingPlanes,se),$&&oe.viewport(j.copy($)),te.length>0&&It(te,z,se),Ie.length>0&&It(Ie,z,se),He.length>0&&It(He,z,se),oe.buffers.depth.setTest(!0),oe.buffers.depth.setMask(!0),oe.buffers.color.setMask(!0),oe.setPolygonOffset(!1)}function hn(E,z,se,$){if((se.isScene===!0?se.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[$.id]===void 0){let Ve=tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[$.id]=new Jt(1,1,{generateMipmaps:!0,type:Ve?on:Si,minFilter:As,samples:Math.max(4,K.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:dt.workingColorSpace})}let Ie=w.state.transmissionRenderTarget[$.id],He=$.viewport||j;Ie.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let Pe=C.getRenderTarget(),Ne=C.getActiveCubeFace(),We=C.getActiveMipmapLevel();C.setRenderTarget(Ie),C.getClearColor(ee),be=C.getClearAlpha(),be<1&&C.setClearColor(16777215,.5),C.clear(),Tt&&L.render(se);let it=C.toneMapping;C.toneMapping=ts;let ht=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),w.setupLightsView($),Ze===!0&&U.setGlobalState(C.clippingPlanes,$),It(E,se,$),Re.updateMultisampleRenderTarget(Ie),Re.updateRenderTargetMipmap(Ie),tt.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let ft=0,an=z.length;ft<an;ft++){let Bt=z[ft],{object:Ft,geometry:Rn,material:Ge,group:Wn}=Bt;if(Ge.side===yi&&Ft.layers.test($.layers)){let wt=Ge.side;Ge.side=Mn,Ge.needsUpdate=!0,Nt(Ft,se,$,Rn,Ge,Wn),Ge.side=wt,Ge.needsUpdate=!0,Ve=!0}}Ve===!0&&(Re.updateMultisampleRenderTarget(Ie),Re.updateRenderTargetMipmap(Ie))}C.setRenderTarget(Pe,Ne,We),C.setClearColor(ee,be),ht!==void 0&&($.viewport=ht),C.toneMapping=it}function It(E,z,se){let $=z.isScene===!0?z.overrideMaterial:null;for(let te=0,Ie=E.length;te<Ie;te++){let He=E[te],{object:Pe,geometry:Ne,group:We}=He,it=He.material;it.allowOverride===!0&&$!==null&&(it=$),Pe.layers.test(se.layers)&&Nt(Pe,z,se,Ne,it,We)}}function Nt(E,z,se,$,te,Ie){F!==null&&te.isNodeMaterial&&F.setObject(E,te),E.onBeforeRender(C,z,se,$,te,Ie),E.modelViewMatrix.multiplyMatrices(se.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),te.onBeforeRender(C,z,se,$,E,Ie),te.transparent===!0&&te.side===yi&&te.forceSinglePass===!1?(te.side=Mn,te.needsUpdate=!0,C.renderBufferDirect(se,z,$,te,E,Ie),te.side=rr,te.needsUpdate=!0,C.renderBufferDirect(se,z,$,te,E,Ie),te.side=yi):C.renderBufferDirect(se,z,$,te,E,Ie),E.onAfterRender(C,z,se,$,te,Ie)}function Gt(E){let z=0;for(let se of E)se.texture!==null&&z++;return z}function Gn(E,z,se){z.isScene!==!0&&(z=je);let $=ge.get(E),te=w.state.lights,Ie=w.state.shadowsArray,He=te.state.version,Pe=ie.getParameters(E,te.state,Ie,z,se,w.state.lightProbeGridArray),Ne=ie.getProgramCacheKey(Pe),We=$.programs;$.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,$.fog=z.fog;let it=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;$.envMap=A.get(E.envMap||$.environment,it),$.envMapRotation=$.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,We===void 0&&(E.addEventListener("dispose",Ce),We=new Map,$.programs=We,$.programVariants=new Map);let ht=We.get(Ne);if(ht!==void 0){if($.currentProgram===ht&&$.lightsStateVersion===He)return jt(E,Pe),ht}else Pe.uniforms=ie.getUniforms(E),F!==null&&E.isNodeMaterial&&F.build(E,se,Pe),E.onBeforeCompile(Pe,C),ht=ie.acquireProgram(Pe,Ne),We.set(Ne,ht),$.uniforms=Pe.uniforms;let Ve=$.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ve.clippingPlanes=U.uniform),jt(E,Pe),$.needsLights=El(E),$.lightsStateVersion=He,$.needsLights&&(Ve.ambientLightColor.value=te.state.ambient,Ve.lightProbe.value=te.state.probe,Ve.sunLights.value=te.state.sun,Ve.sunLightShadows.value=te.state.sunShadow,Ve.directionalLights.value=te.state.directional,Ve.directionalLightShadows.value=te.state.directionalShadow,Ve.spotLights.value=te.state.spot,Ve.spotLightShadows.value=te.state.spotShadow,Ve.rectAreaLights.value=te.state.rectArea,Ve.ltc_1.value=te.state.rectAreaLTC1,Ve.ltc_2.value=te.state.rectAreaLTC2,Ve.pointLights.value=te.state.point,Ve.pointLightShadows.value=te.state.pointShadow,Ve.hemisphereLights.value=te.state.hemi,Ve.sunShadowMatrix.value=te.state.sunShadowMatrix,Ve.sunShadowCascade.value=te.state.sunShadowCascade,Ve.directionalShadowMatrix.value=te.state.directionalShadowMatrix,Ve.spotLightMatrix.value=te.state.spotLightMatrix,Ve.spotLightMap.value=te.state.spotLightMap,Ve.pointShadowMatrix.value=te.state.pointShadowMatrix),$.numLightProbeGrids=Gt(w.state.lightProbeGridArray),$.currentProgram=ht,$.uniformsList=null,ht}function Xr(E,z,se,$,te){let Ie=ge.get(E),He=Ie.currentProgram.id+","+$+","+te,Pe=Ie.programVariants.get(He);return Pe===void 0?(Pe=Gn(E,z,se),Ie.programVariants.set(He,Pe)):(Ie.currentProgram=Pe,Ie.uniformsList=null,Ie.outputColorSpace=$,Ie.toneMapping=te),Pe}function fn(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=Vo.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function jt(E,z){let se=ge.get(E);se.outputColorSpace=z.outputColorSpace,se.batching=z.batching,se.batchingColor=z.batchingColor,se.instancing=z.instancing,se.instancingColor=z.instancingColor,se.instancingMorph=z.instancingMorph,se.skinning=z.skinning,se.morphTargets=z.morphTargets,se.morphNormals=z.morphNormals,se.morphColors=z.morphColors,se.morphTargetsCount=z.morphTargetsCount,se.numClippingPlanes=z.numClippingPlanes,se.numIntersection=z.numClipIntersection,se.vertexAlphas=z.vertexAlphas,se.vertexTangents=z.vertexTangents,se.toneMapping=z.toneMapping}function Ti(E,z,se,$,te){z.isScene!==!0&&(z=je),Re.resetTextureUnits();let Ie=z.fog,He=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?z.environment:null,Pe=re===null?C.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:dt.workingColorSpace,Ne=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,We=A.get($.envMap||He,Ne),it=$.vertexColors===!0&&!!se.attributes.color&&se.attributes.color.itemSize===4,ht=!!se.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ve=!!se.morphAttributes.position,ft=!!se.morphAttributes.normal,an=!!se.morphAttributes.color,Bt=ts;$.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(Bt=C.toneMapping);let Ft=se.morphAttributes.position||se.morphAttributes.normal||se.morphAttributes.color,Rn=Ft!==void 0?Ft.length:0,Ge=ge.get($),Wn=w.state.lights;if(Ze===!0&&(J===!0||E!==R)){let Xt=E===R&&$.id===Y;U.setState($,E,Xt)}let wt=!1,cr=!1;$.version===Ge.__version?Ge.needsLights&&Ge.lightsStateVersion!==Wn.state.version||te.isBatchedMesh&&Ge.batching===!1||!te.isBatchedMesh&&Ge.batching===!0||te.isBatchedMesh&&Ge.batchingColor===!0&&te._colorsTexture===null||te.isBatchedMesh&&Ge.batchingColor===!1&&te._colorsTexture!==null||te.isInstancedMesh&&Ge.instancing===!1||!te.isInstancedMesh&&Ge.instancing===!0||te.isSkinnedMesh&&Ge.skinning===!1||!te.isSkinnedMesh&&Ge.skinning===!0||te.isInstancedMesh&&Ge.instancingColor===!0&&te.instanceColor===null||te.isInstancedMesh&&Ge.instancingColor===!1&&te.instanceColor!==null||te.isInstancedMesh&&Ge.instancingMorph===!0&&te.morphTexture===null||te.isInstancedMesh&&Ge.instancingMorph===!1&&te.morphTexture!==null||Ge.envMap!==We||$.fog===!0&&Ge.fog!==Ie||Ge.numClippingPlanes!==void 0&&(Ge.numClippingPlanes!==U.numPlanes||Ge.numIntersection!==U.numIntersection)||Ge.vertexAlphas!==it||Ge.vertexTangents!==ht||Ge.morphTargets!==Ve||Ge.morphNormals!==ft||Ge.morphColors!==an||Ge.morphTargetsCount!==Rn||Ge.numLightProbeGrids!==Gt(w.state.lightProbeGridArray)?wt=!0:(Ge.outputColorSpace!==Pe||Ge.toneMapping!==Bt)&&(cr=!0):(wt=!0,Ge.__version=$.version);let Pn=Ge.currentProgram;(wt===!0||cr===!0)&&(Pn=cr===!0?Xr($,z,te,Pe,Bt):Gn($,z,te),F&&$.isNodeMaterial&&F.onUpdateProgram($,Pn,Ge));let Al=!1,Is=!1,ur=!1,Mt=Pn.getUniforms(),bn=Ge.uniforms;if(oe.useProgram(Pn.program)&&(Al=!0,Is=!0,ur=!0),$.id!==Y&&(Y=$.id,Is=!0),Al||R!==E){oe.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Mt.setValue(k,"projectionMatrix",E.projectionMatrix),Mt.setValue(k,"viewMatrix",E.matrixWorldInverse);let _n=Mt.map.cameraPosition;_n!==void 0&&_n.setValue(k,ut.setFromMatrixPosition(E.matrixWorld)),K.logarithmicDepthBuffer&&Mt.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Mt.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),R!==E&&(R=E,Is=!0,ur=!0)}if(Ge.needsLights&&(Wn.state.sunShadowMap.length>0&&Mt.setValue(k,"sunShadowMap",Wn.state.sunShadowMap,Re),Wn.state.directionalShadowMap.length>0&&Mt.setValue(k,"directionalShadowMap",Wn.state.directionalShadowMap,Re),Wn.state.spotShadowMap.length>0&&Mt.setValue(k,"spotShadowMap",Wn.state.spotShadowMap,Re),Wn.state.pointShadowMap.length>0&&Mt.setValue(k,"pointShadowMap",Wn.state.pointShadowMap,Re)),te.isSkinnedMesh){Mt.setOptional(k,te,"bindMatrix"),Mt.setOptional(k,te,"bindMatrixInverse");let Xt=te.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Mt.setValue(k,"boneTexture",Xt.boneTexture,Re))}te.isBatchedMesh&&(Mt.setOptional(k,te,"batchingTexture"),Mt.setValue(k,"batchingTexture",te._matricesTexture,Re),Mt.setOptional(k,te,"batchingIdTexture"),Mt.setValue(k,"batchingIdTexture",te._indirectTexture,Re),Mt.setOptional(k,te,"batchingColorTexture"),te._colorsTexture!==null&&Mt.setValue(k,"batchingColorTexture",te._colorsTexture,Re));let Fi=se.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&Q.update(te,se,Pn),(Is||Ge.receiveShadow!==te.receiveShadow)&&(Ge.receiveShadow=te.receiveShadow,Mt.setValue(k,"receiveShadow",te.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&z.environment!==null&&(bn.envMapIntensity.value=z.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=mw()),Is){if(Mt.setValue(k,"toneMappingExposure",C.toneMappingExposure),Ge.needsLights&&Qo(bn,ur),Ie&&$.fog===!0&&ve.refreshFogUniforms(bn,Ie),ve.refreshMaterialUniforms(bn,$,ce,ne,w.state.transmissionRenderTarget[E.id]),Ge.needsLights&&Ge.numLightProbeGrids>0){let Xt=y,_n=0;for(let rs of w.state.lightProbeGridArray)rs.texture!==null&&(Xt.textures[_n]=rs.texture,Xt.min[_n]=rs.boundingBox.min,Xt.max[_n]=rs.boundingBox.max,Xt.resolution[_n]=rs.resolution,_n++);for(let rs in Xt)Xt[rs].length=_n;bn.probesSH.value=Xt.textures,bn.probesMin.value=Xt.min,bn.probesMax.value=Xt.max,bn.probesResolution.value=Xt.resolution}Vo.upload(k,fn(Ge),bn,Re)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Vo.upload(k,fn(Ge),bn,Re),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Mt.setValue(k,"center",te.center),Mt.setValue(k,"modelViewMatrix",te.modelViewMatrix),Mt.setValue(k,"normalMatrix",te.normalMatrix),Mt.setValue(k,"modelMatrix",te.matrixWorld),$.uniformsGroups!==void 0){let Xt=$.uniformsGroups;for(let _n=0,rs=Xt.length;_n<rs;_n++){let lp=Xt[_n];de.update(lp,Pn),de.bind(lp,Pn)}}return Pn}function Qo(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function El(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return re},this.setRenderTargetTextures=function(E,z,se){let $=ge.get(E);$.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),ge.get(E.texture).__webglTexture=z,ge.get(E.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:se,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let se=ge.get(E);se.__webglFramebuffer=z,se.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,se=0){re=E,Z=z,B=se;let $=null,te=!1,Ie=!1;if(E){let Pe=ge.get(E);if(Pe.__useDefaultFramebuffer!==void 0){oe.bindFramebuffer(k.FRAMEBUFFER,Pe.__webglFramebuffer),j.copy(E.viewport),me.copy(E.scissor),Le=E.scissorTest,oe.viewport(j),oe.scissor(me),oe.setScissorTest(Le),Y=-1;return}else if(Pe.__webglFramebuffer===void 0)Re.setupRenderTarget(E);else if(Pe.__hasExternalTextures)Re.rebindTextures(E,ge.get(E.texture).__webglTexture,ge.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let it=E.depthTexture;if(Pe.__boundDepthTexture!==it){if(it!==null&&ge.has(it)&&(E.width!==it.image.width||E.height!==it.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Re.setupDepthRenderbuffer(E)}}let Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(Ie=!0);let We=ge.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(We[z])?$=We[z][se]:$=We[z],te=!0):E.samples>0&&Re.useMultisampledRTT(E)===!1?$=ge.get(E).__webglMultisampledFramebuffer:Array.isArray(We)?$=We[se]:$=We,j.copy(E.viewport),me.copy(E.scissor),Le=E.scissorTest}else j.copy(Ae).multiplyScalar(ce).floor(),me.copy(ke).multiplyScalar(ce).floor(),Le=Me;if(se!==0&&($=G),oe.bindFramebuffer(k.FRAMEBUFFER,$)&&oe.drawBuffers(E,$),oe.viewport(j),oe.scissor(me),oe.setScissorTest(Le),te){let Pe=ge.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Pe.__webglTexture,se)}else if(Ie){let Pe=z;for(let Ne=0;Ne<E.textures.length;Ne++){let We=ge.get(E.textures[Ne]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+Ne,We.__webglTexture,se,Pe)}}else if(E!==null&&se!==0){let Pe=ge.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Pe.__webglTexture,se)}Y=-1};function Ps(E){let z=ge.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=K.textureFormatReadable(E.format),z.__typeReadable=K.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,se,$,te,Ie,He,Pe=0){if(!(E&&E.isWebGLRenderTarget)){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ne=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne){oe.bindFramebuffer(k.FRAMEBUFFER,Ne);try{let We=E.textures[Pe],it=We.format,ht=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let Ve=Ps(We);if(Ve.__formatReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ve.__typeReadable===!1){Qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-$&&se>=0&&se<=E.height-te&&k.readPixels(z,se,$,te,he.convert(it),he.convert(ht),Ie)}finally{let We=re!==null?ge.get(re).__webglFramebuffer:null;oe.bindFramebuffer(k.FRAMEBUFFER,We)}}},this.readRenderTargetPixelsAsync=async function(E,z,se,$,te,Ie,He,Pe=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ne=ge.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&He!==void 0&&(Ne=Ne[He],Array.isArray(Ne)&&(Ne=Ne[0])),Ne)if(z>=0&&z<=E.width-$&&se>=0&&se<=E.height-te){oe.bindFramebuffer(k.FRAMEBUFFER,Ne);let We=E.textures[Pe],it=We.format,ht=We.type;E.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Pe);let Ve=Ps(We);if(Ve.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ve.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ft=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,ft),k.bufferData(k.PIXEL_PACK_BUFFER,Ie.byteLength,k.STREAM_READ),k.readPixels(z,se,$,te,he.convert(it),he.convert(ht),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let an=re!==null?ge.get(re).__webglFramebuffer:null;oe.bindFramebuffer(k.FRAMEBUFFER,an);let Bt=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await b0(k,Bt,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,ft),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,Ie),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(ft),k.deleteSync(Bt),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,se=0){let $=Math.pow(2,-se),te=Math.floor(E.image.width*$),Ie=Math.floor(E.image.height*$),He=z!==null?z.x:0,Pe=z!==null?z.y:0;Re.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,se,0,0,He,Pe,te,Ie),oe.unbindTexture()},this.copyTextureToTexture=function(E,z,se=null,$=null,te=0,Ie=0){let He,Pe,Ne,We,it,ht,Ve,ft,an,Bt=E.isCompressedTexture?E.mipmaps[Ie]:E.image;if(se!==null)He=se.max.x-se.min.x,Pe=se.max.y-se.min.y,Ne=se.isBox3?se.max.z-se.min.z:1,We=se.min.x,it=se.min.y,ht=se.isBox3?se.min.z:0;else{let Mt=Math.pow(2,-te);He=Math.floor(Bt.width*Mt),Pe=Math.floor(Bt.height*Mt),E.isDataArrayTexture?Ne=Bt.depth:E.isData3DTexture?Ne=Math.floor(Bt.depth*Mt):Ne=1,We=0,it=0,ht=0}$!==null?(Ve=$.x,ft=$.y,an=$.z):(Ve=0,ft=0,an=0);let Ft=he.convert(z.format),Rn=he.convert(z.type),Ge;z.isData3DTexture?(Re.setTexture3D(z,0),Ge=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Re.setTexture2DArray(z,0),Ge=k.TEXTURE_2D_ARRAY):(Re.setTexture2D(z,0),Ge=k.TEXTURE_2D),oe.activeTexture(k.TEXTURE0),oe.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),oe.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),oe.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);let Wn=oe.getParameter(k.UNPACK_ROW_LENGTH),wt=oe.getParameter(k.UNPACK_IMAGE_HEIGHT),cr=oe.getParameter(k.UNPACK_SKIP_PIXELS),Pn=oe.getParameter(k.UNPACK_SKIP_ROWS),Al=oe.getParameter(k.UNPACK_SKIP_IMAGES);oe.pixelStorei(k.UNPACK_ROW_LENGTH,Bt.width),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Bt.height),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,We),oe.pixelStorei(k.UNPACK_SKIP_ROWS,it),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,ht);let Is=E.isDataArrayTexture||E.isData3DTexture,ur=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Mt=ge.get(E),bn=ge.get(z),Fi=ge.get(Mt.__renderTarget),Xt=ge.get(bn.__renderTarget);oe.bindFramebuffer(k.READ_FRAMEBUFFER,Fi.__webglFramebuffer),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let _n=0;_n<Ne;_n++)Is&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(E).__webglTexture,te,ht+_n),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.get(z).__webglTexture,Ie,an+_n)),k.blitFramebuffer(We,it,We+He,it+Pe,Ve,ft,Ve+He,ft+Pe,k.DEPTH_BUFFER_BIT,k.NEAREST);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(te!==0||E.isRenderTargetTexture||ge.has(E)){let Mt=ge.get(E),bn=ge.get(z);oe.bindFramebuffer(k.READ_FRAMEBUFFER,D),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,W);for(let Fi=0;Fi<Ne;Fi++)Is?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,te,ht+Fi):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Mt.__webglTexture,te),ur?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,bn.__webglTexture,Ie,an+Fi):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,bn.__webglTexture,Ie),te!==0?k.blitFramebuffer(We,it,We+He,it+Pe,Ve,ft,Ve+He,ft+Pe,k.COLOR_BUFFER_BIT,k.NEAREST):ur?k.copyTexSubImage3D(Ge,Ie,Ve,ft,an+Fi,We,it,He,Pe):k.copyTexSubImage2D(Ge,Ie,Ve,ft,We,it,He,Pe);oe.bindFramebuffer(k.READ_FRAMEBUFFER,null),oe.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ur?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Ge,Ie,Ve,ft,an,He,Pe,Ne,Ft,Rn,Bt.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Ge,Ie,Ve,ft,an,He,Pe,Ne,Ft,Bt.data):k.texSubImage3D(Ge,Ie,Ve,ft,an,He,Pe,Ne,Ft,Rn,Bt):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,Ie,Ve,ft,He,Pe,Ft,Rn,Bt.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,Ie,Ve,ft,Bt.width,Bt.height,Ft,Bt.data):k.texSubImage2D(k.TEXTURE_2D,Ie,Ve,ft,He,Pe,Ft,Rn,Bt);oe.pixelStorei(k.UNPACK_ROW_LENGTH,Wn),oe.pixelStorei(k.UNPACK_IMAGE_HEIGHT,wt),oe.pixelStorei(k.UNPACK_SKIP_PIXELS,cr),oe.pixelStorei(k.UNPACK_SKIP_ROWS,Pn),oe.pixelStorei(k.UNPACK_SKIP_IMAGES,Al),Ie===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&k.generateMipmap(Ge),oe.unbindTexture()},this.initRenderTarget=function(E){ge.get(E).__webglFramebuffer===void 0&&Re.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?Re.setTextureCube(E,0):E.isData3DTexture?Re.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Re.setTexture2DArray(E,0):Re.setTexture2D(E,0),oe.unbindTexture()},this.resetState=function(){Z=0,B=0,re=null,oe.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}}});function d_({renderer:s,maxDpr:e=Math.min(window.devicePixelRatio||1,1.75),minDpr:t=1,minFps:n=42,onLevel:i=()=>{},warmup:r=900,maxLevel:o=4}={}){let a=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,l=a?Math.max(t,e*.8):e,c=a?1:0,u=()=>{s.setPixelRatio(l),i(c,l)};a&&u();let d=0,f=0,h=0,p=0,_=0,m=0;return{get level(){return c},get dpr(){return l},weak:a,frame(x=performance.now()){if(!p){p=x,h=x;return}let M=x-h;if(h=x,document.hidden||M>250){d=0,f=0,m=0;return}if(!(x-p<r||c>=o)){if(!d){d=x,f=0;return}if(f++,x-d>1200){let y=f*1e3/(x-d);if(d=x,f=0,m=y<n?m+1:0,_>=6&&m===1&&y>=n*.7)return;y<n&&l>t+.01?(l=Math.max(t,l*.75),c++,_=0,u()):y<n*.7&&c<o?(c++,_=0,i(c,l)):_=Math.min(7,_+1)}}}}}var p_=zt(()=>{});var Sl,m_=zt(()=>{ss();Sl=class s extends Pt{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let n=this,i=t.color!==void 0?new qe(t.color):new qe(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new gi,d=new X,f=new X,h=new X,p=new kt,_=new X(0,0,-1),m=new Ht,g=new X,x=new X,M=new Ht,y=new kt,T=new Jt(r,o,{samples:c,type:on}),w=new bt({name:l.name!==void 0?l.name:"unspecified",uniforms:Rs.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});w.uniforms.tDiffuse.value=T.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(v,b,I){let C=this.getReflectionCamera(I);if(f.setFromMatrixPosition(n.matrixWorld),h.setFromMatrixPosition(I.matrixWorld),p.extractRotation(n.matrixWorld),d.set(0,0,1),d.applyMatrix4(p),g.subVectors(f,h),g.dot(d)>0===!0&&this.forceUpdate===!1)return;g.reflect(d).negate(),g.add(f),p.extractRotation(I.matrixWorld),_.set(0,0,-1),_.applyMatrix4(p),_.add(h),x.subVectors(f,_),x.reflect(d).negate(),x.add(f),C.position.copy(g),C.up.set(0,1,0),C.up.applyMatrix4(p),C.up.reflect(d),C.lookAt(x),C.far=I.far,C.updateMatrixWorld(),C.projectionMatrix.copy(I.projectionMatrix),C.projectionMatrix.elements[8]*=-1,C.projectionMatrix.elements[12]*=-1,y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(C.projectionMatrix),y.multiply(C.matrixWorldInverse),y.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(C.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let F=C.projectionMatrix;C.isOrthographicCamera?(M.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],M.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],M.z=-I.far,M.w=1):(M.x=(Math.sign(m.x)+F.elements[8])/F.elements[0],M.y=(Math.sign(m.y)+F.elements[9])/F.elements[5],M.z=-1,M.w=(1+F.elements[10])/F.elements[14]),m.multiplyScalar(2/m.dot(M)),F.elements[2]=m.x,F.elements[6]=m.y,C.isOrthographicCamera?(F.elements[10]=m.z-a,F.elements[14]=m.w-1):(F.elements[10]=m.z+1-a,F.elements[14]=m.w),n.visible=!1;let G=v.getRenderTarget(),D=v.xr.enabled,W=v.shadowMap.autoUpdate;v.xr.enabled=!1,v.shadowMap.autoUpdate=!1,v.setRenderTarget(T),v.state.buffers.depth.setMask(!0),v.autoClear===!1&&v.clear(),v.render(b,C),v.xr.enabled=D,v.shadowMap.autoUpdate=W,v.setRenderTarget(G);let Z=I.viewport;Z!==void 0&&v.state.viewport(Z),n.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return T},this.dispose=function(){T.dispose(),n.material.dispose()},this.getReflectionCamera=function(v){let b=this._reflectionCameras.get(v);return b===void 0&&(b=v.clone(),this._reflectionCameras.set(v,b)),b}}};Sl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`}});var Wo,ip=zt(()=>{Wo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var Wi,gw,sp,_w,Xo,Ml=zt(()=>{ss();Wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},gw=new sr(-1,1,1,-1,0,1),sp=class extends Hn{constructor(){super(),this.setAttribute("position",new Dt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Dt([0,2,0,0,2,0],2))}},_w=new sp,Xo=class{constructor(e){this._mesh=new Pt(_w,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,gw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var qo,rp=zt(()=>{ss();Ml();qo=class extends Wi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof bt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Rs.clone(e.uniforms),this.material=new bt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Xo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var bl,hh,g_=zt(()=>{Ml();bl=class extends Wi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},hh=class extends Wi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var fh,__=zt(()=>{ss();ip();rp();g_();fh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Xe);this._width=n.width,this._height=n.height,t=new Jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:on}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qo(Wo),this.copyPass.material.blending=Es,this.timer=new ol}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}bl!==void 0&&(o instanceof bl?n=!0:o instanceof hh&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Xe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var dh,v_=zt(()=>{ss();Ml();dh=class extends Wi{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new qe}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}});var x_,y_=zt(()=>{ss();x_={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`}});var Yo,S_=zt(()=>{ss();Ml();ip();y_();Yo=class s extends Wi{constructor(e,t=1,n,i){super(),this.strength=t,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new Xe(e.x,e.y):new Xe(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Jt(r,o,{type:on,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let d=new Jt(r,o,{type:on,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+u,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Jt(r,o,{type:on,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+u,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=x_;this.highPassUniforms=Rs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new bt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new Xe(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1),new X(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Rs.clone(Wo.uniforms),this.blendMaterial=new bt({uniforms:this.copyUniforms,vertexShader:Wo.vertexShader,fragmentShader:Wo.fragmentShader,premultipliedAlpha:!0,blending:ll,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new Ts,this._fsQuad=new Xo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new Xe(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let i=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;i.push((o*a+(o+1)*l)/c),r.push(c)}return new bt({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Xe(.5,.5)},direction:{value:new Xe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new bt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Yo.BlurDirectionX=new Xe(1,0);Yo.BlurDirectionY=new Xe(0,1)});function vw(s){let e=(s*9301+49297)%233280||1;return()=>(e=e*16807%2147483647)/2147483647}function b_(s,e,t,n,i){let r=i*i,o=r*i;return .5*(2*e+(-s+t)*i+(2*s-5*e+4*t-n)*r+(-s+3*e-3*t+n)*o)}function T_(s){s=ph(s,0,1);let e=0;for(;e<Vr.length-2&&s>Vr[e+1].p;)e++;let t=Vr[e],n=Vr[e+1],i=ph((s-t.p)/(n.p-t.p),0,1),r=i*.18+M_(i)*.82,o=Vr[Math.max(0,e-1)],a=Vr[Math.min(Vr.length-1,e+2)],l={i:e,t:r};l.pos=t.pos.map((c,u)=>b_(o.pos[u],t.pos[u],n.pos[u],a.pos[u],r)),l.look=t.look.map((c,u)=>b_(o.look[u],t.look[u],n.look[u],a.look[u],r));for(let c of["fov","warm","exp","flash","clock"])l[c]=ap(t[c],n[c],c==="flash"?M_(Math.max(0,(i-.23)/.77)):r);return l}function w_(s){let e=0;for(let t=0;t<s.length;t++){let n=s[t],i=s[(t+1)%s.length];e+=n[0]*i[1]-i[0]*n[1]}return e/2}function $o(s,e,t,n,i,r,o,a){let l=C_(t,R_);w_(n)<0&&(n=n.slice().reverse()),i=(i||[]).map(f=>w_(f)<0?f.slice().reverse():f);let c=(f,h,p=0)=>Gr(Gr(Gr(e,wl(t,f)),[0,h,0]),wl(l,p)),u=il.triangulateShape(n.map(f=>new Xe(f[0],f[1])),i.map(f=>f.map(h=>new Xe(h[0],h[1])))),d=n.concat(...i);for(let f of u){let[h,p,_]=f.map(m=>d[m]);s.tri(c(h[0],h[1]),c(p[0],p[1]),c(_[0],_[1]),l,h,p,_,o,a)}if(r>0){let f=(h,p)=>{for(let _=0;_<h.length;_++){let m=h[_],g=h[(_+1)%h.length],x=g[0]-m[0],M=g[1]-m[1],y=Math.hypot(x,M)||1,T=M/y,w=-x/y;p&&(T=-T,w=-w);let v=Gr(wl(t,T),[0,w,0]);s.quad(c(m[0],m[1],0),c(g[0],g[1],0),c(g[0],g[1],-r),c(m[0],m[1],-r),v,[m[0],m[1]],[g[0],g[1]],[g[0]+.01,g[1]-r],[m[0]+.01,m[1]-r],o,a)}};f(n,!1),i.forEach(h=>f(h,!0))}}function ei(s,e,t,n,i="pxnxpynypznz",r=[0,0,0,0]){let[o,a,l]=e,[c,u,d]=t;i.includes("pz")&&s.quad([o,a,d],[c,a,d],[c,u,d],[o,u,d],[0,0,1],[o,a],[c,a],[c,u],[o,u],r,n),i.includes("nz")&&s.quad([c,a,l],[o,a,l],[o,u,l],[c,u,l],[0,0,-1],[-c,a],[-o,a],[-o,u],[-c,u],r,n),i.includes("px")&&s.quad([c,a,d],[c,a,l],[c,u,l],[c,u,d],[1,0,0],[-d,a],[-l,a],[-l,u],[-d,u],r,n),i.includes("nx")&&s.quad([o,a,l],[o,a,d],[o,u,d],[o,u,l],[-1,0,0],[l,a],[d,a],[d,u],[l,u],r,n),i.includes("py")&&s.quad([o,u,d],[c,u,d],[c,u,l],[o,u,l],[0,1,0],[o,d],[c,d],[c,l],[o,l],r,n),i.includes("ny")&&s.quad([o,a,l],[c,a,l],[c,a,d],[o,a,d],[0,-1,0],[o,l],[c,l],[c,d],[o,d],r,n)}function Tl(s,e,t,n,i,r,o,a,l=.25){let c=(e+t)/2;e-=l,t+=l;let u=r-l*(o-r)/(c-e+l),d=new X(-(o-u),c-e,0).normalize().toArray(),f=new X(o-u,t-c,0).normalize().toArray(),h=Math.hypot(c-e,o-u);s.quad([e,u,i],[e,u,n],[c,o,n],[c,o,i],d,[i,0],[n,0],[n,h],[i,h],[0,0,0,0],a),s.quad([t,u,n],[t,u,i],[c,o,i],[c,o,n],f,[n,0],[i,0],[i,h],[n,h],[0,0,0,0],a)}function xw(s,e,t,n,i,r,o,a,l=.25){let c=(e+t)/2;e-=l,t+=l;let u=r-l*(o-r)/(c-e+l),d=new X(0,t-c,o-u).normalize().toArray(),f=new X(0,c-e,-(o-u)).normalize().toArray(),h=Math.hypot(c-e,o-u);s.quad([n,u,t],[i,u,t],[i,o,c],[n,o,c],d,[n,0],[i,0],[i,h],[n,h],[0,0,0,0],a),s.quad([i,u,e],[n,u,e],[n,o,c],[i,o,c],f,[i,0],[n,0],[n,h],[i,h],[0,0,0,0],a)}function op(s,e,t,n){let i=s/2/(n+.5),r=t/(n+1),o=[[s,0],[s,e]];for(let c=0;c<n;c++)o.push([s-c*i,e+(c+1)*r]),o.push([s-(c+1)*i,e+(c+1)*r]);o.push([s/2+i*.5,e+(n+1)*r]);let a=o.slice(2).map(([c,u])=>[s-c,u]).reverse(),l=[[0,0],[s,0],[s,e]];for(let c=0;c<n;c++)l.push([s-c*i,e+(c+1)*r]),l.push([s-(c+1)*i,e+(c+1)*r]);l.push([s/2+i*.5,e+(n+1)*r]),l.push([s/2-i*.5,e+(n+1)*r]);for(let c=n-1;c>=0;c--)l.push([(c+1)*i,e+(c+1)*r]),l.push([c*i,e+(c+1)*r]);return l.push([0,e]),{pts:l,dx:i,dy:r,apex:e+n*r}}function E_(s,e,t,n=12){let i=e/2,r=[[s-i,0],[s+i,0],[s+i,t-i]];for(let o=1;o<n;o++){let a=o/n*Math.PI;r.push([s+Math.cos(a)*i,t-i+Math.sin(a)*i])}return r.push([s-i,t-i]),r}function P_(s,e={}){let t=!!e.mobile,n=new Nr,i=new kn(38,16/9,.1,1500),r=vw(7),o={uLP:{value:Array.from({length:Jo},()=>new X(0,-999,0))},uLC:{value:Array.from({length:Jo},()=>new X(0,0,0))}},a={uFogCol:{value:new qe(1780804)},uFogDen:{value:.0085},uTime:{value:0},uAmbSky:{value:new qe(2768478).multiplyScalar(.55)},uAmbGround:{value:new qe(855314)},uMoonDir:{value:new X(.5,.55,.4)},uMoonCol:{value:new qe(6979496).multiplyScalar(.35)},uCam:{value:new X},uWarm:{value:0},...o},l=0;function c(O,P,U){l>=Jo||(a.uLP.value[l].set(...O),a.uLC.value[l].set(P[0]*U,P[1]*U,P[2]*U),l++)}let u=[1,.62,.3],d=new Zo,f=new Zo,h={p:[],n:[],f:[],w:[]};function p(O,P,U,H,L,Q,q,xe,he,_e=.035){let de=C_(P,R_),Se=(Je,Ye)=>Gr(Gr(Gr(O,wl(P,Je)),[0,Ye,0]),wl(de,_e)),le=Se(U,H),ae=Se(U+L,H),we=Se(U+L,H+Q),ue=Se(U,H+Q),Ce=[q,xe,he,L/Q];[[le,[0,0]],[ae,[1,0]],[we,[1,1]],[le,[0,0]],[we,[1,1]],[ue,[0,1]]].forEach(([Je,Ye])=>{h.p.push(...Je),h.n.push(...de),h.f.push(...Ye),h.w.push(...Ce)})}let _=-30,m=9,g=[{x0:-4.2,W:8.4}];for(let O=-4.2;O>-80;){let P=6.2+r()*3.4;O-=P,g.unshift({x0:O,W:P})}for(let O=4.2;O<80;){let P=6.2+r()*3.4;g.push({x0:O,W:P}),O+=P}let x=g.findIndex(O=>O.x0===-4.2);g.forEach((O,P)=>{let U=P===x,H=U?9.5:8+r()*6.5,L=4+Math.floor(r()*4),Q=O.W*(.95+r()*.35),q=r(),xe=r()<.75?1:0,he=r()<.45?1:0,_e=Math.abs(O.x0)<45?2:0,de=U?0:(()=>{let st=r();return st<.6?0:st<.8?1:2})(),{pts:Se,apex:le}=op(O.W,H,Q,L);de===1&&(Se=[[0,0],[O.W,0],[O.W,H],[O.W/2,H+Q*.75],[0,H]],le=H+Q*.75),de===2&&(Se=[[0,0],[O.W,0],[O.W,H+.6],[0,H+.6]],le=H);let ae=[O.x0,0,_],we=[],ue=-O.x0;U&&we.push(E_(ue,2.2,3.1));let Ce=[de===0?0:2,q,de===0?xe:0,he&&de===0?1:_e],Je=de===0?[O.W,H,Q,L]:[0,0,0,0];$o(d,ae,[1,0,0],Se,we,.45,Je,Ce);let Ye=[0,q,0,0],xt=_-.45,yt=_-m;U?(ei(d,[O.x0,0,yt],[-1.1,H,xt],Ye,"nx"),ei(d,[1.1,0,yt],[O.x0+O.W,H,xt],Ye,"px"),ei(d,[-1.1,0,yt],[-1.1,3.1,xt],[0,q+.3,0,0],"px"),ei(d,[1.1,0,yt],[1.1,3.1,xt],[0,q+.5,0,0],"nx"),ei(d,[-1.1,3.1,yt],[1.1,3.1,xt],[2,q,0,0],"ny"),$o(d,[O.x0+O.W,0,yt],[-1,0,0],[[0,0],[O.W,0],[O.W,H],[0,H]],[E_(O.x0+O.W,2.2,3.1)],0,[0,0,0,0],Ye),p([O.x0+O.W,0,yt],[-1,0,0],1,4.2,.8,1.3,0,1,.37),p([O.x0+O.W,0,yt],[-1,0,0],6.6,4.2,.8,1.3,0,0,.71)):ei(d,[O.x0,0,yt],[O.x0+O.W,H,xt],Ye,"pxnxnz"),de===2?xw(f,yt,xt+.3,O.x0,O.x0+O.W,H+.6,H+4.2,[1,q,0,0],.1):Tl(f,O.x0,O.x0+O.W,yt,xt,H,le-.2,[1,q,0,0],.05);let Ot=Math.max(2,Math.floor((H-1)/3)),Et=Math.max(2,Math.floor(O.W/1.7));for(let st=0;st<Ot;st++)for(let Qt=0;Qt<Et;Qt++){let It=st===0?1.9:1.55,Nt=(Qt+.5)*O.W/Et-.82/2,Gt=st===0?.55:.9+st*3;if(U&&Math.abs(O.x0+Nt+.82/2)<1.9&&st===0||Gt+It>H-.3)continue;let Gn=r()<(st===0?.42:.24)?1:0;p(ae,[1,0,0],Nt,Gt,.82,It,0,Gn,r())}let St=.5,sn=.9;for(let st=0;st<(de===2?0:2);st++){let Qt=H+.6+st*2.2,hn=O.W/2-(st+1)*(O.W/2)/(L+.5)*1.6-.4;if(hn<.4)continue;let It=Math.max(1,Math.floor(hn*2/1.3));for(let Nt=0;Nt<It;Nt++){let Gt=O.W/2-hn+(Nt+.5)*(hn*2/It)-St/2;p(ae,[1,0,0],Gt,Qt,St,sn,0,r()<.25?1:0,r())}}U&&p([0,0,yt+1.5],[1,0,0],-.12,2.6,.24,.32,3,1,.2,0)}),c([0,2.55,_-1.6],u,1.3);let M=-22;ei(d,[-90,-1.4,M],[90,0,M],[3,.2,0,0],"pz"),[-26,-9,7.5,24].forEach((O,P)=>{ei(d,[O-.06,0,M-1.2],[O+.06,3.9,M-1.08],[4,0,0,0],"pxnxpznz"),p([O-.18,0,M-1.02],[1,0,0],0,3.9,.36,.42,4,1,P*.21,0),p([O+.18,0,M-1.38],[-1,0,0],0,3.9,.36,.42,4,1,P*.21+.1,0),c([O,4,M-1],u,9)});for(let O=0;O<3;O++){let P=-44-O*24,U=-95+r()*6;for(;U<95;){let H=6+r()*5;if(!(U+H>-7&&U<7)){let L=10+r()*9+O*2,Q=3+Math.floor(r()*4),q=H*(.9+r()*.4),xe=r(),{pts:he,apex:_e}=op(H,L,q,Q);$o(d,[U,0,P],[1,0,0],he,[],.3,[H,L,q,Q],[0,xe,r()<.6?1:0,0]),ei(d,[U,0,P-12],[U+H,L,P-.3],[0,xe,0,0],"pxnx"),Tl(f,U,U+H,P-12,P-.3,L,_e-.2,[1,xe,0,0],.05);let de=Math.floor((L-1)/3.1),Se=Math.max(2,Math.floor(H/1.8));for(let le=1;le<de;le++)for(let ae=0;ae<Se;ae++)r()<.22&&p([U,0,P],[1,0,0],(ae+.5)*H/Se-.4,.9+le*3.1,.8,1.5,0,1,r())}U+=H}}let T=new Zo;function w(O,P,U,H,L,Q){ei(d,[O-U/2,0,P-U/2],[O+U/2,H,P+U/2],[0,Q,0,3],"pxnxpznz");let q=[O,H+L,P],xe=[[O-U/2,H,P+U/2],[O+U/2,H,P+U/2],[O+U/2,H,P-U/2],[O-U/2,H,P-U/2]];for(let he=0;he<4;he++){let _e=xe[he],de=xe[(he+1)%4],Se=new X().crossVectors(new X(...de).sub(new X(..._e)),new X(...q).sub(new X(..._e))).normalize().toArray();T.tri(_e,de,q,Se,[0,0],[1,0],[.5,1],[0,0,0,0],[6,Q,0,3])}}w(-62,-230,11,72,52,.1),w(-49,-230,11,72,52,.2),w(46,-190,9,50,40,.3),w(-150,-300,10,58,44,.4),w(-139,-300,10,58,44,.5),w(118,-280,9,52,42,.6),w(10,-360,8,46,34,.7);let v=_-m,b=-79,I=1.2;for(let O of[-1,1]){let P=v-.2;for(;P>b+1;){let U=Math.min(3.6+r()*2.2,P-b),H=3.1+r()*.9,L=5.5,Q=r(),q=O*I,xe=O*(I+L),he=O<0?[q,0,P]:[q,0,P-U],_e=O<0?[0,0,-1]:[0,0,1],de=r()<.35;$o(d,he,_e,[[0,0],[U,0],[U,H],[0,H]],[],0,[0,0,0,0],[de?2:0,Q,0,r()<.3?1:0]);let Se=Math.min(q,xe),le=Math.max(q,xe);ei(d,[Se,0,P-U],[le,H,P],[0,Q,0,0],"pznz"),Tl(f,Se,le,P-U,P,H,H+2.6,[1,Q,0,0],.1),[P,P-U].forEach(Ce=>{let Je=(Se+le)/2;d.tri([Se,H,Ce],[le,H,Ce],[Je,H+2.6,Ce],[0,0,Ce===P?1:-1],[Se,H],[le,H],[Je,H+2.6],[0,0,0,0],[0,Q,0,0])});let ae=.4+r()*(U-2.6);p(he,_e,ae,0,.9,2.05,1,0,r(),.03);let we=ae+1.25;we+.9<U-.2&&p(he,_e,we,.95,.9,1.2,0,r()<.55?1:0,r()),ae>1.3&&p(he,_e,ae-1.15,.95,.8,1.2,0,r()<.4?1:0,r());let ue=O<0?P-ae-.9:P-U+ae;if(ei(d,[O<0?q:q-.32,0,ue-.1],[O<0?q+.32:q,.16,ue+1],[3,Q,0,0],O<0?"pxpynzpz":"nxpynzpz"),r()<.6){let Ce=ue+(r()<.5?-.55:1.4),Je=O<0?q+.05:q-.45;ei(d,[Je,0,Ce-.2],[Je+.4,.5,Ce+.2],[5,Q,0,0],"pxnxpynzpz")}P-=U}}[[-1.13,-48,1],[1.13,-61,-1],[-1.13,-72,1]].forEach(([O,P,U],H)=>{p([O,0,P+.14*U],[0,0,-U],0,2.45,.24,.34,3,1,.3+H*.2,.06),c([O+.25*U,2.55,P],u,.9)});let C=b,N=-90;for(let O of[-1,1]){let P=O*5.2,U=r(),H=O<0?[P,0,C]:[P,0,N],L=O<0?[0,0,-1]:[0,0,1];$o(d,H,L,[[0,0],[11,0],[11,7.5],[0,7.5]],[],0,[0,0,0,0],[0,U,0,0]),Tl(f,Math.min(P,O*11),Math.max(P,O*11),N,C,7.5,10.5,[1,U,0,0],.1);for(let Q=0;Q<4;Q++)p(H,L,1+Q*2.6,4.4,.8,1.4,0,r()<.4?1:0,r());p(H,L,4.2,0,.95,2.1,1,0,r()),ei(d,[Math.min(O*I,O*5.2),0,C-.01],[Math.max(O*I,O*5.2),3.6,C],[0,U,0,0],"nz")}{let{pts:q,apex:xe}=op(8.6,6.4,6.2,4),he=[-4.3,0,N];$o(d,he,[1,0,0],q,[],.4,[8.6,6.4,6.2,4],[0,.55,1,1]),ei(d,[-4.3,0,N-10],[-4.3+8.6,6.4,N-.4],[0,.55,0,0],"pxnx"),Tl(f,-4.3,-4.3+8.6,N-10,N-.4,6.4,xe-.2,[1,.55,0,0],.05),p(he,[1,0,0],.55,.7,1.9,2.3,2,1,.13),p(he,[1,0,0],2.75,.7,1.15,2.3,2,1,.47),p(he,[1,0,0],4.5,0,1.15,2.5,1,0,.5),p(he,[1,0,0],6.25,.7,1.9,2.3,2,1,.81);for(let _e=0;_e<4;_e++)p(he,[1,0,0],.7+_e*2,3.6,.9,1.6,0,_e!==2?1:0,.2+_e*.17);p(he,[1,0,0],8.6/2-.3,6.4+.8,.6,1,0,1,.66),p(he,[1,0,0],5.85,2.3,.24,.34,3,1,.9,.12),c([1.7,2.4,N+.5],u,2),c([0,1.2,N+1.8],[1,.66,.38],1.4)}let F=new Zo,G=(O,P,U,H)=>F.quad([O,0,H],[U,0,H],[U,0,P],[O,0,P],[0,1,0],[O,H],[U,H],[U,P],[O,P],[0,0,0,0],[0,0,0,0]);G(-90,_,90,M),G(-1.1,v,1.1,_),G(-I,b,I,v),G(-5.2,N,5.2,C);let D=new bt({vertexShader:A_,fragmentShader:yw,uniforms:a,side:yi}),W=new bt({vertexShader:A_,fragmentShader:bw,uniforms:a}),Z=new bt({vertexShader:Sw,fragmentShader:Mw,uniforms:a,side:yi,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2});n.add(new Pt(d.build(),D)),n.add(new Pt(f.build(),D)),n.add(new Pt(T.build(),D)),n.add(new Pt(F.build(),W));{let O=new Hn;O.setAttribute("position",new Dt(h.p,3)),O.setAttribute("normal",new Dt(h.n,3)),O.setAttribute("fuv",new Dt(h.f,2)),O.setAttribute("aWin",new Dt(h.w,4)),n.add(new Pt(O,Z))}let B={uTime:a.uTime,uTop:{value:new qe(461848)},uHor:{value:new qe(2835814)},uGlow:{value:new qe(6965842)},uMoonDir:a.uMoonDir},re=new Pt(new Uo(1e3,32,16),new bt({vertexShader:Tw,fragmentShader:ww,uniforms:B,side:Mn,depthWrite:!1}));re.frustumCulled=!1,re.renderOrder=-1,n.add(re);let Y=t?.35:.5,R=new Sl(new Di(400,120),{textureWidth:512,textureHeight:512,clipBias:.003,shader:Ew,multisample:0});R.rotation.x=-Math.PI/2,R.position.set(0,-.9,M+60),Object.assign(R.material.uniforms,{uFogCol:a.uFogCol,uFogDen:a.uFogDen,uTime:a.uTime,uCam:a.uCam,uSky:a.uAmbSky}),n.add(R);let j=t?1400:2800,me=new Float32Array(j*3),Le=new Float32Array(j*4);for(let O=0;O<j;O++){me[O*3]=Math.random(),me[O*3+1]=Math.random(),me[O*3+2]=Math.random();for(let P=0;P<4;P++)Le[O*4+P]=Math.random()}let ee=new Hn;ee.setAttribute("position",new _i(me,3)),ee.setAttribute("aRnd",new _i(Le,4));let be={uTime:a.uTime,uCam:a.uCam,uSize:{value:t?2.2:2.6},uPR:{value:1},uTint:{value:new qe(14674165)}},Ee=new Ja(ee,new bt({vertexShader:Aw,fragmentShader:Cw,uniforms:be,transparent:!0,depthWrite:!1,premultipliedAlpha:!0,blending:or}));Ee.frustumCulled=!1,n.add(Ee);let ne=null;function ce(O){ne&&(n.remove(ne),ne.geometry.dispose(),ne.material.uniforms.t.value.dispose());let P=document.createElement("canvas");P.width=512,P.height=160;let U=P.getContext("2d");U.fillStyle="#0d1626",U.fillRect(0,0,512,160),U.strokeStyle="#b8955a",U.lineWidth=4,U.strokeRect(10,10,492,140),U.fillStyle="#e9dcc0",U.textAlign="center",U.textBaseline="middle",U.font=`400 78px ${O}`,U.fillText("SALZGANG",256,72),U.font=`500 20px ${O}`,U.fillStyle="#b8955a",U.fillText("SEIT 2019",256,128);let H=new Do(P);H.colorSpace=Mi,H.anisotropy=4;let L=new bt({uniforms:{t:{value:H},...a},vertexShader:"varying vec2 vUv; varying vec3 vP; void main(){ vUv=uv; vec4 wp=modelMatrix*vec4(position,1.); vP=wp.xyz; gl_Position=projectionMatrix*viewMatrix*wp; }",fragmentShader:`${mh}
uniform sampler2D t; uniform vec3 uCam; varying vec2 vUv; varying vec3 vP; void main(){ vec3 c = pow(texture2D(t,vUv).rgb, vec3(2.2)); vec3 n=vec3(0.,0.,1.); vec3 v=normalize(uCam-vP); c *= ambient(n)*1.5 + lamps(vP+n*.05,n,v,.6)*1.4 + .02; gl_FragColor=vec4(fogit(c,vP,uCam),1.); }`});ne=new Pt(new Di(1.5,.47),L),ne.position.set(.775,2.85,N+.06),n.add(ne)}ce(e.signFont||"serif");let ye=new Jt(4,4,{type:on}),Oe=new fh(s,ye);Oe.renderToScreen=!1,Oe.addPass(new dh(n,i));let Ae=new Yo(new Xe(256,256),.85,.55,.82);Oe.addPass(Ae);let ke=new qo(Rw);Oe.addPass(ke);let Me={p:0,target:0,mx:0,my:0,sx:0,sy:0,w:4,h:4,last:null},Te=new X;function Fe(O,P,U){Me.w=O,Me.h=P;let H=U*(t?.85:.9);Oe.setPixelRatio(1),Oe.setSize(Math.max(2,Math.round(O*H)),Math.max(2,Math.round(P*H))),Ae.resolution.set(Math.round(O*H/2),Math.round(P*H/2)),R.getRenderTarget().setSize(Math.round(O*U*Y),Math.round(P*U*Y)),i.aspect=O/P,i.updateProjectionMatrix(),be.uPR.value=H,ke.uniforms.uRes.value.set(O*H,P*H)}function Ze(O,P,U){Me.p+=(Me.target-Me.p)*(U?1:1-Math.exp(-10*O)),Me.sx+=(Me.mx-Me.sx)*(1-Math.pow(.02,O)),Me.sy+=(Me.my-Me.sy)*(1-Math.pow(.02,O));let H=T_(Me.p);a.uTime.value=U?3:P;let L=1-gl.smoothstep(Me.w/Me.h,.54,1.04),Q=gl.smoothstep(Me.p,.32,.5)*(1-gl.smoothstep(Me.p,.68,.82)),q=U?0:(1-Q*.72)*(1-L*.42),xe=H.pos.slice(),he=H.look.slice(),_e=Math.sin(Math.PI*H.t)**2;if(H.i===0&&(xe[0]+=_e*2.35,xe[1]+=_e*.58,he[0]-=_e*.48),H.i===3&&(xe[0]-=_e*.105,he[1]+=_e*.17),L&&H.i===0){let de=(1-H.t)*L;xe[2]+=26*de,xe[1]+=4*de}return i.position.set(xe[0]+Me.sx*q*.31,xe[1]+Me.sy*q*.16,xe[2]),Te.set(he[0]+Me.sx*q*.48,he[1]+Me.sy*q*.23,he[2]),i.lookAt(Te),i.fov=ap(H.fov,Math.min(78,H.fov*1.55),L),i.updateProjectionMatrix(),a.uCam.value.copy(i.position),a.uWarm.value=H.warm,R.visible=i.position.z>_+2,ke.uniforms.uTime.value=a.uTime.value,ke.uniforms.uWarm.value=H.warm,ke.uniforms.uExp.value=H.exp,ke.uniforms.uFlash.value=H.flash,Ae.strength=ap(.312,.266,H.warm)*(1-.29*H.flash),re.position.copy(i.position),Oe.render(O),Me.last=H,H}let J=[{p:0,k:"01",t:"Die Trave",s:"Salz, Speicher, sieben T\xFCrme",pos:[3,4.2,12],look:[0,9,-40]},{p:.2,k:"02",t:"Am Ufer",s:"Gegen\xFCber den alten Speichern",pos:[-5,2.1,-15],look:[-1,4,-32]},{p:.4,k:"03",t:"Der Durchgang",s:"Hinter den Giebeln liegt eine zweite Stadt"},{p:.62,k:"04",t:"Der Gang",s:"Zwei Meter breit, vierzehn Haust\xFCren"},{p:.84,k:"05",t:"Der Hof",s:"Sieben Tische, eine offene K\xFCche"},{p:.975,k:"06",t:"Bitte eintreten",s:"Ausw\xE4hlen beendet VR \xB7 Termin vereinbaren auf der Seite"}],Be={value:0},ut=new Ss;n.add(ut);let mt=new kn(70,1,.05,1200);ut.add(mt);let je=new Ts({color:329743,side:Mn,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),Tt=new Pt(new Uo(.3,16,8),je);Tt.renderOrder=1e3,Tt.frustumCulled=!1,Tt.visible=!1,mt.add(Tt);let vt=document.createElement("canvas");vt.width=1024,vt.height=300;let k=new Do(vt);k.colorSpace=jn,k.anisotropy=4;let ct=new Ts({map:k,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1}),tt=new Pt(new Di(2.3,.675),ct);tt.renderOrder=999,tt.frustumCulled=!1,tt.visible=!1,ut.add(tt);let K=e.signFont||"serif";function oe(O){let P=vt.getContext("2d");P.clearRect(0,0,1024,300),P.fillStyle="rgba(8,12,22,.78)",P.beginPath(),P.roundRect?P.roundRect(8,8,1008,284,34):P.rect(8,8,1008,284),P.fill(),P.strokeStyle="rgba(201,165,106,.65)",P.lineWidth=3,P.stroke(),P.textAlign="center",P.textBaseline="middle",P.fillStyle="#c9a56a",P.font=`600 30px ${K}`,P.fillText(`${O.k} / 06`,512,70),P.fillStyle="#f2ece1",P.font=`400 96px ${K}`,P.fillText(O.t,512,150),P.fillStyle="#cfd4dc",P.font=`italic 400 34px ${K}`,P.fillText(O.s,512,234),k.needsUpdate=!0}let fe={i:0,next:-1,fade:0,fadeT:0,hold:0,cap:0},ge=!1;function Re(){if(ge)return;ge=!0;let O=`
vec3 sgAces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ sgMain(); if(uXR>.5){ vec3 c=gl_FragColor.rgb; c=mix(c*vec3(.92,1.,1.12), c*vec3(1.12,1.,.86), uWarm); c=sgAces(c*1.1); gl_FragColor.rgb=pow(c,vec3(1./2.2)); } }`;n.traverse(U=>{let H=U.material;if(!H||!H.isShaderMaterial||H.userData.xr||!/void\s+main\s*\(\s*\)/.test(H.fragmentShader))return;H.userData.xr=!0,H.uniforms.uXR=Be,H.uniforms.uWarm||(H.uniforms.uWarm=a.uWarm);let L=H.fragmentShader.replace(/void\s+main\s*\(\s*\)/,"void sgMain()");/uniform\s+float\s+uWarm\s*;/.test(L)&&(L=L.replace(/uniform\s+float\s+uWarm\s*;/,"")),L=L.replace(/uniform\s+float\s+uTime\s*,\s*uWarm\s*;/,"uniform float uTime;"),H.fragmentShader=`uniform float uXR;
uniform float uWarm;
`+L+`
`+O,H.needsUpdate=!0});let P=R.onBeforeRender;R.onBeforeRender=function(...U){let H=Be.value;Be.value=0,P.apply(this,U),Be.value=H}}function A(O){let P=J[O],U=T_(P.p);P.pos&&(U.pos=P.pos,U.look=P.look),ut.position.set(U.pos[0],U.pos[1],U.pos[2]),ut.rotation.set(0,Math.atan2(-(U.look[0]-U.pos[0]),-(U.look[2]-U.pos[2])),0),a.uWarm.value=U.warm,R.visible=U.pos[2]>_+2,tt.position.set(0,-.5,-2.3),tt.rotation.set(-.21,0,0),oe(P),fe.cap=0}let S={};function V(){Re(),S.fog=a.uFogDen.value,S.snow=be.uSize.value,a.uFogDen.value=S.fog*1.6,be.uSize.value=S.snow*.5,Be.value=1,fe.i=0,fe.next=-1,fe.fade=1,fe.fadeT=0,fe.hold=0,tt.visible=!0,A(0)}function pe(){S.fog!=null&&(a.uFogDen.value=S.fog,be.uSize.value=S.snow),Be.value=0,tt.visible=!1,je.opacity=0}function ie(){return fe.next>=0?!1:fe.i>=J.length-1?!0:(fe.next=fe.i+1,fe.fadeT=1,!1)}function ve(O,P){a.uTime.value=P,fe.fade+=(fe.fadeT-fe.fade)*(1-Math.pow(4e-4,O)),fe.next>=0&&fe.fade>.985&&(fe.i=fe.next,fe.next=-1,A(fe.i),fe.fadeT=0,fe.hold=0),je.opacity=fe.fade,Tt.visible=fe.fade>.003,fe.hold+=O,fe.cap=Math.min(1,fe.cap+O/1.2),ct.opacity=Math.min(fe.cap,fe.hold<9?1:Math.max(0,1-(fe.hold-9)/1.5))*(1-fe.fade),fe.hold>16&&fe.i<J.length-1&&ie(),ut.updateMatrixWorld(!0);let U=new X;mt.getWorldPosition(U),a.uCam.value.copy(U),re.position.copy(U),s.setRenderTarget(null),s.render(n,mt)}return s.compile(n,i),{texture:()=>Oe.readBuffer.texture,setSize:Fe,render:Ze,setProgress(O){Me.target=ph(O,0,1)},jump(O){Me.target=Me.p=ph(O,0,1)},setPointer(O,P){Me.mx=O,Me.my=P},get progress(){return Me.p},redrawSign:ce.bind(null),xrBegin:V,xrEnd:pe,xrNext:ie,renderXR:ve,get xrStation(){return fe.i},get xrState(){return{...fe,fo:je.opacity,rig:ut.position.toArray(),cam:mt.matrixWorld.elements.slice(12,15)}},removeSign(){ne&&(n.remove(ne),ne.geometry.dispose())}}}var ph,ap,M_,Vr,Zo,Gr,wl,C_,R_,Jo,mh,A_,yw,Sw,Mw,bw,Tw,ww,Ew,Aw,Cw,Rw,I_=zt(()=>{ss();m_();__();v_();S_();rp();ph=(s,e,t)=>Math.min(t,Math.max(e,s)),ap=(s,e,t)=>s+(e-s)*t,M_=s=>s*s*s*(s*(s*6-15)+10);Vr=[{p:0,pos:[6,15,62],look:[0,11.5,-40],fov:38,warm:0,exp:1,flash:0,clock:1012},{p:.2,pos:[-9,6.5,26],look:[-1,6,-32],fov:40,warm:.1,exp:1,flash:0,clock:1034},{p:.4,pos:[.15,1.65,-24.5],look:[0,1.9,-45],fov:46,warm:.25,exp:1.05,flash:0,clock:1061},{p:.62,pos:[-.25,1.7,-55],look:[.3,1.9,-80],fov:48,warm:.45,exp:1.08,flash:0,clock:1086},{p:.84,pos:[.55,1.75,-79.6],look:[0,3.4,-90],fov:50,warm:.7,exp:1.1,flash:0,clock:1104},{p:1,pos:[-.975,1.85,-88.5],look:[-.975,1.85,-92],fov:40,warm:1,exp:1.35,flash:1,clock:1110}];Zo=class{constructor(){this.p=[],this.n=[],this.f=[],this.g=[],this.a=[]}v(e,t,n,i,r){this.p.push(e[0],e[1],e[2]),this.n.push(t[0],t[1],t[2]),this.f.push(n[0],n[1]),this.g.push(...i),this.a.push(...r)}tri(e,t,n,i,r,o,a,l,c){this.v(e,i,r,l,c),this.v(t,i,o,l,c),this.v(n,i,a,l,c)}quad(e,t,n,i,r,o,a,l,c,u,d){this.tri(e,t,n,r,o,a,l,u,d),this.tri(e,n,i,r,o,l,c,u,d)}build(){let e=new Hn;return e.setAttribute("position",new Dt(this.p,3)),e.setAttribute("normal",new Dt(this.n,3)),e.setAttribute("fuv",new Dt(this.f,2)),e.setAttribute("aGab",new Dt(this.g,4)),e.setAttribute("aPar",new Dt(this.a,4)),e.computeBoundingSphere(),e}},Gr=(s,e)=>[s[0]+e[0],s[1]+e[1],s[2]+e[2]],wl=(s,e)=>[s[0]*e,s[1]*e,s[2]*e],C_=(s,e)=>[s[1]*e[2]-s[2]*e[1],s[2]*e[0]-s[0]*e[2],s[0]*e[1]-s[1]*e[0]],R_=[0,1,0];Jo=10,mh=`
uniform vec3 uFogCol; uniform float uFogDen; uniform float uTime;
uniform vec3 uLP[${Jo}]; uniform vec3 uLC[${Jo}];
uniform vec3 uAmbSky; uniform vec3 uAmbGround; uniform vec3 uMoonDir; uniform vec3 uMoonCol;
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hash12(i),hash12(i+vec2(1,0)),f.x),mix(hash12(i+vec2(0,1)),hash12(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=.5; } return s; }
vec3 lamps(vec3 p, vec3 n, vec3 v, float spec){
  vec3 s = vec3(0.);
  for (int i=0;i<${Jo};i++){
    vec3 d = uLP[i]-p; float l2 = dot(d,d); vec3 L = d*inversesqrt(l2);
    float nd = max(dot(n,L),0.);
    float att = 1./(1.+l2*0.9);
    vec3 h = normalize(L+v);
    s += uLC[i]*att*(nd + spec*pow(max(dot(n,h),0.),48.)*3.);
  }
  return s;
}
vec3 ambient(vec3 n){ return mix(uAmbGround, uAmbSky, n.y*.5+.5); }
vec3 moon(vec3 n){ return uMoonCol*max(dot(n,normalize(uMoonDir)),0.); }
vec3 fogit(vec3 c, vec3 p, vec3 cam){
  float d = length(p-cam);
  float f = 1.-exp(-pow(d*uFogDen,1.25));
  f *= mix(1., .55, smoothstep(2., 60., p.y));
  return mix(c, uFogCol, clamp(f,0.,1.));
}
`,A_=`
attribute vec2 fuv; attribute vec4 aGab; attribute vec4 aPar;
varying vec3 vP; varying vec3 vN; varying vec2 vF; varying vec4 vG; varying vec4 vA;
void main(){ vec4 wp = modelMatrix*vec4(position,1.); vP=wp.xyz; vN=normalize(mat3(modelMatrix)*normal); vF=fuv; vG=aGab; vA=aPar; gl_Position=projectionMatrix*viewMatrix*wp; }`,yw=`
${mh}
varying vec3 vP; varying vec3 vN; varying vec2 vF; varying vec4 vG; varying vec4 vA;
uniform vec3 uCam;
// aPar: x=Typ (0 Ziegel, 1 Dach, 2 Putz, 3 Stein, 4 Metall, 5 Holz) y=Seed z=Blendnischen w=Glasur/Flutlicht
vec3 brick(vec2 f, float seed, float glazed, out float mortarOut){
  vec2 b = vec2(.29,.095);
  float row = floor(f.y/b.y);
  vec2 g = f/b; g.x += mod(row,2.)*.5 + seed*7.;
  vec2 id = floor(g); vec2 fr = fract(g);
  vec2 m = smoothstep(vec2(0.), vec2(.05,.16), fr)*smoothstep(vec2(0.), vec2(.05,.16), 1.-fr);
  float mortar = m.x*m.y;
  float fw = max(fwidth(g.x), fwidth(g.y));
  mortar = mix(mortar, .82, smoothstep(.25,.9,fw));
  float h = hash12(id+seed*31.);
  vec3 red = mix(vec3(.25,.075,.05), vec3(.4,.15,.085), h);
  float h2 = hash12(id*1.73+seed);
  red = mix(red, vec3(.17,.065,.06), step(.8, h2));          // Brandziegel, violett-dunkel
  red = mix(red, vec3(.36,.2,.12), step(.95, h2));           // ausgeblichen
  red *= .8 + .35*vnoise(fr*vec2(3.,1.5) + id*3.1);          // Oberfl\xE4che
  red *= mix(.7, 1., smoothstep(.0,.25,fr.y)*smoothstep(1.,.75,fr.y)); // Kantenschatten
  float gl = glazed*step(4.5, mod(row,6.));
  red = mix(red, vec3(.05,.045,.05), gl*.92);
  mortarOut = (1.-mortar);
  return mix(vec3(.36,.35,.33), red, mortar);
}
void main(){
  vec3 n = normalize(vN); if(!gl_FrontFacing) n = -n;
  vec3 v = normalize(uCam - vP);
  float typ = vA.x, seed = vA.y;
  vec3 alb; float spec = .05; float mo = 0.;
  if (typ < .5) {
    alb = brick(vF, seed, vA.w > .5 && vA.w < 1.5 ? 1. : 0., mo);
    // Blendnischen (wei\xDF verputzt) im Giebel
    if (vA.z > .5 && vG.z > 0. && vF.y > vG.y + .35) {
      float W = vG.x, H = vG.y, G = vG.z, nst = vG.w;
      float dx = (W*.5)/(nst+.5), dy = G/(nst+1.);
      float xc = abs(vF.x - W*.5);
      float k = floor((W*.5 - xc)/dx);
      float top = H + (k+1.)*dy - .45;
      float col = fract(vF.x/(dx) + .5);
      float inN = step(.24, col)*step(col, .76);
      float arc = 1. - smoothstep(.0, .09, (vF.y - (top - .25*abs(col-.5)*2.)));
      float niche = inN*step(vF.y, top)*arc;
      vec3 plaster = vec3(.66,.64,.6)*(.85+.15*vnoise(vF*3.));
      alb = mix(alb, plaster, niche*.95);
    }
    // Verwitterung: unten Spritzwasser, oben Ru\xDF
    alb *= mix(.72, 1., smoothstep(.0, 1.2, vF.y)) * (.85 + .15*fbm(vF*.35+seed*5.));
    // Schnee auf Simsen/Stufen
    float snow = smoothstep(.55,.9,n.y);
    alb = mix(alb, vec3(.82,.86,.92), snow);
    spec = mix(.06, .1, vA.w > .5 && vA.w < 1.5 ? 1. : 0.);
  } else if (typ < 1.5) { // Dach: Biberschwanz + Schnee
    vec2 t = vF*vec2(5.5, 6.5); float r = floor(t.y); t.x += mod(r,2.)*.5;
    vec2 fr = fract(t);
    float tile = smoothstep(.0,.12,fr.x)*smoothstep(1.,.88,fr.x)*smoothstep(0.,.25,fr.y);
    vec3 roof = mix(vec3(.16,.06,.045), vec3(.27,.1,.07), hash12(floor(t)+seed))*(.55+.45*tile);
    float s = smoothstep(.35,.75, fbm(vF*.6+seed*9.) + n.y*.35);
    alb = mix(roof, vec3(.8,.84,.9), s*.92);
    spec = .12;
  } else if (typ < 2.5) { // Kalkputz, je Haus andere T\xF6nung
    vec3 tint = mix(mix(vec3(.55,.5,.42), vec3(.5,.52,.47), step(.33, fract(seed*7.))), vec3(.58,.46,.36), step(.7, fract(seed*7.)));
    alb = tint*(.7+.3*fbm(vF*vec2(1.2,2.)+seed*10.)); alb *= .8 + .2*fbm(vF*7.);
    alb *= mix(.55, 1., smoothstep(.0, 1.4, vF.y));                         // Spritzwasserzone
    alb = mix(alb, vec3(.12,.11,.11), step(vF.y, .42)*step(-.01, vF.y));     // Sockel
    alb *= .82;
    alb = mix(alb, vec3(.8,.84,.9), smoothstep(.55,.9,n.y)); }
  else if (typ < 3.5) { alb = vec3(.3,.3,.31)*(.7+.3*fbm(vF*4.)); alb = mix(alb, vec3(.8,.84,.9), smoothstep(.6,.9,n.y)); }
  else if (typ < 4.5) { alb = vec3(.03,.035,.04); spec=.6; }
  else if (typ < 5.5) { alb = vec3(.06,.12,.09)*(.8+.2*vnoise(vF*vec2(1.,30.))); spec=.3; }
  else { alb = vec3(.2,.42,.36)*(.8+.2*vnoise(vF*vec2(8.,40.))); alb = mix(alb, vec3(.75,.8,.86), smoothstep(.75,.95,n.y)*.5); spec=.35; }
  vec3 light = ambient(n) + moon(n) + lamps(vP + n*.05, n, v, spec);
  // Flutlicht von unten (Ufer-Fassaden, Kircht\xFCrme)
  float flood = step(1.5, vA.w);
  float fh = vA.w > 2.5 ? 60. : 9.;
  float facing = vA.w > 2.5 ? .75 + .25*n.z : max(n.z*.8+.35, 0.);
  float fl = flood * exp(-max(vP.y, 0.)/fh) * facing;
  light += vec3(1.,.62,.32)*fl*(vA.w > 2.5 ? 1.0 : .55);
  vec3 c = alb*light;
  c = fogit(c, vP, uCam);
  gl_FragColor = vec4(c,1.);
}`,Sw=`
attribute vec2 fuv; attribute vec4 aWin;
varying vec2 vUv; varying vec4 vW; varying vec3 vP; varying vec3 vN;
void main(){ vUv=fuv; vW=aWin; vec4 wp=modelMatrix*vec4(position,1.); vP=wp.xyz; vN=normal; gl_Position=projectionMatrix*viewMatrix*wp; }`,Mw=`
${mh}
varying vec2 vUv; varying vec4 vW; varying vec3 vP; varying vec3 vN; uniform vec3 uCam; uniform float uWarm;
// aWin: x=Art (0 Fenster, 1 T\xFCr, 2 Restaurantfenster, 3 Laterne, 4 Lampenkopf) y=an z=Seed w=Rahmen-Seitenverh\xE4ltnis
void main(){
  vec2 uv = vUv; float kind = vW.x, lit = vW.y, sd = vW.z;
  vec3 c;
  if (kind > 2.5) { // Laternenglas / Lampenkopf
    float g = 1. - length(uv-.5)*1.2;
    c = vec3(1.,.66,.34)*(2.48 + 1.15*g) * (.992+.008*sin(uTime*1.1+sd*20.)*sin(uTime*.71));
  } else if (kind > .5 && kind < 1.5) { // T\xFCr: Holz, dunkelgr\xFCn
    vec3 wood = vec3(.05,.12,.09)*(.75+.25*vnoise(uv*vec2(3.,40.)+sd));
    float panel = step(.12,uv.x)*step(uv.x,.88)*step(.08,uv.y)*step(uv.y,.92);
    wood *= mix(.8, 1., panel);
    vec3 n = normalize(vN); vec3 v = normalize(uCam-vP);
    c = wood*(ambient(n)+moon(n)+lamps(vP+n*.05,n,v,.3));
    c = fogit(c, vP, uCam);
  } else {
    float fx = .07/max(vW.w,.2), fy = .07;
    float frame = 1. - step(fx,uv.x)*step(uv.x,1.-fx)*step(fy,uv.y)*step(uv.y,1.-fy);
    float mull = (1.-step(.018/max(vW.w,.2), abs(uv.x-.5)))+(1.-step(.016, abs(uv.y-.62)));
    frame = clamp(frame+mull,0.,1.);
    vec3 n = normalize(vN); vec3 v = normalize(uCam-vP);
    vec3 frameC = vec3(.78,.77,.74)*(ambient(n)+moon(n)+lamps(vP+n*.05,n,v,.2));
    vec3 glass;
    if (lit > .5) {
      float grad = smoothstep(-.1, 1.1, uv.y);
      vec3 warm = mix(vec3(1.,.55,.24), vec3(1.,.78,.5), hash12(vec2(sd,3.)));
      // Secondary pane inside the facade. Curtains slide relative to the mullions with the camera.
      vec2 room = uv-.12*v.xy/max(.42,abs(dot(n,v)));
      float hem=.17+.076*hash12(vec2(sd,4.));
      float curtain=smoothstep(.02,hem,room.x)*(1.-smoothstep(1.-hem,.98,room.x));
      float pleats=(1.-curtain)*(.45+.25*sin(83.*room.x+6.*room.y));
      curtain*=.88+.12*cos(16.*room.x);
      glass = warm*(.32+.71*grad*curtain)*(kind > 1.5 ? 1.41 : .96);
      glass*=1.-pleats*.75;
      glass+=uAmbSky*.25*pow(1.-abs(dot(v,n)),3.);
      if (kind > 1.5) { // Gastraum: Kerzen, Silhouetten
        float flame=sin(sd*16.+uTime*2.7)*.006;
        float cand = 1.-smoothstep(.005,.076,length((room-vec2(fract(sd*7.)*.6+.2+flame,.32+flame*.61))*vec2(2.5,1.)));
        glass += vec3(1.,.7,.4)*cand*2.5;
        vec2 diner=room-vec2(.3+.4*fract(sd*3.1)+.016*sin(.69*uTime+sd),.4);
        float fig=1.-smoothstep(.092,.121,length(diner*vec2(1.37,1.)));
        fig=max(fig,1.-smoothstep(.14,.19,length((diner+vec2(.0,.24))*vec2(.96,.75))));
        glass *= 1.-fig*.45;
      }
    } else {
      vec3 r = reflect(-v, n);
      glass = mix(vec3(.02,.03,.05), uAmbSky*1.6, smoothstep(-.2,.6,r.y))*.9 + lamps(vP+n*.05,n,v,1.)*.08;
    }
    c = mix(glass, frameC, frame);
    if (lit < .5) c = fogit(c, vP, uCam);
    else c = mix(c, uFogCol, clamp(1.-exp(-length(vP-uCam)*uFogDen*.55),0.,1.)*.85);
  }
  gl_FragColor = vec4(c,1.);
}`,bw=`
${mh}
varying vec3 vP; varying vec3 vN; varying vec2 vF; varying vec4 vG; varying vec4 vA; uniform vec3 uCam;
vec2 hash22(vec2 p){ vec3 a = fract(p.xyx*vec3(.1031,.103,.0973)); a += dot(a,a.yzx+33.33); return fract((a.xx+a.yz)*a.zy); }
void main(){
  vec3 n = vec3(0.,1.,0.); vec3 v = normalize(uCam-vP);
  vec2 p = vP.xz*vec2(5.2,6.); // Kopfsteinpflaster (Voronoi)
  vec2 ip = floor(p), fp = fract(p); float d1=8., d2=8.; vec2 cid;
  for(int j=-1;j<=1;j++) for(int i=-1;i<=1;i++){ vec2 g=vec2(i,j); vec2 o=hash22(ip+g)*.8+.1; vec2 r=g+o-fp; float d=dot(r,r); if(d<d1){d2=d1;d1=d;cid=ip+g;} else if(d<d2) d2=d; }
  float edge = sqrt(d2)-sqrt(d1);
  float fw = fwidth(p.x)+fwidth(p.y);
  float stone = smoothstep(.04, .16+fw, edge);
  stone = mix(stone, .75, smoothstep(.4,1.2,fw));
  float hv = hash12(cid);
  vec3 alb = mix(vec3(.11,.11,.12), vec3(.24,.22,.21), hv)*(.8+.2*vnoise(p*3.));
  // Schnee in den Fugen und in Flecken, Mitte festgetreten
  float trod = smoothstep(.55,.1,abs(vP.x - (vP.z < -79. ? 0. : .0))/ (vP.z < -79. ? 4. : 1.2));
  float s = smoothstep(.45,.8, fbm(vP.xz*.55)+ (1.-stone)*.5 - trod*.38);
  alb = mix(alb*mix(.35,1.,stone), vec3(.78,.82,.9), s);
  float wet = (1.-s)*(.55+.45*stone);
  vec3 light = ambient(n)*.9 + moon(n) + lamps(vP+n*.02, n, v, wet*1.6);
  vec3 c = alb*light;
  // nasse Spiegelung des Himmels
  c += uAmbSky*.35*wet*pow(1.-max(dot(n,v),0.),4.);
  c = fogit(c, vP, uCam);
  gl_FragColor = vec4(c,1.);
}`,Tw="varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix*modelViewMatrix*vec4(position,1.); gl_Position = p.xyww; }",ww=`
uniform float uTime; uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uGlow; uniform vec3 uMoonDir; varying vec3 vD;
float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
void main(){
  vec3 d = normalize(vD);
  float y = clamp(d.y, -.2, 1.);
  vec3 c = mix(uHor, uTop, pow(smoothstep(-.02, .55, y), .7));
  float az = atan(d.x, -d.z);
  c += uGlow*exp(-max(y,0.)*7.)*(.55+.45*cos(az-.9));
  // Wolkenschleier
  vec2 cp = d.xz/(d.y+.25)*1.6 + vec2(uTime*.004, 0.);
  float cl = n2(cp*1.3)*.6 + n2(cp*3.1)*.3 + n2(cp*7.)*.1;
  c = mix(c, c*1.25 + vec3(.02,.025,.04), smoothstep(.45,.85,cl)*smoothstep(.0,.25,y)*.7);
  // Sterne (sp\xE4rlich)
  vec2 sp = vec2(az*120., y*120.); float st = step(.9965, h(floor(sp)))*smoothstep(.2,.6,y);
  c += vec3(.8,.85,1.)*st*.35*(1.-smoothstep(.45,.85,cl));
  // Mond
  float md = dot(d, normalize(uMoonDir));
  c += vec3(.75,.8,.9)*smoothstep(.99955,.99975,md)*1.8 + vec3(.25,.3,.42)*pow(max(md,0.),300.)*.8;
  gl_FragColor = vec4(c,1.);
}`,Ew={name:"SalzWater",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null},uTime:{value:0},uCam:{value:new X},uFogCol:{value:new qe},uFogDen:{value:.01},uSky:{value:new qe}},vertexShader:"uniform mat4 textureMatrix; varying vec4 vUv; varying vec3 vP; void main(){ vUv = textureMatrix*vec4(position,1.); vec4 wp = modelMatrix*vec4(position,1.); vP = wp.xyz; gl_Position = projectionMatrix*viewMatrix*wp; }",fragmentShader:`
  uniform sampler2D tDiffuse; uniform float uTime; uniform vec3 uCam; uniform vec3 uFogCol; uniform float uFogDen; uniform vec3 uSky; varying vec4 vUv; varying vec3 vP;
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  float n2(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
  void main(){
    vec2 p = vP.xz;
    float w = n2(p*vec2(.35,1.6)+vec2(uTime*.12,uTime*.05))*.6 + n2(p*vec2(1.1,4.)-vec2(uTime*.2,0.))*.4;
    // Crossing wind ripples break the reflected facades only in the foreground.
    float nearWater = 1. - smoothstep(5., 43., length(vP-uCam));
    float cap = n2(p*vec2(2.4,8.) + vec2(uTime*.4, uTime*.31))-.5;
    vec2 dist = vec2((w-.5)*.016, nearWater*(.011*cap + .006*(w-.5)));
    vec4 uv = vUv; uv.xy += dist*uv.w;
    // vertikales Verwischen der Lichter (Wasser-Streifen, anamorph)
    vec3 refl = vec3(0.); float ws = 0.;
    for (int i=-3;i<=3;i++){ float k = float(i); float wk = 1.-abs(k)/4.; refl += texture2DProj(tDiffuse, uv + vec4(sin(k*1.7+uTime*.6)*.002*uv.w, k*mix(.006,.015,nearWater)*uv.w, 0., 0.)).rgb*wk; ws += wk; }
    refl /= ws;
    vec3 v = normalize(uCam - vP);
    vec3 normal = normalize(vec3((w-.5)*.09,1.,cap*.11*nearWater));
    float fres = .34 + .66*pow(1.-clamp(dot(v,normal),0.,1.), 3.);
    vec3 deep = vec3(.004,.009,.016);
    float swell = sin(p.y*3.4 + p.x*.32 - uTime*.92 + w*1.44);
    float crest = smoothstep(.74,.97,swell)*nearWater;
    vec3 c = mix(deep, refl*(.71+.28*w+.18*crest), fres);
    c += vec3(.016,.022,.041)*crest*(.65+.35*cap);
    c += uSky*.05;
    float d = length(vP-uCam); float f = 1.-exp(-pow(d*uFogDen,1.25)); c = mix(c, uFogCol, clamp(f,0.,1.));
    gl_FragColor = vec4(c,1.);
  }`},Aw=`
uniform float uTime; uniform vec3 uCam; uniform float uSize; uniform float uPR; attribute vec4 aRnd; varying float vA; varying float vNear;
void main(){
  vec3 box = vec3(36., 22., 36.);
  vec3 p = position*box;
  p.y -= uTime*(.55+aRnd.x*.5);
  // Nearby flakes drift with the same eddy instead of jittering independently.
  float gust=sin(.48*uTime + position.y*3.1 + position.z*1.6);
  p.x += uTime*.25 + .64*gust + .23*sin(uTime*.54+aRnd.y*6.28);
  p.y += .14*gust;
  p.z += sin(uTime*.5+aRnd.z*6.28)*.4;
  vec3 rel = mod(p - uCam + box*.5, box) - box*.5;
  vec3 wp = uCam + rel;
  vec4 mv = viewMatrix*vec4(wp,1.);
  gl_Position = projectionMatrix*mv;
  float dz = -mv.z;
  gl_PointSize = uSize*uPR*(0.6+aRnd.w*.9)*(14./max(dz,.4));
  gl_PointSize = min(gl_PointSize, 46.*uPR);
  vNear = 1.-smoothstep(.6,2.5,dz);
  vA = smoothstep(.2,1.2,dz)*(1.-smoothstep(14.,18.,length(rel)));
}`,Cw=`
varying float vA; varying float vNear; uniform vec3 uTint;
void main(){ float d = length(gl_PointCoord-.5); float a = 1.-smoothstep(mix(.08,.32,vNear), .5, d); float k = a*vA*mix(.8,.3,vNear); gl_FragColor = vec4(uTint*k, k); }`,Rw={uniforms:{tDiffuse:{value:null},uTime:{value:0},uWarm:{value:0},uExp:{value:1},uFlash:{value:0},uRes:{value:new Xe(1,1)},uVig:{value:1}},vertexShader:"varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }",fragmentShader:`
  uniform sampler2D tDiffuse; uniform float uTime, uWarm, uExp, uFlash, uVig; uniform vec2 uRes; varying vec2 vUv;
  vec3 aces(vec3 x){ return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
  float h(vec2 p){ return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453); }
  void main(){
    vec2 uv = vUv; vec2 cc = uv-.5;
    float ca = .00016 + .0013*dot(cc,cc);
    vec3 c = vec3(texture2D(tDiffuse, uv - cc*ca).r, texture2D(tDiffuse, uv).g, texture2D(tDiffuse, uv + cc*ca).b);
    c *= uExp;
    // Grading: k\xFChl \u2192 warm
    vec3 cool = c*vec3(.92,1.,1.12) + vec3(0.,.004,.012);
    vec3 warm = c*vec3(1.12,1.,.86);
    c = mix(cool, warm, uWarm);
    c = aces(c*1.1);
    // Split-Toning: Schatten petrol, Lichter Bernstein
    float l = dot(c, vec3(.299,.587,.114));
    c = mix(c, c*vec3(.86,1.,1.08) + vec3(0.,.006,.012), (1.-l)*.55);
    c = mix(c, c*vec3(1.06,1.,.9), smoothstep(.45,1.,l)*.5);
    float vig = 1.-smoothstep(.25,1.05,length(cc*vec2(1.,.85))*1.35);
    c *= mix(1., vig, .72*uVig);
    c = pow(c, vec3(1./2.2));
    c += (h(floor(uv*uRes))-.5)*mix(.013,.005,l);
    // Wei\xDFblende: warmes Licht frisst das Bild von der Mitte her
    float r = length(cc*vec2(uRes.x/uRes.y,1.));
    float fl = (1.-smoothstep(uFlash*1.6-.6, uFlash*1.6, r)) * uFlash;
    c = mix(c, vec3(1.,.95,.86), clamp(fl*.76 + uFlash*uFlash*.26,0.,1.));
    gl_FragColor = vec4(c,1.);
  }`}});function N_({canvas:s,mobile:e,srcFor:t,signFont:n}){let i=new lh({canvas:s,antialias:!1,alpha:!1,powerPreference:"high-performance",stencil:!1});i.setClearColor(725536,1),i.autoClear=!0;let r=e?1.25:1.5,o=Math.min(window.devicePixelRatio||1,r);i.setPixelRatio(o);let a=new Nr,l=new sr(0,1,0,-1,-10,10),c=1,u=1,d=new Di(1,1,24,8),f=new Di(1,1),h=(ne,ce,ye=0)=>{ne.scale.set(ce.width,ce.height+ye,1),ne.position.set(ce.left+ce.width/2,-(ce.top+(ce.height+ye)/2),0)},p=ne=>ne.bottom>-40&&ne.top<u+40&&ne.right>-40&&ne.left<c+40,_=[...document.querySelectorAll("main > [data-theme], footer[data-theme]")].map((ne,ce)=>{let ye=new bt({vertexShader:Lw,fragmentShader:Dw,uniforms:{uCol:{value:Iw(L_[ne.dataset.theme]||L_.night)},uVel:{value:0},uH:{value:1}},depthTest:!1,depthWrite:!1}),Oe=new Pt(d,ye);return Oe.renderOrder=ce,Oe.frustumCulled=!1,a.add(Oe),{el:ne,mesh:Oe,mat:ye}}),m=document.getElementById("stagePin"),g=P_(i,{mobile:e,signFont:n}),x=new bt({vertexShader:D_,fragmentShader:Ow,uniforms:{uTex:{value:null}},depthTest:!1,depthWrite:!1}),M=new Pt(f,x);M.renderOrder=100,M.frustumCulled=!1,a.add(M);let y=new Map,T=0,w=0,v=new Set;function b(ne){if(y.has(ne))return y.get(ne);let ce=new Cn;ce.colorSpace=Mi,ce.minFilter=An,ce.generateMipmaps=!1,ce.userData.size=new Xe(1,1),ce.userData.ready=!1;let ye=new Image;return T++,ce.userData.promise=new Promise(Oe=>{ye.onload=()=>{ce.image=ye,ce.userData.size.set(ye.naturalWidth,ye.naturalHeight),ce.needsUpdate=!0,ce.userData.ready=!0,w++,v.forEach(Ae=>Ae(w/T)),Oe(ce)},ye.onerror=()=>{w++,ce.userData.failed=!0,v.forEach(Ae=>Ae(w/T)),Oe(ce)}}),ye.decoding="async",ye.src=t(ne),y.set(ne,ce),ce}let I=[...document.querySelectorAll("img[data-gl]")].map((ne,ce)=>{let ye=b(ne.getAttribute("src")),Oe=new bt({vertexShader:Nw,fragmentShader:Fw,transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{uTex:{value:ye},uImg:{value:ye.userData.size},uSize:{value:new Xe(1,1)},uMouse:{value:new Xe(.5,.5)},uReveal:{value:0},uHover:{value:0},uVel:{value:0},uTime:{value:0},uH:{value:1},uWarm:{value:0}}}),Ae=new Pt(d,Oe);Ae.renderOrder=200+ce,Ae.frustumCulled=!1,Ae.visible=!1,a.add(Ae);let ke={img:ne,mesh:Ae,mat:Oe,tex:ye,reveal:0,revealT:0,hover:0,hoverT:0,shown:!1};return ye.userData.promise.then(()=>{ye.userData.failed&&ne.classList.add("gl-fail")}),ke}),C=document.getElementById("menuMedia"),N=[...C.querySelectorAll("img")].map(ne=>b(ne.getAttribute("src"))),F=new bt({vertexShader:D_,fragmentShader:Uw,depthTest:!1,depthWrite:!1,uniforms:{uA:{value:N[0]},uB:{value:N[0]},uImgA:{value:N[0].userData.size},uImgB:{value:N[0].userData.size},uSize:{value:new Xe(1,1)},uPtr:{value:new Xe(.5,.5)},uMix:{value:0},uTime:{value:0},uDir:{value:1},uRot:{value:0}}}),G=new Pt(f,F);G.renderOrder=150,G.frustumCulled=!1,a.add(G);let D={cur:0,mix:1,rot:0,rotT:0};function W(ne){D.rotT=ne}function Z(ne,ce){if(ne===D.cur)return;let ye=F.uniforms;ye.uA.value=ye.uMix.value>.5?ye.uB.value:ye.uA.value,ye.uImgA.value=ye.uA.value.userData.size,ye.uB.value=N[ne],ye.uImgB.value=N[ne].userData.size,ye.uDir.value=ce,D.cur=ne,D.mix=0,ye.uMix.value=0}let B={x:-1,y:-1,nx:0,ny:0};window.addEventListener("pointermove",ne=>{B.x=ne.clientX,B.y=ne.clientY,B.nx=ne.clientX/c*2-1,B.ny=-(ne.clientY/u*2-1)},{passive:!0});let re={active:!1,session:null};function Y(){if(re.active)return;c=window.innerWidth,u=window.innerHeight,o=Math.min(window.devicePixelRatio||1,r,R?R.dpr:9),i.setPixelRatio(o),i.setSize(c,u,!1),l.right=c,l.bottom=-u,l.updateProjectionMatrix();let ne=m.getBoundingClientRect();g.setSize(Math.max(2,ne.width),Math.max(2,ne.height),o)}let R=null;R=d_({renderer:i,maxDpr:o,minDpr:Math.min(1,o),onLevel:(ne,ce)=>{o=ce,i.setSize(c,u,!1);let ye=m.getBoundingClientRect();g.setSize(Math.max(2,ye.width),Math.max(2,ye.height),o)}}),Y();let j=0,me=!0,Le=null;async function ee(){try{return!!(window.isSecureContext&&navigator.xr&&navigator.xr.isSessionSupported&&await navigator.xr.isSessionSupported("immersive-vr"))}catch{return!1}}async function be({onEnd:ne}={}){if(re.active||!navigator.xr)return!1;let ce=await navigator.xr.requestSession("immersive-vr",{optionalFeatures:["local-floor"]});re.session=ce,re.active=!0,i.xr.enabled=!0,i.xr.setReferenceSpaceType("local");let ye=!1;ce.addEventListener("end",()=>{i.setAnimationLoop(null),i.xr.enabled=!1,re.active=!1,re.session=null,g.xrEnd(),setTimeout(Y,60),ne&&ne({finished:ye})}),ce.addEventListener("select",()=>{g.xrNext()&&(ye=!0,ce.end().catch(()=>{}))}),g.xrBegin(),await i.xr.setSession(ce);let Oe=0,Ae=performance.now();return i.setAnimationLoop(()=>{let ke=performance.now(),Me=Oe?Math.min(.05,Math.max(0,(ke-Oe)/1e3)):1/72;Oe=ke,g.renderXR(Me,(ke-Ae)/1e3+3)}),!0}function Ee(ne,{vel:ce=0,stageP:ye=0,reduced:Oe=!1}={}){if(re.active)return Le;j+=ne;let Ae=Pw(ce,-70,70);for(let Te of _){let Fe=Te.el.getBoundingClientRect(),Ze=Te.el.previousElementSibling;if(Ze&&Ze.classList.contains("ff-sentinel")){let Be=Math.max(Fe.top,Ze.getBoundingClientRect().top);Fe={left:Fe.left,right:Fe.right,width:Fe.width,top:Be,bottom:Fe.bottom,height:Math.max(0,Fe.bottom-Be)}}let J=Fe.height>0&&Fe.bottom>-260&&Fe.top<u+40;Te.mesh.visible=J,J&&(h(Te.mesh,Fe,260),Te.mat.uniforms.uVel.value=-Ae*1.6,Te.mat.uniforms.uH.value=Fe.height+260)}let ke=m.getBoundingClientRect();me=ke.bottom>0&&ke.top<u,M.visible=me,me&&(g.setProgress(ye),g.setPointer(Oe?0:B.nx,Oe?0:B.ny),Le=g.render(ne,j,Oe),x.uniforms.uTex.value=g.texture(),h(M,ke));let Me=C.getBoundingClientRect();if(G.visible=p(Me)&&Me.width>2,G.visible){h(G,Me);let Te=F.uniforms;D.mix=Oe?1:Math.min(1,D.mix+ne/1.08);let Fe=D.mix<.5?4*D.mix**3:1-(-2*D.mix+2)**3/2;Te.uMix.value=Fe,Te.uTime.value=j,Te.uSize.value.set(Me.width,Me.height),D.rot+=(D.rotT-D.rot)*(Oe?1:1-Math.exp(-5.4*ne)),Te.uRot.value=D.rot;let Ze=B.x>=Me.left&&B.x<=Me.right&&B.y>=Me.top&&B.y<=Me.bottom,J=Ze?(B.x-Me.left)/Me.width:.5,Be=Ze?1-(B.y-Me.top)/Me.height:.5,ut=1-Math.exp(-4.3*ne);Te.uPtr.value.x+=((Oe?0:J)-Te.uPtr.value.x)*ut,Te.uPtr.value.y+=((Oe?0:Be)-Te.uPtr.value.y)*ut}for(let Te of I){let Fe=Te.img.getBoundingClientRect(),Ze=p(Fe)&&Fe.width>2&&Te.tex.userData.ready;if(Te.mesh.visible=Ze,!Ze)continue;!Te.shown&&Fe.top<u*1.03&&(Te.shown=!0,Te.revealT=1),Te.reveal+=(Te.revealT-Te.reveal)*(Oe?1:1-Math.pow(.009,ne));let J=B.x>=Fe.left&&B.x<=Fe.right&&B.y>=Fe.top&&B.y<=Fe.bottom;Te.hover+=((J?1:0)-Te.hover)*(1-Math.pow(.02,ne));let Be=Te.mat.uniforms;J&&Be.uMouse.value.set((B.x-Fe.left)/Fe.width,1-(B.y-Fe.top)/Fe.height),Be.uReveal.value=Te.reveal,Be.uHover.value=Oe?0:Te.hover,Be.uVel.value=Oe?0:Ae,Be.uTime.value=j,Be.uSize.value.set(Fe.width,Fe.height),Be.uH.value=Fe.height,Be.uImg.value=Te.tex.userData.size,h(Te.mesh,Fe)}return i.setRenderTarget(null),i.render(a,l),R&&R.frame(performance.now()),Le}return{renderer:i,city:g,frame:Ee,resize:Y,menuTo:Z,menuRot:W,tex:b,xrSupported:ee,enterXR:be,get xrActive(){return re.active},exitXR(){re.session&&re.session.end().catch(()=>{})},onProgress(ne){v.add(ne)},get texProgress(){return T?w/T:1},allTextures:()=>Promise.all([...y.values()].map(ne=>ne.userData.promise)),revealAll(){I.forEach(ne=>{ne.shown=!0,ne.revealT=1,ne.reveal=1})}}}var Pw,Iw,L_,Lw,Dw,Nw,Fw,Uw,Ow,D_,F_=zt(()=>{ss();p_();I_();Pw=(s,e,t)=>Math.min(t,Math.max(e,s)),Iw=s=>{let e=parseInt(s.slice(1),16);return new X((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)},L_={night:"#0b1220",paper:"#f1ebe1",wine:"#24101a"},Lw=`
uniform float uVel, uH; varying vec2 vUv;
void main(){ vUv = uv; vec3 p = position;
  // Oberkante biegt sich mit der Scrollgeschwindigkeit (fl\xFCssige Sektionsgrenzen)
  float top = smoothstep(.5, 1., uv.y) * step(.999, uv.y);
  p.y += top * sin(uv.x*3.14159) * uVel / max(uH, 1.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }`,Dw="uniform vec3 uCol; varying vec2 vUv; void main(){ gl_FragColor = vec4(uCol,1.); }",Nw=`
uniform float uVel, uH, uHover; uniform vec2 uMouse; varying vec2 vUv; varying float vBend;
void main(){ vUv = uv; vec3 p = position;
  float b = sin(uv.x*3.14159); vBend = b;
  p.y += b * uVel * .55 / max(uH,1.);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.); }`,Fw=`
uniform sampler2D uTex; uniform vec2 uImg, uSize, uMouse; uniform float uReveal, uHover, uVel, uTime, uWarm;
varying vec2 vUv; varying float vBend;
float h21(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5453); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
vec2 cover(vec2 uv){ float rs = uSize.x/uSize.y, ri = uImg.x/uImg.y;
  vec2 s = rs > ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.); return (uv - .5) * s + .5; }
void main(){
  vec2 uv = vUv;
  // Reveal: Maske w\xE4chst von unten mit k\xF6rniger Kante wie nasses Papier
  float n = vn(uv*vec2(uSize.x/uSize.y,1.)*7.) * .5 + vn(uv*40.) * .12;
  float r = uReveal * 1.35 - .1;
  float m = smoothstep(r - .04, r, (1. - uv.y) * .85 + n * .3);
  m = 1. - m;
  float zoom = mix(1.18, 1., 1. - pow(1. - uReveal, 3.)) - uHover*.035;
  vec2 c = (cover(uv) - .5) / zoom + .5;
  // Hover: Welle aus dem Cursorpunkt
  vec2 d = uv - uMouse; d.x *= uSize.x/uSize.y; float dl = length(d);
  c += normalize(d + 1e-5) * sin(dl*38. - uTime*5.) * .0045 * uHover * exp(-dl*4.);
  // Scroll: chromatische Verschiebung
  float sh = clamp(uVel, -60., 60.) * .000044 * (.4 + vBend);
  vec3 col = vec3(texture2D(uTex, c + vec2(0., sh)).r, texture2D(uTex, c).g, texture2D(uTex, c - vec2(0., sh)).b);
  // Kante der Maske leicht warm aufleuchten lassen
  float edge = smoothstep(.0, .5, m) * (1. - smoothstep(.5, 1., m)) * step(uReveal, .98);
  col += vec3(.9,.6,.3) * edge * .5;
  col = mix(col, col*vec3(1.03,1.,.95), uWarm);
  gl_FragColor = vec4(col, m);
}`,Uw=`
uniform sampler2D uA, uB; uniform vec2 uImgA, uImgB, uSize, uPtr; uniform float uMix, uTime, uDir, uRot;
// v2: Drehteller. Die runde Holzscheibe mit dem Teller dreht sich mit dem Scrollen (Radius in Bildh\xF6hen)
const float TR = .43;
vec2 turn(vec2 t, vec2 img){ float a = img.x/img.y; vec2 p = (t - .5) * vec2(a, 1.); if (length(p) < TR){ float c = cos(uRot), s = sin(uRot); p = mat2(c, s, -s, c) * p; } return p / vec2(a, 1.) + .5; }
varying vec2 vUv;
vec2 h22(vec2 p){ p = vec2(dot(p,vec2(127.1,311.7)), dot(p,vec2(269.5,183.3))); return fract(sin(p)*43758.5453); }
vec2 cover(vec2 uv, vec2 img){ float rs = uSize.x/uSize.y, ri = img.x/img.y;
  vec2 s = rs > ri ? vec2(1., ri/rs) : vec2(rs/ri, 1.); return (uv - .5) * s + .5; }
void main(){
  vec2 uv = vUv; float asp = uSize.x/uSize.y;
  vec2 g = uv * vec2(asp, 1.) * 7.5;
  vec2 ip = floor(g), fp = fract(g);
  float F1 = 8., F2 = 8.; vec2 cell = vec2(0.), toC = vec2(0.);
  for (int y=-1; y<=1; y++) for (int x=-1; x<=1; x++){
    vec2 o = vec2(float(x), float(y)); vec2 h = h22(ip + o);
    h = .5 + .42*sin(uTime*.15 + 6.2831*h);
    vec2 r = o + h - fp; float d = dot(r,r);
    if (d < F1){ F2 = F1; F1 = d; cell = ip + o; toC = r; } else if (d < F2) F2 = d; }
  F1 = sqrt(F1); F2 = sqrt(F2);
  float hc = h22(cell).x;
  // Kristalle wachsen in Scrollrichtung \xFCber das Bild
  float sweep = uDir > 0. ? uv.y : 1. - uv.y;
  float pr = clamp(uMix * 2.2 - (hc * .5 + (1. - sweep) * .7), 0., 1.);
  float facet = pr * (1. - pr) * 4.;
  vec2 off = toC * facet * .05;
  vec2 par = (uPtr - .5) * .012;
  vec2 ca = cover(uv, uImgA); float dd = length((ca - .5) * vec2(uImgA.x/uImgA.y, 1.));
  vec2 ua = (turn(ca, uImgA) - .5) * (1. - .04*uMix) + .5 + off + par;
  vec2 ub = (turn(cover(uv, uImgB), uImgB) - .5) * (1.04 - .04*uMix) + .5 - off + par;
  vec3 a = texture2D(uA, ua).rgb, b = texture2D(uB, ub).rgb;
  vec3 col = mix(a, b, smoothstep(.35, .65, pr));
  // Salz: helle Facettenkanten und Glitzern in der \xDCbergangszone
  float edge = 1. - smoothstep(.0, .06, F2 - F1);
  col += vec3(1.,.97,.9) * edge * facet * .55;
  col += vec3(1.) * pow(max(0., 1. - F1*2.2), 6.) * facet * .35;
  col *= 1. + facet * .08;
  // Drehteller-Fuge: dunkle Rille, helle Kante innen, weicher Schatten au\xDFen
  float rim = smoothstep(TR - .007, TR, dd) * (1. - smoothstep(TR, TR + .005, dd));
  float lip = smoothstep(TR - .022, TR - .008, dd) * (1. - smoothstep(TR - .008, TR - .005, dd));
  float sh = step(TR, dd) * (1. - smoothstep(TR, TR + .05, dd));
  col *= 1. - rim * .6 - sh * .22; col += vec3(1., .95, .86) * lip * .14;
  // Vignette
  vec2 q = uv - .5; col *= 1. - dot(q,q) * .35;
  gl_FragColor = vec4(col, 1.);
}`,Ow="uniform sampler2D uTex; varying vec2 vUv; void main(){ gl_FragColor = vec4(texture2D(uTex, vUv).rgb, 1.); }",D_="varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }"});function U_(s){let e=null;try{e=s.getContext("webgl",{premultipliedAlpha:!0,alpha:!0})}catch{e=null}if(!e)return null;let t=(f,h)=>{let p=e.createShader(f);return e.shaderSource(p,h),e.compileShader(p),p},n=e.createProgram();if(e.attachShader(n,t(e.VERTEX_SHADER,Bw)),e.attachShader(n,t(e.FRAGMENT_SHADER,zw)),e.linkProgram(n),!e.getProgramParameter(n,e.LINK_STATUS))return null;e.useProgram(n);let i=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,i),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let r=e.getAttribLocation(n,"p");e.enableVertexAttribArray(r),e.vertexAttribPointer(r,2,e.FLOAT,!1,0,0);let o=e.getUniformLocation(n,"uP"),a=e.getUniformLocation(n,"uA"),l=e.getUniformLocation(n,"uR");e.enable(e.BLEND),e.blendFunc(e.ONE,e.ONE_MINUS_SRC_ALPHA);function c(){let f=Math.min(devicePixelRatio||1,1);s.width=Math.round(innerWidth*f*.75),s.height=Math.round(innerHeight*f*.75),e.viewport(0,0,s.width,s.height)}c(),addEventListener("resize",c);function u(f){e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.uniform1f(o,f),e.uniform1f(a,1),e.uniform2f(l,s.width,s.height),e.drawArrays(e.TRIANGLES,0,3)}function d(f,h,p){return s.style.visibility="visible",new Promise(_=>{let m=performance.now(),g=x=>{let M=Math.min(1,(x-m)/p),y=M<.5?4*M*M*M:1-Math.pow(-2*M+2,3)/2;u(f+(h-f)*y),M<1?requestAnimationFrame(g):(h>=1&&(s.style.visibility="hidden"),_())};requestAnimationFrame(g)})}return{cover:(f=900)=>d(1,0,f),uncover:(f=1100)=>d(0,1,f),draw:u}}function O_(s,e){document.addEventListener("click",t=>{let n=t.target.closest("a[data-transition]");if(!n||t.metaKey||t.ctrlKey||t.shiftKey||n.target==="_blank")return;let i=n.getAttribute("href");if(!(!i||i.startsWith("#"))){if(t.preventDefault(),!s||e){location.href=i;return}s.cover(850).then(()=>{location.href=i})}}),addEventListener("pageshow",t=>{t.persisted&&s&&s.uncover(600)})}var Bw,zw,B_=zt(()=>{Bw="attribute vec2 p; varying vec2 v; void main(){ v = p*.5+.5; gl_Position = vec4(p,0.,1.); }",zw=`precision mediump float; varying vec2 v; uniform float uP, uA; uniform vec2 uR;
float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0., a=.5; for(int i=0;i<5;i++){ s+=a*n(p); p*=2.03; a*=.5; } return s; }
void main(){ vec2 q = v*vec2(uR.x/uR.y,1.);
  float f = fbm(q*3.2) * .75 + (1.-v.y) * .35;
  float t = uP * 1.35 - .2;
  float m = smoothstep(t-.02, t, f);
  float e = smoothstep(t-.12, t, f) - smoothstep(t, t+.02, f);
  vec3 base = vec3(.043,.071,.125);
  vec3 c = base + vec3(1.,.6,.28) * e * 1.4 + vec3(.0,.0,.0);
  float a = (1. - m) + e*.9;
  gl_FragColor = vec4(c * uA, clamp(a,0.,1.) * uA); }`});function H_(){let s=bi("#bookingForm");if(!s)return;let e=bi("#cal"),t=bi("#slots"),n=bi("#guestsN"),i=bi("#seats"),r=bi("#summary"),o=bi("#bookingError"),a={art:"tisch",date:null,time:null,guests:2},l=p=>`${kw[p.getDay()]}, ${p.getDate()}. ${gh[p.getMonth()]}`;function c(){let p=Ko[a.art];e.innerHTML="";let _=new Date;_.setHours(0,0,0,0);let m=new Date(_);m.setDate(m.getDate()+1);let g=-1,x=new Date(m);x.setDate(x.getDate()-(x.getDay()+6)%7),["Mo","Di","Mi","Do","Fr","Sa","So"].forEach(T=>{let w=document.createElement("span");w.className="cal__h",w.textContent=T,w.setAttribute("aria-hidden","true"),e.appendChild(w)});for(let T=0;T<35;T++){let w=new Date(x);w.setDate(x.getDate()+T),w>=m&&g<0&&(g=w.getMonth());let v=document.createElement("button");v.type="button",v.textContent=w.getDate(),w>=m&&p.days.includes(w.getDay())&&p.slots.some(I=>!k_(w,I))?(v.className="has",v.setAttribute("aria-label",l(w)),v.setAttribute("aria-pressed",a.date&&+a.date==+w?"true":"false"),v.addEventListener("click",()=>{a.date=w,a.time=null,c(),u(),f()})):(v.disabled=!0,v.setAttribute("aria-hidden","true"),v.tabIndex=-1),e.appendChild(v)}let M=new Date(x);M.setDate(x.getDate()+34);let y=document.createElement("p");y.className="cal__m",y.textContent=M.getMonth()===g?`${gh[g]} ${M.getFullYear()}`:`${gh[g]} \u2013 ${gh[M.getMonth()]} ${M.getFullYear()}`,e.insertBefore(y,e.firstChild)}function u(){let p=Ko[a.art];if(t.innerHTML="",!a.date){t.innerHTML='<p class="slots__empty">Bitte zuerst einen Tag w\xE4hlen.</p>';return}p.slots.forEach((_,m)=>{let g=document.createElement("button");g.type="button";let x=k_(a.date,_);g.innerHTML=`${_}<small>${x?"ausgebucht":a.art==="feier"?"mit Fenna, 45 min":m===p.slots.length-1&&a.art==="tisch"?"letzter Start":"frei"}</small>`,g.disabled=x,g.setAttribute("aria-pressed",a.time===_?"true":"false"),g.addEventListener("click",()=>{a.time=_,u(),f()}),g.style.animation=`slotIn .6s cubic-bezier(.16,1,.3,1) ${m*50}ms both`,t.appendChild(g)})}function d(p,_=0){let m=Ko[a.art];p=Math.max(m.min,Math.min(m.max,p));let g=a.guests;if(a.guests=p,_&&g!==p&&n.animate){let x=n.querySelector("span");x.animate([{transform:"translateY(0)",opacity:1},{transform:`translateY(${-_*100}%)`,opacity:0}],{duration:180,easing:"ease-in"}).onfinish=()=>{x.textContent=p,x.animate([{transform:`translateY(${_*100}%)`,opacity:0},{transform:"translateY(0)",opacity:1}],{duration:320,easing:"cubic-bezier(.16,1,.3,1)"})}}else n.querySelector("span").textContent=p;i.innerHTML="";for(let x=0;x<Math.min(m.max,12);x++){let M=document.createElement("i");x<p&&(M.className="on"),i.appendChild(M)}f()}function f(){let p=Ko[a.art];a.date?r.textContent=`${p.label} \xB7 ${l(a.date)}${a.time?" \xB7 "+a.time+" Uhr":""} \xB7 ${a.guests} ${a.guests===1?"Person":"Personen"}`:r.textContent="Noch kein Termin gew\xE4hlt."}z_("input[name=art]",s).forEach(p=>p.addEventListener("change",()=>{a.art=p.value,a.date=null,a.time=null;let _=Ko[a.art];d(Math.max(_.min,Math.min(_.max,a.art==="feier"?12:2))),c(),u()})),z_(".guests__b",s).forEach(p=>p.addEventListener("click",()=>d(a.guests+ +p.dataset.d,+p.dataset.d))),s.addEventListener("submit",p=>{p.preventDefault();let _=new FormData(s),m=[];if(a.date||m.push("einen Tag"),a.time||m.push("eine Uhrzeit"),String(_.get("name")||"").trim()||m.push("Ihren Namen"),/^\S+@\S+\.\S+$/.test(String(_.get("email")||""))||m.push("eine g\xFCltige E-Mail-Adresse"),_.get("ok")||m.push("Ihre Best\xE4tigung der Hinweise"),m.length){o.textContent="Bitte erg\xE4nzen Sie "+m.join(", ").replace(/, ([^,]*)$/," und $1")+".";return}o.textContent="";let g=String(_.get("name")).trim().split(" ")[0];bi("#doneName").textContent=g;let x=Ko[a.art];bi("#doneText").textContent=`Ihre Anfrage f\xFCr ${x.label} am ${l(a.date)} um ${a.time} Uhr f\xFCr ${a.guests} ${a.guests===1?"Person":"Personen"} ist notiert. Fenna meldet sich innerhalb von 24 Stunden per E-Mail. (Demo: Es wurde nichts gesendet.)`;let[M,y]=a.time.split(":").map(Number),T=new Date(a.date);T.setHours(M,y,0,0);let w=C=>String(C).padStart(2,"0"),v=(C,N)=>{let F=new Date(C.getTime()+N*6e4);return`${F.getFullYear()}${w(F.getMonth()+1)}${w(F.getDate())}T${w(F.getHours())}${w(F.getMinutes())}00`},b=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Salzgang//Demo//DE","BEGIN:VEVENT",`UID:${Date.now()}@salzgang.example`,`DTSTART;TZID=Europe/Berlin:${v(T,0)}`,`DTEND;TZID=Europe/Berlin:${v(T,a.art==="feier"?45:210)}`,`SUMMARY:SALZGANG \u2013 ${x.label} (angefragt)`,"LOCATION:Salzgang 3\\, 23552 L\xFCbeck","END:VEVENT","END:VCALENDAR"].join(`\r
`);bi("#icsLink").href="data:text/calendar;charset=utf-8,"+encodeURIComponent(b),s.hidden=!0;let I=bi("#bookingDone");I.hidden=!1,I.focus()}),bi("#bookAgain").addEventListener("click",()=>{bi("#bookingDone").hidden=!0,s.hidden=!1,a.time=null,u(),f()});let h=document.createElement("style");h.textContent="@keyframes slotIn{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}",document.head.appendChild(h),c(),u(),d(2)}var bi,z_,kw,gh,Ko,k_,V_=zt(()=>{bi=(s,e=document)=>e.querySelector(s),z_=(s,e=document)=>[...e.querySelectorAll(s)],kw=["So","Mo","Di","Mi","Do","Fr","Sa"],gh=["Januar","Februar","M\xE4rz","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"],Ko={tisch:{days:[3,4,5,6],slots:["18:30","19:00","19:30","20:00","20:30"],min:1,max:6,label:"Tisch im Gastraum"},chefs:{days:[5,6],slots:["19:00"],min:1,max:4,label:"Chef's Table"},feier:{days:[2,3,4,5],slots:["14:00","15:00","16:00"],min:10,max:40,label:"Beratung Feier & Private Dining"}},k_=(s,e)=>(s.getDate()*31+s.getMonth()*7+e.length*3+ +e.slice(0,2))%5===0});function G_(s,e={}){if(!s)return null;let t=Object.assign({mode:s.dataset.ffMode||"iris",reduced:!1,curtainMinW:640,curtainMaxH:.85,fitPad:0},e),n=s.querySelector("[data-ff-fit]"),i=[],r=[],o=-1,a=!1,l=0,c=document.createElement("div");c.className="ff-sentinel",c.setAttribute("aria-hidden","true"),s.parentNode.insertBefore(c,s),s.classList.add("ff","ff--js");function u(){if(!n)return;let p=n.firstElementChild||n;n.style.fontSize="100px";let _=n.clientWidth-t.fitPad,m=p.getBoundingClientRect().width||1,g=parseFloat(n.dataset.ffFit)||1;n.style.fontSize=Math.max(32,Math.floor(100*_*g/m*100)/100)+"px"}function d(){u();let p=t.mode;p==="curtain"&&(s.classList.remove("ff--curtain"),innerWidth>=t.curtainMinW&&s.offsetHeight<innerHeight*t.curtainMaxH?s.classList.add("ff--curtain"):p="iris"),s.dataset.ffActive=p,f(!0)}function f(p){l=0;let _=innerHeight,m=c.getBoundingClientRect().top,g=Math.max(1,Math.min(s.offsetHeight,_)*.92),x=t.reduced?1:Hw((_-m)/g);!p&&Math.abs(x-o)<.001||(o=x,s.style.setProperty("--ff-p",o.toFixed(4)),s.classList.toggle("is-near",o>0),o>.55&&!a&&(a=!0,s.classList.add("is-in"),r.forEach(M=>M())),i.forEach(M=>M(o)))}let h=()=>{l||(l=requestAnimationFrame(()=>f(!1)))};return addEventListener("scroll",h,{passive:!0}),addEventListener("resize",()=>requestAnimationFrame(d)),document.fonts&&document.fonts.ready&&document.fonts.ready.then(d),d(),{el:s,get progress(){return o},refit:d,onProgress(p){return i.push(p),p(Math.max(0,o)),this},onEnter(p){return a?p():r.push(p),this}}}var Hw,W_=zt(()=>{Hw=(s,e=0,t=1)=>Math.min(t,Math.max(e,s))});function Ww(s){let e=document.createTreeWalker(s,NodeFilter.SHOW_TEXT),t,n=null,i="";for(;t=e.nextNode();)t.textContent.trim()&&(n=t,i+=t.textContent);let r=n?n.parentElement:s,o=getComputedStyle(r),a=document.createRange();a.selectNodeContents(s);let l=a.getBoundingClientRect(),c=document.createElement("span");c.style.cssText="display:inline-block;width:0;height:0;vertical-align:baseline;padding:0;margin:0",r.appendChild(c);let u=c.getBoundingClientRect().top;return c.remove(),{text:i.trim(),font:`${o.fontStyle} ${o.fontWeight} ${o.fontSize} ${o.fontFamily}`,ls:o.letterSpacing==="normal"?"0px":o.letterSpacing,left:l.left,width:l.width,top:l.top,height:l.height,base:u,size:parseFloat(o.fontSize)}}function X_(s,e,t={}){let n=Object.assign({color:"#f4efe6",reflect:.42,tint:"rgba(120,150,190,.0)",reduced:!1,ambient:!0,host:s.parentElement},t),i=s.getContext("webgl",{premultipliedAlpha:!0,alpha:!0,antialias:!1});if(!i)return s.remove(),e.classList.add("fxw-fallback"),null;let r=(R,j)=>{let me=i.createShader(R);if(i.shaderSource(me,j),i.compileShader(me),!i.getShaderParameter(me,i.COMPILE_STATUS))throw new Error(i.getShaderInfoLog(me));return me},o=i.createProgram();i.attachShader(o,r(i.VERTEX_SHADER,Vw)),i.attachShader(o,r(i.FRAGMENT_SHADER,Gw)),i.linkProgram(o),i.useProgram(o);let a=i.createBuffer();i.bindBuffer(i.ARRAY_BUFFER,a),i.bufferData(i.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),i.STATIC_DRAW);let l=i.getAttribLocation(o,"p");i.enableVertexAttribArray(l),i.vertexAttribPointer(l,2,i.FLOAT,!1,0,0);let c=R=>i.getUniformLocation(o,R),u=c("R"),d=c("t"),f=c("W"),h=c("A"),p=c("P"),_=i.createTexture();i.bindTexture(i.TEXTURE_2D,_),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MAG_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0);let m=new Float32Array(40),g=0,x=0,M=0,y=1,T=.6,w=0,v=0,b=!1,I=0,C=document.createElement("canvas"),N=C.getContext("2d");function F(){let R=s.getBoundingClientRect();y=Math.min(2,devicePixelRatio||1),x=R.width,M=R.height,s.width=Math.max(2,Math.round(x*y)),s.height=Math.max(2,Math.round(M*y)),C.width=s.width,C.height=s.height;let j=Ww(e);N.setTransform(y,0,0,y,0,0),N.clearRect(0,0,x,M),N.font=j.font,"letterSpacing"in N&&(N.letterSpacing=j.ls);let me=j.text,Le=N.measureText(me),ee=Le.actualBoundingBoxAscent||j.size*.7,be=j.width/(Le.width||1),Ee=0,ne=j.base-R.top;N.save(),N.translate(j.left-R.left,0),N.scale(be,1),N.fillStyle=n.color,N.fillText(me,Ee,ne),N.save(),N.translate(0,ne*2+2),N.scale(1,-1),N.globalAlpha=n.reflect,N.fillText(me,Ee,ne),N.restore(),N.restore();let ce=N.createLinearGradient(0,ne,0,ne+ee*1.05);ce.addColorStop(0,"rgba(0,0,0,0)"),ce.addColorStop(1,"rgba(0,0,0,1)"),N.globalCompositeOperation="destination-out",N.fillStyle=ce,N.fillRect(0,ne+1,x,M-ne),N.globalCompositeOperation="source-over",T=(ne+1)/M,i.bindTexture(i.TEXTURE_2D,_),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,C),i.viewport(0,0,s.width,s.height),i.uniform2f(u,x,M),i.uniform1f(f,T),e.classList.add("fxw-on"),G()}function G(){i.uniform1f(d,w),i.uniform1f(h,n.reduced?.6:1),i.uniform4fv(p,m),i.clearColor(0,0,0,0),i.clear(i.COLOR_BUFFER_BIT),i.drawArrays(i.TRIANGLE_STRIP,0,4)}function D(R,j,me=1){if(n.reduced)return;let Le=g++%10*4;m[Le]=R/x,m[Le+1]=j/M,m[Le+2]=0,m[Le+3]=me}function W(R){if(!b)return;let j=Math.min(.05,(R-(v||R))/1e3);v=R,w+=j;for(let me=0;me<40;me+=4)m[me+3]>0&&(m[me+2]+=j,m[me+2]>3.2&&(m[me+3]=0));n.ambient&&(I-=j)<0&&(I=2.6+Math.random()*2,D(x*(.15+Math.random()*.7),M*(T+.05+Math.random()*(1-T)*.6),.45)),G(),requestAnimationFrame(W)}let Z=(R,j)=>{let me=s.getBoundingClientRect();return[R-me.left,j-me.top]},B=0,re=(R,j)=>{let me=performance.now();if(me-B<110)return;B=me;let[Le,ee]=Z(R,j);Le>=0&&ee>=0&&Le<=x&&ee<=M&&D(Le,ee,.55)};n.host.addEventListener("pointermove",R=>re(R.clientX,R.clientY),{passive:!0}),n.host.addEventListener("touchmove",R=>{let j=R.touches[0];j&&re(j.clientX,j.clientY)},{passive:!0}),n.host.addEventListener("pointerdown",R=>{let[j,me]=Z(R.clientX,R.clientY);D(j,me,1.25)}),new IntersectionObserver(R=>{R[0].isIntersecting&&!n.reduced?b||(b=!0,v=0,requestAnimationFrame(W)):b=!1},{rootMargin:"60px"}).observe(s);let Y=0;return addEventListener("resize",()=>{clearTimeout(Y),Y=setTimeout(F,180)}),F(),{repaint:F,drop:D}}var Vw,Gw,q_=zt(()=>{Vw="attribute vec2 p;varying vec2 v;void main(){v=vec2(p.x*.5+.5,.5-p.y*.5);gl_Position=vec4(p,0.,1.);}",Gw=`precision mediump float;uniform sampler2D T;uniform vec2 R;uniform float t,W,A;uniform vec4 P[10];varying vec2 v;
void main(){vec2 uv=v;float asp=R.x/R.y;float below=smoothstep(W-.004,W+.03,uv.y);float dp=max(0.,uv.y-W);vec2 d=vec2(0.);
d.x+=below*(sin(uv.y*(140.-dp*60.)-t*2.)*.0035+sin(uv.y*41.+t*1.1)*.003)*(.35+dp*4.)*A;d.y+=below*sin(uv.x*22.+t*1.6)*.0018*A;float hl=0.;
for(int i=0;i<10;i++){vec4 r=P[i];if(r.w>0.){vec2 q=(uv-r.xy)*vec2(asp,1.);float L=length(q);float fr=r.z*.42;float ring=exp(-pow((L-fr)*11.,2.));float w=sin(L*64.-r.z*13.)*ring*exp(-r.z*1.25)*r.w;d+=q/(L+1e-4)*w*.022/vec2(asp,1.);hl+=w;}}
vec4 c=texture2D(T,uv+d);float h=max(0.,hl);c.rgb+=vec3(.95,.97,1.)*h*(.12*c.a+.05);c.a=max(c.a,h*.05);gl_FragColor=c;}`});function Y_(s,e=document){e.querySelectorAll(s).forEach(t=>{if(t.querySelector(".ba__arr"))return;let n=!1;t.querySelectorAll('span[aria-hidden="true"]').forEach(r=>{let o=r.textContent.trim();(o==="\u2192"||o==="\u2193")&&(n=o==="\u2193",r.remove())});let i=document.createElement("span");i.className="ba__arr",i.setAttribute("aria-hidden","true"),t.classList.add("ba"),(n||t.dataset.ba==="down")&&t.classList.add("ba--down"),t.appendChild(i)})}var $_=zt(()=>{});function J_(s,e={}){if(!s)return;let t=Object.assign({on:"Bewegung reduzieren",off:"Bewegung wieder einschalten",sys:"Bewegung reduziert (Systemeinstellung)",className:"mt"},e),n=matchMedia("(prefers-reduced-motion: reduce)").matches,i=/[?&]motion=reduced/.test(location.search),r=document.createElement("button");return r.type="button",r.className=t.className,r.setAttribute("aria-pressed",String(n||i)),r.innerHTML='<span class="mt__dot" aria-hidden="true"></span><span></span>',r.lastChild.textContent=n?t.sys:i?t.off:t.on,n&&(r.disabled=!0),r.addEventListener("click",()=>{let o=new URL(location.href);i?o.searchParams.delete("motion"):o.searchParams.set("motion","reduced"),location.href=o.toString()}),s.appendChild(r),r}var Z_,K_=zt(()=>{Z_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches||/[?&]motion=reduced/.test(location.search)});var sE=sv(()=>{pm();og();pg();F_();B_();V_();W_();q_();$_();K_();_t.registerPlugin(Ke);var nt=(s,e=document)=>e.querySelector(s),Kt=(s,e=document)=>[...e.querySelectorAll(s)],Ni=(s,e,t)=>Math.min(t,Math.max(e,s)),lr=document.documentElement,Wr=Z_(),ev=/OculusBrowser|Quest|Pico|Wolvic|MetaQuest/i.test(navigator.userAgent);ev&&lr.classList.add("xr-device");var Q_=!ev&&matchMedia("(hover: hover) and (pointer: fine)").matches,Xw=()=>innerWidth<901,qw=new URLSearchParams(location.search),Yw=qw.has("nogl");Wr||lr.classList.add("motion");var tv=location.protocol==="file:";function $w(){return tv?new Promise(s=>{let e=document.createElement("script");e.src="assets/js/img-data.js",e.onload=s,e.onerror=s,document.head.appendChild(e)}):Promise.resolve()}var Zw=s=>tv&&window.__SG_IMG&&window.__SG_IMG[s.split("/").pop()]||s;function Jw(){if(Yw)return!1;try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}function j_(s){let e=s.textContent;return s.textContent="",[...e].forEach(t=>{let n=document.createElement("span");n.className="ch",n.textContent=t,n.setAttribute("aria-hidden","true"),s.appendChild(n)}),Kt(".ch",s)}function Kw(s){let e=t=>{[...t.childNodes].forEach(n=>{if(n.nodeType===3){let i=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(r=>{if(!r)return;if(/^\s+$/.test(r)){i.appendChild(document.createTextNode(" "));return}let o=document.createElement("span");o.className="w",[...r].forEach(a=>{let l=document.createElement("span");l.className="ch",l.textContent=a,o.appendChild(l)}),i.appendChild(o)}),n.replaceWith(i)}else n.nodeType===1&&e(n)})};return e(s),Kt(".ch",s)}function Qw(s){let e=t=>{[...t.childNodes].forEach(n=>{if(n.nodeType===3){let i=document.createDocumentFragment();n.textContent.split(/(\s+)/).forEach(r=>{if(!r)return;if(/^\s+$/.test(r)){i.appendChild(document.createTextNode(" "));return}let o=document.createElement("span");o.className="split-w";let a=document.createElement("span");a.textContent=r,o.appendChild(a),i.appendChild(o)}),n.replaceWith(i)}else n.nodeType===1&&n.tagName!=="BR"&&e(n)})};return e(s),Kt(".split-w > span",s)}function jw(){let t="M0 130",n=[[20,40,26,"g"],[70,60,56,"h"],[150,28,34,"g"],[190,46,112,"d"],[250,30,40,"g"],[292,22,96,"s"],[330,36,30,"g"],[378,52,120,"d"],[442,30,38,"g"],[486,20,88,"s"],[520,34,34,"g"],[566,22,92,"s"],[600,30,28,"g"]];for(let[i,r,o,a]of n){if(a==="g"&&(t+=` L${i} 130 L${i} ${130-o*.6} L${i+r/2} ${130-o} L${i+r} ${130-o*.6} L${i+r} 130`),a==="s"&&(t+=` L${i} 130 L${i} ${130-o*.45} L${i+r/2} ${130-o} L${i+r} ${130-o*.45} L${i+r} 130`),a==="d"){let l=r*.38;t+=` L${i} 130 L${i} ${130-o*.42} L${i+l/2} ${130-o} L${i+l} ${130-o*.42} L${i+r-l} ${130-o*.42} L${i+r-l/2} ${130-o} L${i+r} ${130-o*.42} L${i+r} 130`}if(a==="h"){let l=r*.3;t+=` L${i} 130 L${i} ${130-o*.55} L${i+l/2} ${130-o} L${i+l} ${130-o*.55} L${i+r-l} ${130-o*.55} L${i+r-l/2} ${130-o} L${i+r} ${130-o*.55} L${i+r} 130`}}return t+" L640 130"}function eE(){let s=new Intl.DateTimeFormat("de-DE",{timeZone:"Europe/Berlin",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:!1}),e=Object.fromEntries(s.formatToParts(new Date).map(n=>[n.type,n.value]));return{wd:["So.","Mo.","Di.","Mi.","Do.","Fr.","Sa."].indexOf(e.weekday),min:+e.hour%24*60+ +e.minute}}function tE(){let{wd:s,min:e}=eE(),t=s>=3&&s<=6,n=nt("#status"),i=nt("#visitLive"),r,o="";t&&e>=1110?(r="Jetzt ge\xF6ffnet",o="is-open"):t?(r="Heute ab 18:30",o="is-soon",n.title=`\xD6ffnet in ${Math.floor((1110-e)/60)} h ${(1110-e)%60} min`):r="Ab Mittwoch 18:30",n.className="status "+o,n.querySelector("span").textContent=r,i&&(i.textContent=t?e>=1110?"Gerade ge\xF6ffnet. Wir lassen das Licht an.":"Heute ge\xF6ffnet ab 18:30 Uhr.":"Heute Ruhetag. Wieder ab Mittwoch, 18:30 Uhr.")}async function nE(){tE();let s=nt("#preloader"),e=nt("#preSky");e.setAttribute("d",jw());let t=e.getTotalLength();e.style.strokeDasharray=t,e.style.strokeDashoffset=t;let n=nt("#preNum"),i=0,r=c=>{i=Math.max(i,c),e.style.strokeDashoffset=t*(1-i),n.textContent=String(Math.round(i*100)).padStart(2,"0")};r(.04);let o=!Wr&&Jw(),a=null;if(o)try{let c=performance.now();await $w(),r(.2),await Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(u=>setTimeout(u,1600))]),a=N_({canvas:nt("#gl"),mobile:Xw(),srcFor:Zw,signFont:"Playfair"}),lr.classList.add("gl"),a.onProgress(u=>r(.25+u*.7)),await Promise.race([a.allTextures(),new Promise(u=>setTimeout(u,Math.max(300,2400-(performance.now()-c))))]),a.frame(1/60,{stageP:0}),a.frame(1/60,{stageP:0})}catch(c){console.warn("WebGL nicht verf\xFCgbar, statische Fassung",c),lr.classList.remove("gl"),a=null}else await Promise.race([document.fonts?document.fonts.ready:Promise.resolve(),new Promise(c=>setTimeout(c,1600))]);r(1);let l=U_(nt("#fx"));O_(l,Wr),iE(a),Wr?s.remove():(await new Promise(c=>setTimeout(c,350)),_t.to(s,{yPercent:-100,duration:1.1,ease:"expo.inOut",onComplete:()=>s.remove()}),_t.from("#heroWm .ch",{yPercent:110,opacity:0,duration:1.4,ease:"expo.out",stagger:.045,delay:.45}),_t.from(".hero__over span, .hero__row > *",{y:24,opacity:0,duration:1.1,ease:"expo.out",stagger:.08,delay:.8})),lr.classList.add("is-ready")}function iE(s){let e=!Wr,t=null;e&&(t=new fg({duration:1.15,easing:K=>Math.min(1,1.001-Math.pow(2,-10*K)),smoothWheel:!0,touchMultiplier:1.4}),window.__cfDrive=t,t.on("scroll",Ke.update),_t.ticker.add(K=>t.raf(K*1e3)),_t.ticker.lagSmoothing(0),window.__lenis=t);let n=(K,oe={})=>{t?t.scrollTo(K,{offset:0,duration:1.6,...oe}):K.scrollIntoView({behavior:Wr?"auto":"smooth"})};document.addEventListener("click",K=>{let oe=K.target.closest('a[href^="#"]');if(!oe)return;let fe=oe.getAttribute("href");if(fe.length<2)return;let ge=document.querySelector(fe);if(ge){if(K.preventDefault(),o(),oe.dataset.book){let Re=nt(`input[name=art][value="${oe.dataset.book}"]`);Re&&(Re.checked=!0,Re.dispatchEvent(new Event("change",{bubbles:!0})))}n(ge,{offset:fe==="#termin"?-20:0}),fe!=="#start"&&setTimeout(()=>{ge.setAttribute("tabindex","-1"),ge.focus({preventScroll:!0})},900)}});let i=nt(".burger"),r=nt("#mmenu");function o(){i.getAttribute("aria-expanded")==="true"&&(i.setAttribute("aria-expanded","false"),i.setAttribute("aria-label","Men\xFC \xF6ffnen"),r.classList.remove("is-open"),t&&t.start(),setTimeout(()=>{r.classList.contains("is-open")||(r.hidden=!0)},800))}i.addEventListener("click",()=>{if(i.getAttribute("aria-expanded")==="true")return o();r.hidden=!1,requestAnimationFrame(()=>r.classList.add("is-open")),i.setAttribute("aria-expanded","true"),i.setAttribute("aria-label","Men\xFC schlie\xDFen"),t&&t.stop(),e&&_t.from(Kt("#mmenu li, .mmenu__sec, .mmenu__addr"),{y:30,opacity:0,duration:.8,ease:"expo.out",stagger:.05,delay:.2})}),addEventListener("keydown",K=>{K.key==="Escape"&&o()});let a=nt("#nav"),l=Kt("main > [data-theme], footer[data-theme]"),c=Kt(".nav__links a"),u=scrollY;function d(){let K=t?t.scroll:scrollY;a.classList.toggle("is-solid",K>innerHeight*.6);let oe=K-u;Math.abs(oe)>4&&(a.classList.toggle("is-hidden",oe>0&&K>innerHeight*1.2&&!r.classList.contains("is-open")),u=K);let fe=40,ge=l.find(A=>{let S=A.getBoundingClientRect();return S.top<=fe&&S.bottom>fe});a.classList.toggle("is-light",!!ge&&ge.dataset.theme==="paper");let Re=null;c.forEach(A=>{let S=nt(A.getAttribute("href"));if(S){let V=S.getBoundingClientRect();V.top<innerHeight*.4&&V.bottom>innerHeight*.4&&(Re=A)}}),c.forEach(A=>A.classList.toggle("is-cur",A===Re))}let f=j_(nt("#heroWm")),h=[],p={x:-9999,y:-9999};addEventListener("pointermove",K=>{p.x=K.clientX,p.y=K.clientY},{passive:!0});function _(K,oe,fe=112.5){if(K.length)for(let ge of K){let Re=ge.getBoundingClientRect();if(Re.bottom<0||Re.top>innerHeight)return;let A=0;if(Q_){let pe=Re.left+Re.width/2-p.x,ie=Re.top+Re.height/2-p.y;A=Math.exp(-(pe*pe+ie*ie*.6)/(2*Math.pow(Re.height*.9,2)))}let S=fe-25*A,V=400+420*A+Math.min(250,Math.abs(oe)*9);ge._w=(ge._w??fe)+(S-(ge._w??fe))*.14,ge._g=(ge._g??400)+(V-(ge._g??400))*.14,ge.style.setProperty("--wd",ge._w.toFixed(1)),ge.style.setProperty("--wg",ge._g.toFixed(0))}}let m=nt("#start"),g=Kt(".panel, .stage__end",m),x=nt("#hero"),M=nt(".stage__scrim"),y=nt(".hud"),T=nt("#hudClock"),w=nt("#hudBar"),v=Kt(".hud__steps li"),b=Kt(".stage__fallback img"),I=[0,.28,.5,.72,.93];g.forEach(K=>{K._parts=[...K.children]});function C(){let K=m.getBoundingClientRect();return Ni(-K.top/(K.height-innerHeight),0,1)}let N=K=>`${String(Math.floor(K/60)).padStart(2,"0")}:${String(Math.floor(K%60)).padStart(2,"0")}`;function F(K,oe){if(!e)return;let fe=Ni(K/.07,0,1);x.style.opacity=1-fe,x.style.transform=`translate3d(0,${-fe*60}px,0)`,x.style.visibility=fe>=1?"hidden":"visible",y.style.opacity=Ni((K-.04)/.05,0,1)*(1-Ni((K-.9)/.04,0,1));for(let A of g){let S=+A.dataset.from,V=+A.dataset.in,pe=+A.dataset.out,ie=+A.dataset.to,ve=0,O=0;K>S&&K<ie&&(ve=K<V?(K-S)/(V-S):K>pe?1-(K-pe)/(ie-pe):1,O=K<V?1-ve:K>pe?-(1-ve):0),ve=Ni(ve,0,1),A.style.opacity=ve,A.classList.toggle("is-vis",ve>.5),A._parts.forEach((P,U)=>{P.style.transform=`translate3d(0,${(O*(40+U*26)).toFixed(1)}px,0)`})}M.style.setProperty("--scrim",String(1-Ni((K-.9)/.05,0,1)));let ge=I.reduce((A,S,V)=>K+.001>=S?V:A,0);v.forEach((A,S)=>A.classList.toggle("is-on",S===ge)),w.style.transform=`scaleX(${K})`;let Re=oe?oe.clock:1012+K*98;T.textContent=N(Re),s||b.forEach((A,S)=>A.classList.toggle("is-on",S===ge))}let G=nt("#kin"),D=Kt(".kin__line",G).map(K=>({el:K,chars:Kw(K)}));function W(){if(!e)return;let K=G.getBoundingClientRect();if(K.bottom<0||K.top>innerHeight)return;let oe=Ni(-K.top/(K.height-innerHeight),0,1)*4;D.forEach((fe,ge)=>{let Re=oe-ge,A=ge===D.length-1,S=ge===0?1:Ni((Re+.19)/.38,0,1),V=A?0:Ni((Re-.81)/.38,0,1),pe=S*(1-V);fe.el.style.opacity=Math.sqrt(pe),fe.el.style.transform=`translate3d(0,${(-50+(1-S-V)*124).toFixed(2)}%,0)`;let ie=fe.chars.length;fe.chars.forEach((ve,O)=>{let P=Ni(S*1.6-O/ie*.6,0,1)*(1-V),U=87.5+25*P,H=300+(A?500:250)*P*(A?Ni(Re,0,1):1);ve.style.setProperty("--wd",U.toFixed(1)),ve.style.setProperty("--wg",H.toFixed(0)),ve.style.transform=`translate3d(0,${((1-P)*.35).toFixed(3)}em,0)`,ve.style.opacity=(.78+.22*P).toFixed(2)})})}let Z=nt("#menue"),B=Kt(".course",Z),re=Kt("#menuTicks li"),Y=Kt("#menuRoll span"),R=nt(".menu__arrow"),j=Kt("#menuMedia img");B.forEach(K=>{K._chars=j_(nt(".course__name",K)),nt(".course__name",K).setAttribute("aria-label",K._chars.map(oe=>oe.textContent).join(""))});let me=0,Le=nt("#plateTags"),ee=nt("#menuMedia");function be(){let K=ee.getBoundingClientRect(),oe=Math.max(K.width/1800,K.height/1208);Le.style.setProperty("--pr",(.43*1208*oe).toFixed(1)+"px")}function Ee(K){let oe=nt(".course__sub",B[K]).textContent.split("\xB7").map(fe=>fe.trim());Kt("span",Le).forEach((fe,ge)=>{fe.textContent=oe[ge]||"",fe.classList.remove("is-in"),fe.offsetWidth,fe.classList.add("is-in")})}be(),Ee(0),addEventListener("resize",be);function ne(K,oe){if(K===me)return;let fe=B[me],ge=B[K];if(me=K,re.forEach((A,S)=>A.classList.toggle("is-on",S<=K)),Y.forEach(A=>{A.style.transform=`translateY(${-K*100}%)`}),j.forEach((A,S)=>A.classList.toggle("is-on",S===K)),Ee(K),s&&s.menuTo(K,oe),!e){fe.classList.remove("is-on"),ge.classList.add("is-on");return}_t.killTweensOf([fe,ge,fe._chars,ge._chars]),_t.to(fe,{opacity:0,y:-40*oe,duration:.45,ease:"power2.in",onComplete:()=>{fe.classList.remove("is-on"),_t.set(fe,{clearProps:"opacity,transform"})}}),ge.classList.add("is-on");let Re=Kt(".course__sub, .course__desc, .course__wine, .course__note",ge);_t.fromTo(ge,{opacity:0},{opacity:1,duration:.3,delay:.3}),_t.fromTo(ge._chars,{yPercent:70*oe,opacity:0,"--wd":87.5,"--wg":800},{yPercent:0,opacity:1,"--wd":100,"--wg":400,duration:1.2,ease:"expo.out",stagger:.035,delay:.3}),_t.fromTo(Re,{y:24,opacity:0},{y:0,opacity:1,duration:.9,ease:"expo.out",stagger:.06,delay:.45}),_t.fromTo(R,{"--draw":240},{"--draw":0,duration:1.2,ease:"power2.inOut",delay:.9})}function ce(){let K=Z.getBoundingClientRect();if(!e||K.bottom<0||K.top>innerHeight)return;let oe=Ni(-K.top/(K.height-innerHeight),0,.9999),fe=Math.floor(oe*7);fe!==me&&ne(fe,fe>me?1:-1);let ge=oe*7*1.35;s&&s.menuRot&&s.menuRot(ge),Le.style.setProperty("--rot",(ge*57.2958).toFixed(2)+"deg")}e&&_t.set(R,{"--draw":0});let ye=nt("#eveTrack"),Oe=nt("#abend"),Ae=nt("#eveClock"),ke=nt("#eveBar"),Me=null,Te=_t.matchMedia();if(e&&Te.add("(min-width: 901px)",()=>{let K=()=>Math.max(0,ye.scrollWidth-innerWidth),oe=_t.to(ye,{x:()=>-K(),ease:"none"});Me=Ke.create({trigger:Oe,start:"top top",end:()=>"+="+K()*1.1,pin:"#evePin",scrub:!0,animation:oe,invalidateOnRefresh:!0,onUpdate:S=>{ke.style.transform=`scaleX(${S.progress})`;let V=1110+S.progress*330;Ae.textContent=N(V%1440)}});let fe=null,ge=S=>{S.pointerType==="mouse"&&(fe={x:S.clientX,y:t?t.scroll:scrollY},ye.setPointerCapture(S.pointerId))},Re=S=>{if(!fe)return;let V=fe.y-(S.clientX-fe.x)*1.4;t?t.scrollTo(V,{immediate:!1,duration:.6}):scrollTo(0,V)},A=()=>{fe=null};return ye.addEventListener("pointerdown",ge),ye.addEventListener("pointermove",Re),ye.addEventListener("pointerup",A),ye.addEventListener("pointercancel",A),ye.addEventListener("keydown",S=>{if(S.key==="ArrowRight"||S.key==="ArrowLeft"){S.preventDefault();let V=(t?t.scroll:scrollY)+(S.key==="ArrowRight"?1:-1)*innerWidth*.4;t?t.scrollTo(V):scrollTo(0,V)}}),()=>{Me&&Me.kill(),oe.kill(),_t.set(ye,{clearProps:"transform"}),ye.removeEventListener("pointerdown",ge),ye.removeEventListener("pointermove",Re)}}),Kt("[data-split]").forEach(K=>{let oe=Qw(K);e&&(_t.set(oe,{yPercent:26}),Ke.create({trigger:K,start:"top 103%",once:!0,onEnter:()=>_t.to(oe,{yPercent:0,duration:.79,ease:"expo.out",stagger:.05})}))}),e){let K=Kt(".letter__text > p, .person__txt, .person > h3, .person > .person__r, .person > blockquote, .cellar__text > p, .facts, .quote, .book__intro > p, .book__facts, .book__form fieldset, .voices blockquote, .visit__text > p, .visit__dl, .faq details, .notebook__n, .notebook__cap, .ev h3, .ev p, .team__head .eyebrow, .eyebrow");K.forEach(oe=>oe.setAttribute("data-reveal","")),Ke.batch(K,{start:"top 106%",once:!0,batchMax:4,onEnter:oe=>_t.to(oe,{opacity:1,y:0,duration:.74,ease:"expo.out",stagger:.045})})}!s&&e&&Kt("img[data-gl]").forEach(K=>{_t.set(K,{clipPath:"inset(100% 0 0 0)"}),Ke.create({trigger:K,start:"top 92%",once:!0,onEnter:()=>_t.to(K,{clipPath:"inset(0% 0 0 0)",duration:1.4,ease:"expo.out"})})});let Fe=document.createElement("style");Fe.textContent=".gl img.gl-fail{opacity:1!important}",document.head.appendChild(Fe),e&&_t.fromTo(".print",{yPercent:18,rotate:9},{yPercent:-10,rotate:3,ease:"none",scrollTrigger:{trigger:".letter",start:"top bottom",end:"bottom top",scrub:!0}});let Ze=nt(".signature");e?Ke.create({trigger:Ze,start:"top 85%",once:!0,onEnter:()=>Ze.classList.add("is-drawn")}):Ze.classList.add("is-drawn"),Kt("[data-count]").forEach(K=>{let oe=+K.dataset.count;if(!e)return;let fe={v:oe>1e3?1300:0};K.textContent=Math.round(fe.v),Ke.create({trigger:K,start:"top 90%",once:!0,onEnter:()=>_t.to(fe,{v:oe,duration:2.2,ease:"expo.out",onUpdate:()=>{K.textContent=Math.round(fe.v)}})})});let J=nt("#marquee");J.innerHTML+=J.innerHTML,Kt("span",J).forEach((K,oe)=>{oe>=Kt("span",J).length/2&&K.setAttribute("aria-hidden","true")});let Be=0,ut=nt(".map__route");if(e&&ut){let K=ut.getTotalLength();_t.fromTo(ut,{strokeDasharray:`${K}`,strokeDashoffset:K},{strokeDashoffset:0,ease:"none",scrollTrigger:{trigger:".map",start:"top 80%",end:"center 45%",scrub:!0},onComplete:()=>ut.style.strokeDasharray="6 7"})}if(Q_&&e){lr.classList.add("has-cursor");let K=nt(".cursor"),oe=nt(".cursor__ring"),fe=nt(".cursor__dot"),ge=nt(".cursor__label"),Re=_t.quickTo(oe,"x",{duration:.45,ease:"power3"}),A=_t.quickTo(oe,"y",{duration:.45,ease:"power3"}),S=_t.quickTo(fe,"x",{duration:.08}),V=_t.quickTo(fe,"y",{duration:.08});addEventListener("pointermove",ie=>{K.classList.add("is-on"),Re(ie.clientX),A(ie.clientY),S(ie.clientX),V(ie.clientY)}),document.addEventListener("pointerleave",()=>K.classList.remove("is-on"));let pe=ie=>{ge.textContent=ie||"",K.classList.toggle("is-label",!!ie)};document.addEventListener("pointerover",ie=>{let ve=ie.target;if(ve.closest("#eveTrack")){pe("Ziehen"),K.classList.remove("is-link");return}if(ve.closest("#menuMedia")){pe("Scrollen");return}if(ve.closest(".ph")){pe("Ansehen");return}pe(""),K.classList.toggle("is-link",!!ve.closest("a, button, summary, label, input, textarea"))}),Kt("[data-magnetic]").forEach(ie=>{let ve=_t.quickTo(ie,"x",{duration:.6,ease:"elastic.out(1,.45)"}),O=_t.quickTo(ie,"y",{duration:.6,ease:"elastic.out(1,.45)"});ie.addEventListener("pointermove",P=>{let U=ie.getBoundingClientRect();ve((P.clientX-U.left-U.width/2)*.28),O((P.clientY-U.top-U.height/2)*.38)}),ie.addEventListener("pointerleave",()=>{ve(0),O(0)})})}H_(),Y_(".btn--brass"),J_(nt("#motionHost"));let mt=G_(nt("#fuss"),{mode:e?"curtain":"none",reduced:!e}),je=null,Tt=()=>{if(!je)try{je=X_(nt(".footer__water canvas"),nt("#footWm"),{color:"#ece6da",reflect:.4,reduced:!e,host:nt(".footer__water")})}catch{je=null}};document.fonts&&document.fonts.ready?document.fonts.ready.then(Tt):Tt(),addEventListener("resize",()=>setTimeout(()=>{mt.refit(),je&&je.repaint()},200));let vt=nt("#xrBtn");s&&vt&&s.xrSupported().then(K=>{if(!K)return;lr.classList.add("xr-device","xr-ok"),lr.classList.remove("has-cursor"),vt.hidden=!1;let oe=vt.querySelector(".btn__roll"),fe=ge=>{oe.textContent=ge,oe.dataset.text=ge};vt.addEventListener("click",async()=>{vt.disabled=!0,t&&t.stop();try{await s.enterXR({onEnd:({finished:ge})=>{vt.disabled=!1,t&&t.start(),ge&&n(nt("#termin"),{duration:2.2})}})}catch{vt.disabled=!1,t&&t.start(),fe("VR gerade nicht verf\xFCgbar"),setTimeout(()=>fe("In VR ansehen"),4e3)}})});let k=0,ct=(K,oe)=>{let fe=Math.min(.05,(oe||16)/1e3),ge=t?t.velocity:0;k+=(ge-k)*.2;let Re=C(),A=null;if(s&&(A=s.frame(fe,{vel:k,stageP:Re,reduced:Wr})),F(Re,A),W(),ce(),d(),_(f,k),_(h,k),e){Be-=(.6+Math.abs(k)*.25)*(k<-1?-1:1);let S=J.scrollWidth/2;Be<-S&&(Be+=S),Be>0&&(Be-=S),J.style.transform=`translate3d(${Be}px,0,0)`}};e?_t.ticker.add(ct):(addEventListener("scroll",()=>ct(0,16),{passive:!0}),ct(0,16),s&&s.revealAll());let tt;addEventListener("resize",()=>{clearTimeout(tt),tt=setTimeout(()=>{s&&s.resize(),Ke.refresh()},150)}),window.__sg={lenis:t,world:s,go:K=>{t?t.scrollTo(K,{immediate:!0,force:!0}):scrollTo(0,K),Ke.update()}},Ke.refresh()}nE()});sE();})();
