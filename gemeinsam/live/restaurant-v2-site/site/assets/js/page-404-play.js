/* page-404-play v2 (Polish 11.12.: Schubs-Buttons seitenweit, iOS-Sensor-Erlaubnis per Button, reduced motion springt schrittweise) — verspielte 404-Seite (Toms Video n11, @sou.design „Lost at Sea": Fenster schütteln / Handy schütteln).
   Ein Objekt (SVG im Element [data-p4-obj]) liegt auf einer Kante und rollt: Handy kippen/schütteln, ziehen/werfen, Tastatur ← →.
   Klassisches Script (kein Modul) → läuft per file://. Optionen über data-Attribute am Container [data-p4]:
   data-p4-roll="1" (Objekt rollt/dreht sich, z. B. Ring/Rad) · data-p4-found="Text, wenn das Objekt im Ziel liegt".
   Ziel: Element [data-p4-goal]; landet das Objekt darin, bekommt der Container .is-found. */
(function () {
  var box = document.querySelector('[data-p4]'); if (!box) return;
  var obj = box.querySelector('[data-p4-obj]'), goal = box.querySelector('[data-p4-goal]'), msg = box.querySelector('[data-p4-msg]');
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var roll = box.getAttribute('data-p4-roll') === '1';
  var x = 0.18, v = 0, g = 0, ang = 0, drag = null, last = performance.now(), found = false;
  function W() { return box.clientWidth - obj.offsetWidth; }
  function place() { var px = x * W(); obj.style.transform = 'translateX(' + px.toFixed(1) + 'px)' + (roll ? ' rotate(' + ang.toFixed(1) + 'deg)' : ''); }
  function check() {
    if (!goal) return; var a = obj.getBoundingClientRect(), b = goal.getBoundingClientRect(), c = (a.left + a.right) / 2;
    var inside = c > b.left && c < b.right && Math.abs(v) < 0.02;
    if (inside && !found) { found = true; box.classList.add('is-found'); if (msg && box.dataset.p4Found) msg.textContent = box.dataset.p4Found; }
    if (!inside && found && Math.abs(v) > 0.05) { found = false; box.classList.remove('is-found'); }
  }
  function tick(now) {
    var dt = Math.min(0.05, (now - last) / 1000); last = now;
    if (!drag) { v += g * dt * 1.6; v *= Math.pow(0.35, dt); x += v * dt; if (x < 0) { x = 0; v = -v * 0.45; } if (x > 1) { x = 1; v = -v * 0.45; } }
    ang += (v * dt * W()) / (obj.offsetWidth * Math.PI) * 360;
    place(); check(); requestAnimationFrame(tick);
  }
  function kickBy(k) { box.classList.add('is-moved'); if (reduced) { x = Math.max(0, Math.min(1, x + (k > 0 ? 0.2 : -0.2))); v = 0; place(); check(); return; } v += k; }
  obj.addEventListener('pointerdown', function (e) { drag = { x0: e.clientX, p0: x, t: performance.now(), lx: e.clientX }; obj.setPointerCapture(e.pointerId); });
  obj.addEventListener('pointermove', function (e) { if (!drag) return; var nx = drag.p0 + (e.clientX - drag.x0) / W(); var now = performance.now(); v = (nx - x) / Math.max(0.016, (now - drag.t) / 1000); drag.t = now; x = Math.max(0, Math.min(1, nx)); });
  obj.addEventListener('pointerup', function () { drag = null; box.classList.add('is-moved'); });
  obj.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { kickBy(0.9); e.preventDefault(); } if (e.key === 'ArrowLeft') { kickBy(-0.9); e.preventDefault(); } });
  document.querySelectorAll('[data-p4-kick]').forEach(function (b) { b.addEventListener('click', function () { kickBy(parseFloat(b.dataset.p4Kick)); }); });
  function onOri(e) { if (e.gamma != null) g = Math.max(-1, Math.min(1, e.gamma / 30)); }
  var lastShake = 0; function onMot(e) { var a = e.accelerationIncludingGravity || {}; var m = Math.abs(a.x || 0); if (m > 14 && performance.now() - lastShake > 400) { lastShake = performance.now(); kickBy((Math.random() - 0.5) * 3); } }
  function listen() { addEventListener('deviceorientation', onOri); addEventListener('devicemotion', onMot); }
  var DOE = window.DeviceOrientationEvent, DME = window.DeviceMotionEvent;
  if (!reduced && DOE && typeof DOE.requestPermission === 'function') {
    /* iOS: Sensoren nur nach Erlaubnis aus einer Nutzergeste → eigener Button, Ziehen/Schubsen gehen immer */
    var kick = document.querySelector('[data-p4-kick]'), host = kick ? kick.parentNode : box.parentNode;
    var bt = document.createElement('button'); bt.type = 'button'; bt.className = 'p4__sensor'; bt.setAttribute('data-p4-sensor', '');
    bt.textContent = box.dataset.p4Sensor || 'Kippen erlauben';
    bt.addEventListener('click', function () {
      var asks = [DOE.requestPermission()]; if (DME && typeof DME.requestPermission === 'function') asks.push(DME.requestPermission());
      Promise.all(asks).then(function (r) { if (r[0] === 'granted') { listen(); bt.remove(); } else bt.textContent = 'Kippen nicht erlaubt – einfach ziehen'; }).catch(function () { bt.textContent = 'Einfach ziehen oder schubsen'; });
    });
    host.appendChild(bt);
  } else if (!reduced) listen();
  place(); if (!reduced) requestAnimationFrame(tick); else { x = 0.5; place(); }
})();
