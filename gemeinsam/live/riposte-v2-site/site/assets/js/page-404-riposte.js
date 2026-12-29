/* page-404-riposte v1 — spielbare 404 „Mensur“ (RIPOSTE Fechtgesellschaft, 12.12.). Klassisches Script, keine Abhängigkeiten, läuft per file://.
   Zwei Fechter auf der Planche. Die Mensur ist der Abstand, aus dem ein Angriff trifft. Den eigenen Fechter vorschieben
   (ziehen mit Finger/Maus, Knöpfe „Vor“/„Zurück“, Pfeiltasten), bis die Klingenspitze die gegnerische Trefffläche erreicht.
   Zu weit: die Spitze bleibt kurz. Zu nah: „zu eng“, die Klinge geht vorbei. In der Mensur leuchtet die Trefferlampe. */
(function () {
  'use strict';
  var root = document.querySelector('[data-ms]');
  if (!root) return;
  var piste = root.querySelector('[data-ms-piste]');
  var me = root.querySelector('[data-ms-me]');
  var zone = root.querySelector('[data-ms-zone]');
  var status = root.querySelector('[data-ms-status]');
  var dist = root.querySelector('[data-ms-dist]');
  var end = root.querySelector('[data-ms-win]');
  var fwd = root.querySelector('[data-ms-fwd]');
  var back = root.querySelector('[data-ms-back]');
  var reset = root.querySelector('[data-ms-reset]');
  // Position = linke Kante des eigenen Fechters in % der Bahnbreite
  var START = 4, pos = START, STEP = 2.5;
  // Zielzone (linke Kante): Spitze berührt die Trefffläche des Gegners
  function geom() {
    var W = piste.clientWidth, fw = me.offsetWidth;
    var foeLeft = W * 0.93 - fw;            // Gegner steht rechts (right:7%)
    var tipReach = fw + fw * 0.95;          // Körper + ausgestreckte Klinge (in px, grob)
    var hit = foeLeft - tipReach + fw * 0.15;
    var tol = Math.max(10, W * 0.028);
    return { W: W, fw: fw, max: (foeLeft - fw * 0.55) / W * 100, lo: (hit - tol) / W * 100, hi: (hit + tol) / W * 100 };
  }
  var won = false;
  function render(msg) {
    var g = geom();
    pos = Math.max(START, Math.min(g.max, pos));
    me.style.left = pos + '%';
    zone.style.left = g.lo + '%';
    zone.style.width = (g.hi - g.lo) + '%';
    var inZone = pos >= g.lo && pos <= g.hi;
    root.classList.toggle('is-hit', inZone);
    var d = Math.round((g.lo + g.hi) / 2 - pos);
    dist.textContent = inZone ? 'Mensur' : (d > 0 ? 'zu weit · ' + d : 'zu eng · ' + (-d));
    if (msg) status.textContent = msg;
    else if (inZone) status.textContent = 'Treffer! Die Spitze sitzt – gültige Mensur.';
    else if (pos < g.lo) status.textContent = 'Noch zu weit weg. Gehen Sie vor.';
    else status.textContent = 'Zu eng – im Nahkampf geht die Klinge vorbei. Gehen Sie einen Schritt zurück.';
    if (inZone && !won) { won = true; end.hidden = false; }
  }
  function move(d) { if (won && d !== 0 && false) return; pos += d; render(); }
  fwd.addEventListener('click', function () { move(STEP); });
  back.addEventListener('click', function () { move(-STEP); });
  piste.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); move(STEP); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); move(-STEP); }
  });
  // Ziehen
  var drag = null;
  piste.addEventListener('pointerdown', function (e) {
    drag = { x: e.clientX, p: pos }; me.classList.add('is-drag');
    try { piste.setPointerCapture(e.pointerId); } catch (x) {}
  });
  piste.addEventListener('pointermove', function (e) {
    if (!drag) return;
    pos = drag.p + (e.clientX - drag.x) / piste.clientWidth * 100; render();
  });
  function up() { if (drag) { drag = null; me.classList.remove('is-drag'); render(); } }
  piste.addEventListener('pointerup', up); piste.addEventListener('pointercancel', up);
  reset.addEventListener('click', function () { won = false; end.hidden = true; pos = START; render('Neue Stellung. Suchen Sie die Mensur.'); piste.focus(); });
  window.addEventListener('resize', function () { render(); });
  piste.tabIndex = 0;
  render('Ausgangsstellung. Ziehen Sie Ihren Fechter vor oder nutzen Sie die Knöpfe.');
})();
