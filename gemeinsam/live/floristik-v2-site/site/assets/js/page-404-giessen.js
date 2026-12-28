// page-404-giessen (v1) — Spielbare 404 für Floristik/Gärtnerei: Eine welke Blume im Topf (Schild „404“).
// Gießkanne ziehen (Maus/Touch) und über die Blume halten → sie kippt und gießt, die Blume richtet sich auf und blüht.
// Tastatur: Knopf „Gießen“ gedrückt halten (Leertaste/Enter). IIFE auf [data-giessen]. Test-API: window.__giessen.bloom()/reset()/set(v)
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const L = (a, b, t) => a + (b - a) * t;
  const ease = t => t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const mix = (a, b, t) => { const A = hex(a), B = hex(b); return `rgb(${A.map((v, i) => Math.round(L(v, B[i], t))).join(',')})`; };
  function init(root) {
    const svg = root.querySelector('[data-giessen-svg]'), btn = root.querySelector('[data-giessen-btn]'), status = root.querySelector('[data-giessen-status]'), again = root.querySelector('[data-giessen-again]');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rm');
    const cs = getComputedStyle(root), V = n => cs.getPropertyValue(n).trim();
    const C = { wilt: V('--g-wilt') || '#9c8b7a', bloom: V('--g-bloom') || '#ea9cb2', heart: V('--g-heart') || '#f6d48a', leaf: V('--g-leaf') || '#5d7a3a', leafW: V('--g-leaf-wilt') || '#8a8250' };
    const el = (n, a = {}, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
    // Topf, Erde, Schild
    const gPlant = el('g', { class: 'giessen__plant' });
    const stem = el('path', { class: 'giessen__stem' }, gPlant);
    const leaves = [0, 1].map(i => el('path', { class: 'giessen__leaf', d: 'M0 0 C 14 -10 38 -10 52 0 C 38 10 14 10 0 0 Z' }, gPlant));
    const head = el('g', { class: 'giessen__head' }, gPlant);
    const petals = []; for (let i = 0; i < 9; i++) petals.push(el('ellipse', { rx: 15, ry: 27 }, head));
    const inner = []; for (let i = 0; i < 6; i++) inner.push(el('ellipse', { rx: 10, ry: 17 }, head));
    const heart = el('circle', { r: 9 }, head);
    const fallen = [[262, 334, -30], [338, 336, 40]].map(([x, y, r]) => el('ellipse', { class: 'giessen__fallen', cx: x, cy: y, rx: 13, ry: 6, transform: `rotate(${r} ${x} ${y})` }));
    el('ellipse', { class: 'giessen__soil', cx: 300, cy: 336, rx: 86, ry: 12 });
    el('path', { class: 'giessen__pot', d: 'M206 330 H394 L378 414 H222 Z' });
    el('rect', { class: 'giessen__rim', x: 198, y: 322, width: 204, height: 22, rx: 6 });
    const sign = el('g', { class: 'giessen__sign', transform: 'translate(372 286) rotate(8)' });
    el('rect', { x: -2, y: 0, width: 5, height: 70, rx: 2 }, sign); el('rect', { x: -34, y: -38, width: 70, height: 40, rx: 6 }, sign);
    const st = el('text', { x: 1, y: -10, 'text-anchor': 'middle' }, sign); st.textContent = '404';
    // Wasser + Gießkanne
    const gDrops = el('g', { class: 'giessen__drops' }); const drops = []; for (let i = 0; i < 16; i++) drops.push({ e: el('circle', { r: 3.2 }, gDrops), t: i / 16 });
    const can = el('g', { class: 'giessen__can', tabindex: '-1' });
    const canBody = el('g', {}, can);
    el('path', { d: 'M-52 -26 Q -54 -60 -18 -62 Q 18 -60 16 -26', class: 'giessen__handle' }, canBody);
    el('path', { d: 'M-60 -30 H24 L18 34 H-54 Z' }, canBody);
    el('path', { d: 'M20 -6 L78 -48 L84 -40 L24 10 Z' }, canBody);
    el('path', { d: 'M74 -56 L96 -42 L84 -28 L66 -46 Z', class: 'giessen__rose' }, canBody);
    el('rect', { x: -60, y: -6, width: 84, height: 8, class: 'giessen__band' }, canBody);
    const TIP = { x: 92, y: -38 };
    let cx = 120, cy = 150, tilt = 0, p = 0, pouring = false, hold = false, drag = null, done = false, raf = 0, last = 0, t = 0, auto = null;
    const HOME = { x: 120, y: 150 }, POUR = { x: 210, y: 120 };
    function tipPos() { const a = tilt * Math.PI / 180, c = Math.cos(a), s = Math.sin(a); return { x: cx + TIP.x * c - TIP.y * s, y: cy + TIP.x * s + TIP.y * c }; }
    function overFlower() { const a = (-0) * Math.PI / 180; const tp = { x: cx + TIP.x, y: cy + TIP.y }; void a; return tp.x > 232 && tp.x < 372 && tp.y < 290; }
    function draw() {
      const e = ease(p);
      // Stiel: welk (gebogen, Kopf hängt) → aufrecht
      const b = { x: 300, y: 332 }, c1 = { x: L(300, 302, e), y: L(250, 268, e) }, c2 = { x: L(368, 298, e), y: L(172, 190, e) }, end = { x: L(384, 300, e), y: L(236, 132, e) };
      stem.setAttribute('d', `M${b.x} ${b.y} C ${c1.x} ${c1.y} ${c2.x} ${c2.y} ${end.x} ${end.y}`);
      const ang = L(158, 0, e) + (pouring ? Math.sin(t * 6) * 1.2 : 0), sc = L(0.78, 1.06, e);
      head.setAttribute('transform', `translate(${end.x} ${end.y}) rotate(${ang}) scale(${sc})`);
      const pc = mix(C.wilt, C.bloom, e), ic = mix(C.wilt, C.bloom, clamp(e * 1.2)), open = L(0.35, 1, e);
      petals.forEach((pe, i) => { const a = (i / petals.length) * 360 - 90; const r = 14 * open + 4; pe.setAttribute('transform', `rotate(${a}) translate(0 ${-r}) scale(${L(0.75, 1, e)} ${open})`); pe.setAttribute('fill', pc); });
      inner.forEach((pe, i) => { const a = (i / inner.length) * 360 - 60; pe.setAttribute('transform', `rotate(${a}) translate(0 ${-7 * open}) scale(1 ${L(0.6, 1, e)})`); pe.setAttribute('fill', ic); pe.style.opacity = String(L(0.55, 1, e)); });
      heart.setAttribute('fill', mix(C.wilt, C.heart, e)); heart.setAttribute('r', String(L(6, 8, e)));
      // Blätter am Stiel (bei t≈0.45 der Kurve)
      const u = 0.42, q = (a, b2, c, d) => Math.pow(1 - u, 3) * a + 3 * Math.pow(1 - u, 2) * u * b2 + 3 * (1 - u) * u * u * c + u * u * u * d;
      const lx = q(b.x, c1.x, c2.x, end.x), ly = q(b.y, c1.y, c2.y, end.y);
      leaves[0].setAttribute('transform', `translate(${lx} ${ly}) rotate(${L(205, 200 - 28, e) + (pouring ? 0 : 0)}) scale(${L(0.85, 1.05, e)})`);
      leaves[1].setAttribute('transform', `translate(${lx} ${ly + 16}) rotate(${L(-20, -28 + 0, e) + L(50, 0, e)}) scale(${L(0.85, 1.05, e)})`);
      leaves.forEach(l => l.setAttribute('fill', mix(C.leafW, C.leaf, e)));
      stem.setAttribute('stroke', mix(C.leafW, C.leaf, e));
      fallen.forEach(f => { f.style.opacity = String(1 - e); f.setAttribute('fill', C.wilt); });
      can.setAttribute('transform', `translate(${cx} ${cy}) rotate(${tilt})`);
      // Tropfen
      const tp = tipPos();
      drops.forEach(d => { if (!pouring) { d.e.style.opacity = '0'; return; } const k = (d.t + t * 1.6) % 1; const x = tp.x + 6 + k * 14 + Math.sin(d.t * 40) * 6, y = tp.y + 6 + k * (328 - tp.y); d.e.setAttribute('cx', x.toFixed(1)); d.e.setAttribute('cy', y.toFixed(1)); d.e.style.opacity = String(k < 0.92 ? 0.9 : 0); });
      root.style.setProperty('--bloom', p.toFixed(3));
      btn && btn.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    }
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; t += dt;
      if (auto) { cx += (auto.x - cx) * Math.min(1, dt * 7); cy += (auto.y - cy) * Math.min(1, dt * 7); }
      pouring = !done && (hold || (!!drag && overFlower()) || (!drag && !hold && overFlower() && false));
      if (drag && overFlower() && !done) pouring = true;
      const want = pouring ? 34 : 0; tilt += (want - tilt) * Math.min(1, dt * 8);
      if (pouring && tilt > 20) p = Math.min(1, p + dt * 0.3);
      root.classList.toggle('is-pouring', pouring);
      draw();
      if (p >= 1 && !done) finish();
      const busy = hold || drag || pouring || Math.abs(tilt) > 0.3 || (auto && (Math.abs(auto.x - cx) + Math.abs(auto.y - cy) > 0.5));
      raf = busy ? requestAnimationFrame(loop) : 0;
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
    function say(s) { status.textContent = s; }
    function finish() { done = true; hold = false; pouring = false; auto = HOME; root.classList.add('is-done'); root.classList.remove('is-pouring'); say('Sie blüht wieder. Die Seite bleibt verschwunden – die Startseite nicht.'); if (again) again.hidden = false; kick(); }
    // Ziehen
    const toSvg = e => { const pt = svg.createSVGPoint(); pt.x = e.clientX; pt.y = e.clientY; const m = svg.getScreenCTM(); return m ? pt.matrixTransform(m.inverse()) : { x: 0, y: 0 }; };
    can.addEventListener('pointerdown', e => { if (done) return; e.preventDefault(); const s = toSvg(e); drag = { dx: cx - s.x, dy: cy - s.y }; auto = null; can.setPointerCapture && can.setPointerCapture(e.pointerId); root.classList.add('is-drag'); if (!status.dataset.t) { status.dataset.t = 1; say('Über die Blume halten …'); } kick(); });
    can.addEventListener('pointermove', e => { if (!drag) return; const s = toSvg(e); cx = clamp(s.x + drag.dx, 60, 520); cy = clamp(s.y + drag.dy, 70, 300); });
    const endDrag = () => { if (!drag) return; drag = null; root.classList.remove('is-drag'); if (!done && p > 0.02) say(`Noch ${Math.max(1, Math.round((1 - p) * 100))} % – sie hat noch Durst.`); kick(); };
    can.addEventListener('pointerup', endDrag); can.addEventListener('pointercancel', endDrag);
    // Knopf (Tastatur / gedrückt halten)
    function start(e) { if (done) return; if (e && e.cancelable) e.preventDefault(); if (rm) { p = 1; cx = POUR.x; cy = POUR.y; draw(); finish(); return; } hold = true; auto = POUR; say('Gießen …'); kick(); }
    function stop() { if (!hold) return; hold = false; if (!done) say(p > 0.02 ? `Noch ${Math.max(1, Math.round((1 - p) * 100))} % – weiter gießen.` : ''); kick(); }
    if (btn) { btn.addEventListener('pointerdown', start); addEventListener('pointerup', stop); addEventListener('pointercancel', stop); btn.addEventListener('contextmenu', e => e.preventDefault());
      btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); }); btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); }); }
    function reset() { done = false; p = 0; hold = false; pouring = false; tilt = 0; cx = HOME.x; cy = HOME.y; auto = null; delete status.dataset.t; say(''); root.classList.remove('is-done', 'is-pouring'); if (again) again.hidden = true; draw(); }
    again && again.addEventListener('click', reset);
    draw();
    return { bloom() { p = 1; draw(); finish(); }, reset, set(v) { p = clamp(v); draw(); }, pour(on = true) { cx = POUR.x; cy = POUR.y; tilt = on ? 34 : 0; pouring = on; draw(); }, get progress() { return p; } };
  }
  const go = () => { const r = document.querySelector('[data-giessen]'); if (r) window.__giessen = init(r); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
