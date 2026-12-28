// page-404-foehn (v1) — Spielbare 404 für Friseure: Die „404“ besteht aus verwuschelten Haarsträhnen.
// Föhn-Knopf gedrückt halten (Maus, Touch, Leertaste/Enter) → die Strähnen werden glatt; fertig = „Sitzt.“
// IIFE, initialisiert sich selbst auf [data-foehn]. Test-API: window.__foehn.dry() / .reset() / .set(v)
(() => {
  const NS = 'http://www.w3.org/2000/svg';
  const sst = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
  function rnd(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
  function init(root) {
    const svg = root.querySelector('[data-foehn-svg]'), btn = root.querySelector('[data-foehn-btn]'), status = root.querySelector('[data-foehn-status]'), again = root.querySelector('[data-foehn-again]');
    const rm = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rm');
    const el = (n, a = {}, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p && p.appendChild(e); return e; };
    const id = 'f' + Math.random().toString(36).slice(2, 7), defs = el('defs', {}, svg);
    const txt = { x: 300, y: 250, 'text-anchor': 'middle', textLength: 540, lengthAdjust: 'spacingAndGlyphs', 'font-size': 300, 'font-family': getComputedStyle(root).getPropertyValue('--foehn-font') || 'Georgia, serif' };
    const cT = el('clipPath', { id: id + 'T' }, defs); el('text', txt, cT).textContent = '404';
    const mF = el('mask', { id: id + 'F', maskUnits: 'userSpaceOnUse', x: -40, y: -40, width: 680, height: 380 }, defs);
    el('text', { ...txt, fill: '#fff', stroke: '#fff', 'stroke-width': 44, 'stroke-linejoin': 'round' }, mF).textContent = '404';
    el('text', { ...txt, class: 'foehn__ghost' }, svg).textContent = '404';
    const gS = el('g', { 'clip-path': `url(#${id}T)`, class: 'foehn__strands' }, svg), gF = el('g', { mask: `url(#${id}F)`, class: 'foehn__fly' }, svg);
    const R = rnd(4), S = [], F = [];
    for (let i = 0; i < 116; i++) S.push({ x: 32 + i * 4.7, ph: R() * 6.28, f: 0.03 + R() * 0.04, n: Array.from({ length: 17 }, () => R() * 2 - 1), p: el('path', {}, gS) });
    for (let i = 0; i < 46; i++) { const x = 50 + R() * 500, y = 50 + R() * 220, a = R() * 6.28, L = 24 + R() * 36, c = (R() - 0.5) * 44, x2 = x + Math.cos(a) * L, y2 = y + Math.sin(a) * L;
      F.push({ t: R(), p: el('path', { d: `M${x.toFixed(1)} ${y.toFixed(1)} Q${((x + x2) / 2 + c).toFixed(1)} ${((y + y2) / 2 - c).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}` }, gF) }); }
    let p = 0, hold = false, raf = 0, last = 0, t = 0, done = false;
    function draw() {
      const amp = 10 * (1 - p) + (hold ? 2.2 : 0);
      for (const s of S) { let d = ''; for (let k = 0; k <= 16; k++) { const y = k * 20 - 10; const w = hold ? Math.sin(t * 9 + y * 0.03 + s.ph) * 1.6 * (y / 300) : 0;
        const xo = amp * (Math.sin(y * s.f + s.ph) * 0.7 + s.n[k] * 0.5 * (1 - p)) + w + (hold ? 3 * (y / 300) : 0); d += (k ? 'L' : 'M') + (s.x + xo).toFixed(1) + ' ' + y; } s.p.setAttribute('d', d); }
      for (const f of F) f.p.style.opacity = (1 - sst(f.t * 0.8, f.t * 0.8 + 0.25, p)).toFixed(3);
      root.style.setProperty('--dry', p.toFixed(3));
      btn.setAttribute('aria-valuenow', String(Math.round(p * 100)));
    }
    function loop(now) {
      const dt = Math.min(0.05, (now - last) / 1000 || 0); last = now; t += dt;
      if (hold) p = Math.min(1, p + dt * 0.42); else if (!done) p = Math.max(0, p - dt * 0.04);
      draw();
      if (p >= 1 && !done) finish();
      raf = (hold || (!done && p > 0)) ? requestAnimationFrame(loop) : 0;
    }
    function kick() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); } }
    function finish() { done = true; hold = false; root.classList.remove('is-blowing'); root.classList.add('is-done'); status.textContent = 'Sitzt. Die Seite gibt es trotzdem nicht – aber die Startseite schon.'; if (again) again.hidden = false; }
    function start(e) { if (done) return; if (e && e.cancelable) e.preventDefault(); hold = true; root.classList.add('is-blowing'); if (!status.dataset.t) { status.dataset.t = 1; status.textContent = 'Weiter halten …'; } if (rm) { p = 1; draw(); finish(); return; } kick(); }
    function stop() { if (!hold) return; hold = false; root.classList.remove('is-blowing'); if (!done) status.textContent = p > 0.05 ? `Noch ${Math.max(1, Math.round((1 - p) * 100))} % – halten Sie den Föhn weiter drauf.` : ''; kick(); }
    btn.addEventListener('pointerdown', start); addEventListener('pointerup', stop); addEventListener('pointercancel', stop); btn.addEventListener('contextmenu', e => e.preventDefault());
    btn.addEventListener('keydown', e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) start(e); });
    btn.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') stop(); });
    const art = root.querySelector('[data-foehn-art]'); art && art.addEventListener('pointerdown', start);
    function reset() { done = false; p = 0; delete status.dataset.t; status.textContent = ''; root.classList.remove('is-done'); if (again) again.hidden = true; draw(); }
    again && again.addEventListener('click', reset);
    draw();
    return { dry() { p = 1; draw(); finish(); }, reset, set(v) { p = Math.min(1, Math.max(0, v)); draw(); }, get progress() { return p; } };
  }
  const go = () => { const r = document.querySelector('[data-foehn]'); if (r) window.__foehn = init(r); };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', go) : go();
})();
