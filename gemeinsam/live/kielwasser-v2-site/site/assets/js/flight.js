/* Kielwasser — the same eight as the opening race, rehearsed from two camera
   positions. Renders are projections of Crew with its seat and oar rig.
   Only local pieces of the page own water. No layer follows the viewport. */
(() => {
  'use strict';
  const $ = sel => document.querySelector(sel);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  if (new URLSearchParams(location.search).get('motion') === 'reduced' ||
      navigator.connection?.saveData || !$('.chronik__track')) return;

  const atlas = new Image();
  const url = new URL('../img/neckar-eight.webp', document.currentScript.src);
  const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const smooth = t => (t = clamp(t), t*t*(3-2*t));
  const TAU = Math.PI*2;
  const track = $('.chronik__track');
  const marker = $('.chronik__boat');
  const crews = [];
  let raf = 0, last = 0, enabled = false;

  function add(name, parent, options) {
    if (!parent) return;
    const c = document.createElement('canvas');
    const g = c.getContext('2d');
    if (!g) return;
    c.className = 'kw-boat';
    c.dataset.kw = name;
    c.setAttribute('aria-hidden', 'true');
    c.style.cssText = 'position:absolute;display:block;left:0;bottom:0;margin:0;padding:0;max-width:none;max-height:none;pointer-events:none';
    if (name === 'map') {
      // Render in the map's own coordinate system, upstream of the bridge ink.
      const fo = document.createElementNS('http://www.w3.org/2000/svg', 'foreignObject');
      for (const [k,v] of Object.entries({x:0, y:182, width:600, height:146,
           'pointer-events':'none','aria-hidden':'true'})) fo.setAttribute(k, v);
      c.style.position = 'static';
      fo.append(c);
      parent.insertBefore(fo, parent.querySelector('.map__bridge'));
    } else {
      parent.append(c);
    }
    crews.push({name, c, g, parent, dir:1, phase:.23, ...options});
  }

  function measure(s) {
    const {name, parent, c, g} = s;
    let w = parent.clientWidth;
    let h = parent.clientHeight;
    let length;
    if (name === 'map') {
      w = 600; h = 146;
      length = parent.clientWidth < 430 ? 94 : 82;
    } else if (name === 'history') {
      const roomy = h > 30;
      length = roomy ? clamp(w*.145, 110, 150) : 82;
      const extra = roomy ? 20 : 11;
      // Keep all eight blades clear of the mobile navigation row.
      c.style.bottom = -extra + 'px';
      h += extra*2;
      s.trail = parent.querySelector('path');
      s.distance = s.trail.getTotalLength();
      s.curveH = parent.clientHeight;
    } else {
      // Restrict the crossing to existing breathing space below the content.
      h = Math.floor(parseFloat(getComputedStyle(parent).paddingBottom))-4;
      length = Math.min(h*2.03, clamp(w*.163, 116, 218))*s.factor;
    }
    s.w = w; s.h = h; s.length = length; s.p = null;
    s.ready = w > 0 && h > 0 && length >= 50 && parent.clientHeight > 0;
    if (!s.ready) { c.style.display = 'none'; return; }
    c.style.display = 'block';
    c.style.width = w + 'px'; c.style.height = h + 'px';
    const scale = clamp(devicePixelRatio, 1, 2);
    c.width = Math.round(w*scale); c.height = Math.round(h*scale);
    g.setTransform(c.width/w, 0, 0, c.height/h, 0, 0);
    g.imageSmoothingQuality = 'high';
  }

  function wake(s, profile) {
    const {g, length:L, phase, paper} = s;
    const ink = paper ? '28,74,97' : '202,230,241';
    const grad = g.createLinearGradient(-1.85*L,0,.4*L,0);
    grad.addColorStop(0, 'rgba('+ink+',0)');
    grad.addColorStop(.64, 'rgba('+ink+',.32)');
    grad.addColorStop(.87, 'rgba('+ink+',.65)');
    grad.addColorStop(1, 'rgba('+ink+',0)');
    g.strokeStyle = grad;
    g.lineWidth = Math.max(.82,L*.005);
    const depth = profile ? .29 : 1;
    const wave = Math.sin(phase*TAU);
    for (const side of [-1,1]) {
      const d = depth*L*side;
      g.beginPath();
      g.moveTo(L*.41,0);
      g.bezierCurveTo(L*.16,d*.040,-L*.15,d*.039,-L*.5,d*.064);
      g.bezierCurveTo(-L*.92,d*(.094+wave*.006),-L*1.38,d*.156,-L*1.83,d*.174);
      g.moveTo(-L*.39,0);
      g.bezierCurveTo(-L*.56,d*.032,-L*.72,d*(.016+wave*.004),-L*1.57,d*.118);
      g.moveTo(-L*.50,0);
      g.quadraticCurveTo(-L*.80,d*(.018-wave*.003),-L*1.24,d*.013);
      g.stroke();
      // Expanding puddles left by the four blades on this side at extraction.
      const age = (phase+.62)%1;
      const ring = L*(.010+age*.036);
      g.strokeStyle = 'rgba('+ink+','+(.50*(1-age))+')';
      g.beginPath();
      for (let i=0; i<4; i++) {
        const x = L*(-.36 + i*.151 - age*.57 + (side>0 ? .076 : 0));
        const y = d*(.119+age*.048);
        g.moveTo(x+ring,y);
        g.ellipse(x,y,ring,ring*depth*.65,0,0,TAU);
      }
      g.stroke();
      g.strokeStyle = grad;
    }
  }

  function draw(s) {
    const {name, g, w, h, p, phase, length:L, dir} = s;
    const profile = name === 'fleet';
    let x,y=h*.5,theta=0,gain = s.gain;
    g.clearRect(0,0,w,h);
    g.save();
    if (name === 'map') {
      x = w + L*.55 - (w + L*1.1)*p;
      const line = u => u < 269 ? 235 + 31*Math.pow((269-u)/269,2.1)
        : 235 + 28*Math.pow(Math.sin(clamp((u-269)/230)*Math.PI*.5),2);
      theta = Math.atan((line(x+2)-line(x-2))*.25);
      y = line(x)-182;
      g.translate(0,-182);
      g.clip(s.water);
      g.beginPath();
      g.rect(0,182,252,87);
      g.rect(252,182,348,146);
      g.clip();
      g.translate(0,182);
    } else if (name === 'history') {
      x = L/2+(w-L)*p;
      const u = x/w*s.distance;
      const point = s.trail.getPointAtLength(u);
      y += (point.y-20)*s.curveH/40;
      theta = Math.atan((s.trail.getPointAtLength(u+2).y - s.trail.getPointAtLength(u-2).y)*s.curveH*6.25/w);
    } else {
      x = -.48*L+(w+.96*L)*(dir>0 ? p : 1-p);
      const a = Math.min(h*.11, L*.056);
      y += a*Math.sin(1.5*Math.PI*p);
      theta = a*Math.cos(1.5*Math.PI*p)*1.5*Math.PI*dir/(w+.96*L);
      gain *= smooth(p/.13)*smooth((1-p)/.13);
    }
    g.translate(x, y); g.rotate(theta); g.scale(dir,1);
    g.globalAlpha = gain;
    wake(s, profile);
    const n = Math.floor(phase*42)+(profile?42:0);
    const sx = n%6*288, sy = Math.floor(n/6)*120;
    const b = L*120/288;
    if (profile) {
      // A broken reflection, confined below the hull, behind the oars.
      g.globalAlpha = gain*.2;
      for(let j=0; j<15; j+=2) {
        const dy = (j/288)*L;
        const dx = Math.sin(phase*TAU+j*2.8)*.9;
        g.drawImage(atlas,sx,sy+59-j,288,2,-L/2+dx,dy+.7,L,2*L/288);
      }
      g.globalAlpha = gain;
    }
    g.drawImage(atlas,sx,sy,288,120,-L*.5,-b*.5,L,b);
    if (!profile && !s.paper) {
      // Silvery linework on navy, with the original relief left intact.
      g.globalCompositeOperation = 'source-atop';
      g.fillStyle = '#d1ebfa';
      g.globalAlpha = .63;
      g.fillRect(-L*.5,-b*.5,L,b);
    }
    g.restore();
  }

  function animate(now) {
    raf = 0;
    if (!enabled || document.hidden) return;
    const dt = clamp((now-last)/1000, .001, .065);
    last = now;
    let busy = false;
    for (const s of crews) {
      if (!s.ready || s.outside) continue;
      const r = s.c.getBoundingClientRect();
      if (r.bottom < 0 || r.top > innerHeight || !r.height) { s.p = null; continue; }
      let target;
      if (s.name === 'history') {
        const horizontal = track.clientWidth < track.scrollWidth;
        const dist = track.scrollWidth - (horizontal ? track.clientWidth : innerWidth);
        target = clamp((horizontal ? track.scrollLeft : -track.getBoundingClientRect().left)/Math.max(1,dist));
      } else {
        const span = .84;
        target = clamp(.5+(.5-(r.top+r.bottom)*.5/innerHeight)/span);
      }
      if (s.p == null) {
        s.p = target;
        s.phase = (.21 + target*3)%1;
        draw(s);
        continue;
      }
      const dp = target - s.p;
      if (Math.abs(dp) < .00013) continue;
      // The shell coasts into its station. Direction reversals scrub the
      // stroke without turning bow and stern around or fighting native scroll.
      const step = dp*(1-Math.exp(-dt*(s.name==='history'?18:9)));
      s.p += step;
      const span = s.w;
      s.phase = (1+s.phase+clamp(step*span/(.64*s.length),-dt*1.14,dt*1.14))%1;
      draw(s);
      busy = true;
    }
    if (busy) request();
  }

  function request() {
    if (enabled && !raf && !document.hidden) raf = requestAnimationFrame(animate);
  }
  function resize() {
    if (!enabled) return;
    for (const s of crews) measure(s);
    request();
  }
  function sync() {
    enabled = !reduce.matches && !document.documentElement.classList.contains('reduced');
    if (!enabled) {
      for (const s of crews) {
        s.c.style.display = 'none';
      }
      if (marker) marker.style.removeProperty('visibility');
      return;
    }
    if (!atlas.src) { atlas.src = url.href; return; }
    if (!atlas.naturalWidth) return;
    if (!crews.length) {
      add('log', $('.zahlen'), {paper:true, gain:.53, factor:.94});
      add('training', $('#mannschaften'), {dir:-1, gain:.57, factor:1});
      add('history', $('.chronik__river'), {gain:.96});
      add('fleet', $('#bootshaus'), {gain:.58, factor:.90});
      if ($('.map__river') && window.Path2D) add('map', $('svg.map'), {
        dir:-1, gain:.9, water:new Path2D($('.map__river').getAttribute('d'))
      });
      addEventListener('scroll', request, {passive:true});
      track.addEventListener('scroll', request, {passive:true});
      addEventListener('resize', resize, {passive:true});
      document.addEventListener('visibilitychange', request);
      // The pinned timeline continues easing after the last scroll event.
      const scrub = new MutationObserver(request);
      scrub.observe(track, {attributes:true, attributeFilter:['style']});
      if (window.IntersectionObserver) {
        const visibility = new IntersectionObserver(entries => {
          for (const e of entries) {
            const s = crews.find(row => row.c === e.target);
            s.outside = !e.isIntersecting;
            if (s.outside) s.p = null;
          }
          request();
        }, {rootMargin:'120px'});
        for (const s of crews) visibility.observe(s.c);
      }
      if (window.ResizeObserver) {
        const sizes = new ResizeObserver(resize);
        for (const s of crews) sizes.observe(s.parent);
      }
    }
    if (marker && crews.some(s=>s.name==='history')) marker.style.visibility = 'hidden';
    resize();
  }
  atlas.onload = sync;
  reduce.addEventListener('change', sync);
  sync();
})();
