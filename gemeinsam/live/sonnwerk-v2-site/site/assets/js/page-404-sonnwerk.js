/* 404 „Plasma halten“ v1 (SONNWERK, 12.12.). Klassisches Script, keine Abhängigkeiten, läuft per file://.
   Das Plasma driftet aus der Mitte des Magnetkäfigs. Mit den Pfeiltasten, den Pfeilknöpfen oder durch Ziehen mit Finger/Maus
   wird es zurück in den Ring gelenkt. Bleibt es insgesamt 8 Sekunden im Ring, ist das Plasma eingeschlossen. Verlässt es den Ring,
   läuft die Zeit langsam zurück (sie geht nie unter null). Reduzierte Bewegung: langsamere Drift. */
(function () {
  'use strict';
  var root = document.querySelector('[data-ph]');
  if (!root) return;
  var vessel = root.querySelector('[data-ph-vessel]');
  var plasma = root.querySelector('[data-ph-plasma]');
  var fill = root.querySelector('[data-ph-fill]');
  var timeEl = root.querySelector('[data-ph-time]');
  var status = root.querySelector('[data-ph-status]');
  var end = root.querySelector('[data-ph-win]');
  var reset = root.querySelector('[data-ph-reset]');
  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('rm');
  var GOAL = 8;
  // Position in Einheiten: Gefäßradius = 1
  var x = 0.62, y = -0.38, vx = 0, vy = 0, held = 0, won = false, t = 0, last = 0, keys = {}, drag = null;
  var drift = reduced ? 0.05 : 0.11;
  function resetState() { x = 0.62; y = -0.38; vx = 0; vy = 0; held = 0; won = false; end.hidden = true; status.textContent = 'Das Plasma driftet. Lenken Sie es in den Ring in der Mitte.'; }
  function nudge(dx, dy) { if (won) return; vx += dx; vy += dy; }
  vessel.addEventListener('keydown', function (e) {
    var m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (m) { e.preventDefault(); nudge(m[0] * 0.16, m[1] * 0.16); }
  });
  [].forEach.call(root.querySelectorAll('[data-ph-dir]'), function (b) {
    var d = b.getAttribute('data-ph-dir'), iv = null;
    var vec = { l: [-1, 0], r: [1, 0], u: [0, -1], d: [0, 1] }[d];
    function start(e) { e.preventDefault(); nudge(vec[0] * 0.14, vec[1] * 0.14); clearInterval(iv); iv = setInterval(function () { nudge(vec[0] * 0.06, vec[1] * 0.06); }, 90); }
    function stop() { clearInterval(iv); iv = null; }
    b.addEventListener('pointerdown', start);
    b.addEventListener('pointerup', stop); b.addEventListener('pointerleave', stop); b.addEventListener('pointercancel', stop);
    b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); nudge(vec[0] * 0.16, vec[1] * 0.16); } });
  });
  function pos(e) { var r = vessel.getBoundingClientRect(); return { x: (e.clientX - r.left - r.width / 2) / (r.width / 2), y: (e.clientY - r.top - r.height / 2) / (r.height / 2) }; }
  vessel.addEventListener('pointerdown', function (e) { drag = pos(e); try { vessel.setPointerCapture(e.pointerId); } catch (x) {} vessel.focus({ preventScroll: true }); });
  vessel.addEventListener('pointermove', function (e) {
    if (!drag || won) return;
    var p = pos(e); vx += (p.x - drag.x) * 0.55; vy += (p.y - drag.y) * 0.55; drag = p;
  });
  function up() { drag = null; }
  vessel.addEventListener('pointerup', up); vessel.addEventListener('pointercancel', up);
  reset.addEventListener('click', function () { resetState(); vessel.focus({ preventScroll: true }); });
  function frame(now) {
    var dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now;
    if (!won) {
      t += dt;
      // Drift: sanfte, wechselnde Strömung nach außen
      var ax = Math.sin(t * 0.7) * drift + x * 0.05, ay = Math.cos(t * 0.53) * drift + y * 0.05;
      vx += ax * dt; vy += ay * dt;
      vx *= Math.pow(0.25, dt); vy *= Math.pow(0.25, dt);
      x += vx * dt * 2.2; y += vy * dt * 2.2;
      var rr = Math.sqrt(x * x + y * y), lim = 0.86;
      if (rr > lim) { x *= lim / rr; y *= lim / rr; vx *= -0.3; vy *= -0.3; }
      var inside = rr < 0.2;
      held += inside ? dt : -dt * 0.35;
      held = Math.max(0, Math.min(GOAL, held));
      root.classList.toggle('is-in', inside);
      if (held >= GOAL) { won = true; end.hidden = false; status.textContent = 'Plasma eingeschlossen. Die Seite ist wieder da.'; }
    }
    plasma.style.left = (50 + x * 50) + '%';
    plasma.style.top = (50 + y * 50) + '%';
    fill.style.width = (held / GOAL * 100) + '%';
    timeEl.textContent = held.toFixed(1).replace('.', ',') + ' / 8 s';
    requestAnimationFrame(frame);
  }
  resetState();
  requestAnimationFrame(frame);
  window.__plasma = { state: function () { return { x: x, y: y, held: held, won: won }; }, set: function (a, b) { x = a; y = b; vx = 0; vy = 0; } };
})();
