/* page-404-salzgang v1 — spielbare 404 „Menüfolge“ (SALZGANG, 12.12.). Klassisches Script, keine Abhängigkeiten, läuft per file://.
   Sechs Gänge des Menüs sind durcheinandergeraten. Bringen Sie sie in die Reihenfolge des Abends:
   Karte antippen und mit ↑/↓ verschieben, zwei Karten nacheinander antippen tauscht sie, Ziehen mit Finger/Maus geht auch. */
(function () {
  'use strict';
  var root = document.querySelector('[data-mf]');
  if (!root) return;
  var list = root.querySelector('[data-mf-list]');
  var status = root.querySelector('[data-mf-status]');
  var end = root.querySelector('[data-mf-win]');
  var reset = root.querySelector('[data-mf-reset]');
  var COURSES = [
    ['Gruß aus der Küche', 'Amuse-Bouche'],
    ['Auster & Buttermilch', 'Vorspeise'],
    ['Steinbutt vom Grill', 'Fisch'],
    ['Rehrücken & Grünkohl', 'Hauptgang'],
    ['Rohmilchkäse & Birne', 'Käse'],
    ['Sanddorn & Buttermilcheis', 'Dessert']
  ];
  var SHUFFLE = [3, 0, 5, 1, 4, 2];
  var order = SHUFFLE.slice();
  var sel = -1, won = false;
  function correctCount() { var n = 0; for (var i = 0; i < order.length; i++) if (order[i] === i) n++; return n; }
  function draw() {
    list.innerHTML = '';
    order.forEach(function (c, i) {
      var li = document.createElement('li');
      li.className = 'mf__row' + (c === i ? ' is-ok' : '');
      li.dataset.i = i;
      var no = document.createElement('span'); no.className = 'mf__no'; no.textContent = '0' + (i + 1); no.setAttribute('aria-hidden', 'true');
      var btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'mf__card'; btn.dataset.card = i;
      btn.setAttribute('aria-pressed', sel === i ? 'true' : 'false');
      btn.setAttribute('aria-label', 'Platz ' + (i + 1) + ': ' + COURSES[c][0] + ', ' + COURSES[c][1] + (c === i ? ', steht richtig' : ''));
      btn.innerHTML = '<span></span><small></small>';
      btn.firstChild.textContent = COURSES[c][0]; btn.lastChild.textContent = COURSES[c][1];
      var mv = document.createElement('span'); mv.className = 'mf__mv';
      var up = document.createElement('button'); up.type = 'button'; up.textContent = '↑'; up.dataset.up = i; up.setAttribute('aria-label', COURSES[c][0] + ' nach oben'); up.disabled = i === 0;
      var dn = document.createElement('button'); dn.type = 'button'; dn.textContent = '↓'; dn.dataset.dn = i; dn.setAttribute('aria-label', COURSES[c][0] + ' nach unten'); dn.disabled = i === order.length - 1;
      mv.appendChild(up); mv.appendChild(dn);
      li.appendChild(no); li.appendChild(btn); li.appendChild(mv);
      list.appendChild(li);
    });
  }
  function check(msg) {
    var n = correctCount();
    if (n === order.length && !won) {
      won = true; end.hidden = false;
      status.textContent = 'Alle sechs Gänge stehen in der richtigen Folge. Guten Appetit!';
    } else if (msg) status.textContent = msg;
    else status.textContent = n + ' von 6 Gängen stehen richtig.';
  }
  function swap(a, b) { var t = order[a]; order[a] = order[b]; order[b] = t; }
  function moveRow(i, d, focusSel) {
    var j = i + d; if (j < 0 || j >= order.length) return;
    swap(i, j); sel = -1; draw(); check();
    if (focusSel) { var el = list.querySelector(focusSel.replace('%', j)); if (el && !el.disabled) el.focus(); else { var c = list.querySelector('[data-card="' + j + '"]'); if (c) c.focus(); } }
  }
  list.addEventListener('click', function (e) {
    var t = e.target.closest('button'); if (!t) return;
    if (t.dataset.up !== undefined) return moveRow(+t.dataset.up, -1, '[data-up="%"]');
    if (t.dataset.dn !== undefined) return moveRow(+t.dataset.dn, 1, '[data-dn="%"]');
    if (t.dataset.card !== undefined) {
      var i = +t.dataset.card;
      if (sel === -1) { sel = i; draw(); status.textContent = '„' + COURSES[order[i]][0] + '“ ausgewählt. Tippen Sie auf den Platz, mit dem getauscht werden soll, oder verschieben Sie mit ↑ ↓.'; list.querySelector('[data-card="' + i + '"]').focus(); }
      else if (sel === i) { sel = -1; draw(); check(); }
      else { swap(sel, i); sel = -1; draw(); check(); var c = list.querySelector('[data-card="' + i + '"]'); if (c) c.focus(); }
    }
  });
  list.addEventListener('keydown', function (e) {
    var t = e.target.closest('[data-card]'); if (!t) return;
    var i = +t.dataset.card;
    if (e.key === 'ArrowUp') { e.preventDefault(); moveRow(i, -1, '[data-card="%"]'); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); moveRow(i, 1, '[data-card="%"]'); }
  });
  // Ziehen mit Finger/Maus: Karte greifen und auf eine andere Zeile ziehen
  var drag = null;
  list.addEventListener('pointerdown', function (e) {
    var card = e.target.closest('[data-card]'); if (!card) return;
    drag = { from: +card.dataset.card, y: e.clientY, moved: false };
  });
  list.addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (Math.abs(e.clientY - drag.y) > 12) drag.moved = true;
    if (!drag.moved) return;
    var rows = [].slice.call(list.children), to = -1;
    rows.forEach(function (r, k) { var b = r.getBoundingClientRect(); if (e.clientY >= b.top && e.clientY <= b.bottom) to = k; });
    if (to !== -1 && to !== drag.from) {
      var item = order.splice(drag.from, 1)[0]; order.splice(to, 0, item);
      drag.from = to; sel = -1; draw(); check();
    }
  });
  function endDrag() { if (drag && drag.moved) { sel = -1; } drag = null; }
  list.addEventListener('pointerup', endDrag); list.addEventListener('pointercancel', endDrag);
  reset.addEventListener('click', function () { won = false; end.hidden = true; order = SHUFFLE.slice(); sel = -1; draw(); check('Neu gemischt. Bringen Sie die Gänge wieder in die richtige Folge.'); });
  draw(); check();
})();
