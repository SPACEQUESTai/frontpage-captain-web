/* page-404-shake v1 — spielbare 404 „Schütteln zum Richten".
   Drei Anhänger (4 · 0 · 4) hängen schief an einer Leine. Schütteln richtet sie: Handy schütteln (devicemotion,
   iOS fragt per Knopf nach Erlaubnis), Maus schnell hin und her bewegen oder den Knopf „Schütteln" drücken.
   Nach drei Schüttlern hängt alles gerade, die Seite meldet „Sitzt." und zeigt den Weg zurück.
   Ohne Abhängigkeiten, läuft per file://. Auto-Start auf [data-sk]. Reduzierte Bewegung: keine Pendel, nur Zustandswechsel.
   Markup: [data-sk] > [data-sk-tag] (data-rot = Startwinkel) · [data-sk-btn] · [data-sk-perm] (hidden) · [data-sk-dots] i×3 · [data-sk-msg] · [data-sk-done] (hidden) */
(function () {
  function init(root, opts) {
    opts = opts || {};
    var need = opts.need || 3;
    var reduced = document.documentElement.classList.contains('rm') || matchMedia('(prefers-reduced-motion: reduce)').matches;
    var tags = [].slice.call(root.querySelectorAll('[data-sk-tag]')).map(function (el, i) {
      var r0 = parseFloat(el.dataset.rot || 0);
      return { el: el, r0: r0, rest: r0, a: reduced ? r0 : r0 + (i % 2 ? 10 : -10), w: 0, k: 38 + i * 7, c: 2.4 + i * 0.3 };
    });
    var btn = root.querySelector('[data-sk-btn]'), perm = root.querySelector('[data-sk-perm]');
    var dots = [].slice.call(root.querySelectorAll('[data-sk-dots] i')), msg = root.querySelector('[data-sk-msg]'), done = root.querySelector('[data-sk-done]');
    var n = 0, last = 0, fixed = false, raf = 0, t0 = 0;
    var MSG = opts.messages || ['Noch zweimal.', 'Einmal noch – fast gerade.'];
    function paint() { tags.forEach(function (t) { t.el.style.transform = 'rotate(' + t.a.toFixed(2) + 'deg)'; }); }
    function loop(ts) {
      var dt = Math.min(0.033, (ts - (t0 || ts)) / 1000); t0 = ts; var moving = false;
      tags.forEach(function (t) {
        t.w += (-t.k * (t.a - t.rest) - t.c * t.w) * dt; t.a += t.w * dt;
        if (Math.abs(t.w) > 0.4 || Math.abs(t.a - t.rest) > 0.08) moving = true;
      });
      paint(); raf = moving ? requestAnimationFrame(loop) : 0; if (!moving) t0 = 0;
    }
    function kick() { if (!raf && !reduced) raf = requestAnimationFrame(loop); if (reduced) { tags.forEach(function (t) { t.a = t.rest; }); paint(); } }
    function shake(power) {
      var now = performance.now(); if (now - last < 420) return; last = now;
      if (fixed) { tags.forEach(function (t, i) { t.w += (i % 2 ? 1 : -1) * 90 * (power || 1); }); kick(); return; }
      n = Math.min(need, n + 1);
      tags.forEach(function (t, i) { t.rest = t.r0 * (1 - n / need); t.w += (i % 2 ? 1 : -1) * (110 + Math.random() * 50) * (power || 1); });
      dots.forEach(function (d, i) { d.classList.toggle('on', i < n); });
      root.classList.add('is-shaking'); setTimeout(function () { root.classList.remove('is-shaking'); }, 380);
      if (n >= need) {
        fixed = true; root.classList.add('is-fixed');
        if (msg) msg.textContent = opts.doneText || 'Sitzt.';
        if (done) { done.hidden = false; requestAnimationFrame(function () { done.classList.add('in'); }); }
        if (btn) btn.textContent = opts.againText || 'Nochmal schütteln';
        opts.onFixed && opts.onFixed();
      } else if (msg) msg.textContent = MSG[n - 1] || '';
      navigator.vibrate && navigator.vibrate(30);
      kick();
    }
    btn && btn.addEventListener('click', function () { shake(1); });
    // Maus-Schütteln: schnelle Richtungswechsel
    var px = null, dir = 0, flips = [], acc = 0;
    addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      if (px === null) { px = e.clientX; return; }
      var dx = e.clientX - px; px = e.clientX; if (!dx) return;
      tags.forEach(function (t) { t.w += dx * 0.18; }); kick();
      var d = dx > 0 ? 1 : -1; acc += Math.abs(dx);
      if (d !== dir) { if (acc > 40) { var now = performance.now(); flips.push(now); flips = flips.filter(function (f) { return now - f < 700; }); if (flips.length >= 4) { flips = []; shake(1); } } dir = d; acc = 0; }
    }, { passive: true });
    // Handy-Schütteln
    var prev = null;
    function onMotion(e) {
      var g = e.accelerationIncludingGravity || e.acceleration; if (!g || g.x === null) return;
      if (prev) { var j = Math.abs(g.x - prev.x) + Math.abs(g.y - prev.y) + Math.abs(g.z - prev.z); if (j > 26) shake(Math.min(1.4, j / 30)); }
      prev = { x: g.x, y: g.y, z: g.z };
    }
    var DME = window.DeviceMotionEvent;
    var touch = matchMedia('(pointer:coarse)').matches;
    if (DME && typeof DME.requestPermission === 'function') {
      if (!touch) return finish();
      if (perm) { perm.hidden = false; perm.addEventListener('click', function () { DME.requestPermission().then(function (s) { if (s === 'granted') { addEventListener('devicemotion', onMotion); perm.hidden = true; } }).catch(function () { perm.hidden = true; }); }); }
    } else if (DME && touch) addEventListener('devicemotion', onMotion);
    return finish();
    function finish() { paint(); kick(); return { shake: shake, get count() { return n; } }; }
  }
  window.initShake404 = init;
  var root = document.querySelector('[data-sk]'); if (root) window.__sk = init(root);
})();
