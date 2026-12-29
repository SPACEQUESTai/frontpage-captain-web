// 404 Dachdeckerei Lindemeyer – Ziegel eindecken: Lücke wählen/Ziegel ziehen, nur von unten nach oben
(function () {
  var ROWS = 6, COLS = 6;
  // fehlende Ziegel [Reihe von oben, Spalte]
  var GAPS = [[1, 3], [2, 2], [2, 3], [3, 2], [3, 3], [4, 1], [4, 2]];
  var grid = document.querySelector('[data-grid]'), pile = document.querySelector('[data-pile]');
  var st = document.querySelector('[data-st]'), win = document.querySelector('[data-win]'), root = document.querySelector('.d4');
  if (!grid) return;
  var slots = [], filled = [], sel = null, left = 0;
  function key(r, c) { return r * COLS + c; }
  function isGap(r, c) { return GAPS.some(function (g) { return g[0] === r && g[1] === c; }); }
  function supported(r, c) { return r === ROWS - 1 || filled[key(r + 1, c)]; }
  function say(t) { st.textContent = t; }
  function refresh() {
    slots.forEach(function (s) {
      if (!s.classList.contains('is-gap')) return;
      var r = +s.dataset.r, c = +s.dataset.c, ok = supported(r, c);
      s.classList.toggle('is-ready', ok);
      s.setAttribute('aria-label', 'Fehlender Ziegel, Reihe ' + (ROWS - r) + ' von unten, Spalte ' + (c + 1) + (ok ? '' : ' – erst die Ziegel darunter decken'));
    });
  }
  function build() {
    grid.innerHTML = ''; pile.innerHTML = ''; slots = []; filled = []; sel = null; left = GAPS.length;
    win.hidden = true; root.classList.remove('is-done');
    for (var r = 0; r < ROWS; r++) for (var c = 0; c < COLS; c++) {
      var s = document.createElement('button'); s.type = 'button'; s.className = 'd4__slot'; s.dataset.r = r; s.dataset.c = c;
      var gap = isGap(r, c); filled[key(r, c)] = !gap;
      if (gap) { s.classList.add('is-gap'); } else { s.tabIndex = -1; s.setAttribute('aria-hidden', 'true'); s.innerHTML = '<span class="t"></span>'; }
      if (r % 2) s.style.transform = ''; 
      grid.appendChild(s); slots.push(s);
    }
    for (var i = 0; i < GAPS.length; i++) {
      var t = document.createElement('button'); t.type = 'button'; t.className = 'd4__tile'; t.setAttribute('aria-label', 'Ziegel ' + (i + 1) + ' aufnehmen'); t.setAttribute('aria-pressed', 'false');
      pile.appendChild(t);
    }
    say('Noch ' + left + ' Ziegel fehlen');
    refresh();
  }
  function place(s) {
    if (!s || !s.classList.contains('is-gap')) return;
    var r = +s.dataset.r, c = +s.dataset.c;
    if (!supported(r, c)) { s.classList.remove('is-shake'); void s.offsetWidth; s.classList.add('is-shake'); say('Noch nicht – erst die Reihe darunter decken. Von der Traufe nach oben.'); return; }
    filled[key(r, c)] = true; left--;
    s.classList.remove('is-gap', 'is-ready'); s.classList.add('is-new'); s.innerHTML = '<span class="t"></span>'; s.tabIndex = -1; s.removeAttribute('aria-label');
    var tile = sel && sel.isConnected ? sel : pile.querySelector('.d4__tile'); if (tile) tile.remove(); sel = null;
    if (left > 0) say('Sitzt! Noch ' + left + (left === 1 ? ' Ziegel fehlt' : ' Ziegel fehlen'));
    else { say('Alle Ziegel sitzen.'); win.hidden = false; root.classList.add('is-done'); }
    refresh();
  }
  pile.addEventListener('click', function (e) {
    var t = e.target.closest('.d4__tile'); if (!t) return;
    if (sel === t) { sel = null; t.classList.remove('is-sel'); t.setAttribute('aria-pressed', 'false'); return; }
    if (sel) { sel.classList.remove('is-sel'); sel.setAttribute('aria-pressed', 'false'); }
    sel = t; t.classList.add('is-sel'); t.setAttribute('aria-pressed', 'true'); say('Ziegel aufgenommen – jetzt eine freie Lücke antippen.');
  });
  grid.addEventListener('click', function (e) {
    var s = e.target.closest('.d4__slot'); if (!s || !s.classList.contains('is-gap')) return;
    if (!sel && !pile.querySelector('.d4__tile')) return;
    place(s);
  });
  // Ziehen mit Finger oder Maus
  var drag = null, ghost = null;
  pile.addEventListener('pointerdown', function (e) {
    var t = e.target.closest('.d4__tile'); if (!t) return;
    drag = { t: t, x: e.clientX, y: e.clientY, moved: false };
  });
  addEventListener('pointermove', function (e) {
    if (!drag) return;
    if (!drag.moved && Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 8) return;
    if (!drag.moved) { drag.moved = true; drag.t.classList.add('is-drag'); ghost = document.createElement('div'); ghost.className = 'd4__ghost'; var b = drag.t.getBoundingClientRect(); ghost.style.width = b.width + 'px'; ghost.style.height = b.height + 'px'; document.body.appendChild(ghost); }
    ghost.style.left = e.clientX + 'px'; ghost.style.top = e.clientY + 'px';
  });
  addEventListener('pointerup', function (e) {
    if (!drag) return;
    if (drag.moved) {
      if (ghost) ghost.remove(); ghost = null; drag.t.classList.remove('is-drag');
      var el = document.elementFromPoint(e.clientX, e.clientY); var s = el && el.closest('.d4__slot');
      if (s && s.classList.contains('is-gap')) { sel = drag.t; place(s); }
      else if (s) { say('Dort sitzt schon ein Ziegel.'); }
      drag.block = true; setTimeout(function () { drag = null; }, 0);
    }
    drag = null;
  });
  document.querySelector('[data-reset]').addEventListener('click', build);
  build();
})();
