/* page-404-leitwerk · spielbare 404: Leitungen drehen, bis Strom vom Start zum Ziel fließt.
   Klassisches Script (IIFE), keine Abhängigkeiten, läuft per file://.
   Markup: [data-lw] mit [data-lw-board], [data-lw-status], [data-lw-help], [data-lw-reset], [data-lw-win].
   Optionen am [data-lw]: data-cols (5), data-rows (4), data-from ("Captain"), data-to ("Neri"). */
(function () {
  var N = 1, E = 2, S = 4, W = 8, DIRS = [[N, -1, 0, S], [E, 0, 1, W], [S, 1, 0, N], [W, 0, -1, E]];
  function rot(m) { return ((m << 1) | (m >> 3)) & 15; }
  function names(m) { var o = []; if (m & N) o.push('Norden'); if (m & E) o.push('Osten'); if (m & S) o.push('Süden'); if (m & W) o.push('Westen'); return o.join(', '); }
  function init() {
    var root = document.querySelector('[data-lw]'); if (!root) return;
    var board = root.querySelector('[data-lw-board]'), status = root.querySelector('[data-lw-status]'), win = root.querySelector('[data-lw-win]');
    var help = root.querySelector('[data-lw-help]'), reset = root.querySelector('[data-lw-reset]');
    var C = +(root.getAttribute('data-cols') || 5), R = +(root.getAttribute('data-rows') || 4);
    var FROM = root.getAttribute('data-from') || 'Captain', TO = root.getAttribute('data-to') || 'Neri';
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || /motion=reduced/.test(location.search);
    var cells, sol, onPath, r0, r1, solved = false, moves = 0;

    function makePath() {
      // selbstmeidender Zufallsweg von (r0, 0) nach (r1, C-1), Länge mindestens C+2
      for (var tries = 0; tries < 400; tries++) {
        r0 = Math.floor(Math.random() * R); r1 = Math.floor(Math.random() * R);
        var path = [[r0, 0]], seen = {}; seen[r0 + ',0'] = 1; var ok = false;
        for (var step = 0; step < 60; step++) {
          var cur = path[path.length - 1];
          if (cur[1] === C - 1 && cur[0] === r1 && path.length >= C + 2) { ok = true; break; }
          var opts = DIRS.filter(function (d) { var r = cur[0] + d[1], c = cur[1] + d[2]; return r >= 0 && r < R && c >= 0 && c < C && !seen[r + ',' + c]; });
          if (!opts.length) break;
          // leichte Neigung nach rechts, damit es ein Weg bleibt
          opts.sort(function () { return Math.random() - .5; });
          var d = opts.find(function (o) { return o[0] === E && Math.random() < .45; }) || opts[0];
          var nx = [cur[0] + d[1], cur[1] + d[2]]; path.push(nx); seen[nx[0] + ',' + nx[1]] = 1;
        }
        if (ok) return path;
      }
      return null;
    }
    function build() {
      solved = false; moves = 0; if (win) win.hidden = true; root.classList.remove('is-won');
      var path = makePath();
      sol = []; onPath = []; cells = [];
      for (var i = 0; i < R * C; i++) { sol.push(0); onPath.push(false); }
      path.forEach(function (p, k) {
        var m = 0, idx = p[0] * C + p[1];
        var prev = k ? path[k - 1] : [p[0], -1], next = k < path.length - 1 ? path[k + 1] : [p[0], C];
        [prev, next].forEach(function (q) { var dr = q[0] - p[0], dc = q[1] - p[1]; m |= dr < 0 ? N : dr > 0 ? S : dc > 0 ? E : W; });
        sol[idx] = m; onPath[idx] = true;
      });
      var fill = [N | S, N | E, N | E | S, N | E];
      for (var j = 0; j < R * C; j++) {
        if (!onPath[j]) { var f = fill[Math.floor(Math.random() * fill.length)]; for (var t = Math.floor(Math.random() * 4); t > 0; t--) f = rot(f); sol[j] = f; }
        var m = sol[j], turns = 1 + Math.floor(Math.random() * 3); for (var u = 0; u < turns; u++) m = rot(m);
        cells.push({ m: m, deg: 0 });
      }
      render(); flow(true);
    }
    function svgFor(m) {
      var seg = '';
      if (m & N) seg += '<line x1="50" y1="50" x2="50" y2="0"/>'; if (m & E) seg += '<line x1="50" y1="50" x2="100" y2="50"/>';
      if (m & S) seg += '<line x1="50" y1="50" x2="50" y2="100"/>'; if (m & W) seg += '<line x1="50" y1="50" x2="0" y2="50"/>';
      return '<svg viewBox="0 0 100 100" aria-hidden="true"><g class="lw__wire">' + seg + '</g><circle cx="50" cy="50" r="9" class="lw__hub"/></svg>';
    }
    function render() {
      board.innerHTML = ''; board.style.setProperty('--lw-cols', C); board.style.setProperty('--lw-rows', R);
      for (var r = 0; r < R; r++) {
        var row = document.createElement('div'); row.className = 'lw__row'; row.setAttribute('role', 'row');
        var a = document.createElement('span'); a.className = 'lw__end lw__end--from' + (r === r0 ? ' is-on' : ''); a.textContent = r === r0 ? FROM : ''; a.setAttribute('aria-hidden', 'true'); row.appendChild(a);
        for (var c = 0; c < C; c++) {
          var idx = r * C + c, b = document.createElement('button');
          b.type = 'button'; b.className = 'lw__t'; b.setAttribute('role', 'gridcell'); b.dataset.i = idx; b.tabIndex = idx === r0 * C ? 0 : -1;
          b.innerHTML = '<span class="lw__rot">' + svgFor(sol[idx]) + '</span>';
          row.appendChild(b);
        }
        var z = document.createElement('span'); z.className = 'lw__end lw__end--to' + (r === r1 ? ' is-on' : ''); z.textContent = r === r1 ? TO : ''; z.setAttribute('aria-hidden', 'true'); row.appendChild(z);
        board.appendChild(row);
      }
      // Drehwinkel: das SVG zeigt sol[idx], gedreht um die Differenz
      cells.forEach(function (cl, i) { var m = sol[i], k = 0; while (m !== cl.m && k < 4) { m = rot(m); k++; } cl.deg = k * 90; apply(i, true); });
    }
    function tile(i) { return board.querySelector('[data-i="' + i + '"]'); }
    function apply(i, instant) {
      var t = tile(i), s = t.firstChild; if (instant || reduced) { s.style.transition = 'none'; requestAnimationFrame(function () { s.style.transition = ''; }); }
      s.style.transform = 'rotate(' + cells[i].deg + 'deg)'; label(i);
    }
    function label(i) {
      var t = tile(i), rr = Math.floor(i / C) + 1, cc = i % C + 1;
      t.setAttribute('aria-label', 'Reihe ' + rr + ', Spalte ' + cc + ': Leitung nach ' + names(cells[i].m) + (t.classList.contains('is-live') ? ', unter Strom' : ''));
    }
    function flow(quiet) {
      var live = {}, q = [];
      var s0 = r0 * C; if (cells[s0].m & W) { live[s0] = 1; q.push(s0); }
      while (q.length) {
        var i = q.shift(), r = Math.floor(i / C), c = i % C;
        DIRS.forEach(function (d) {
          if (!(cells[i].m & d[0])) return; var nr = r + d[1], nc = c + d[2];
          if (nr < 0 || nr >= R || nc < 0 || nc >= C) return; var j = nr * C + nc;
          if (!live[j] && (cells[j].m & d[3])) { live[j] = 1; q.push(j); }
        });
      }
      var n = 0; for (var k = 0; k < R * C; k++) { var t = tile(k); var on = !!live[k]; t.classList.toggle('is-live', on); if (on) n++; label(k); }
      var endI = r1 * C + C - 1, done = !!live[endI] && !!(cells[endI].m & E);
      board.querySelectorAll('.lw__end--from').forEach(function (e) { e.classList.toggle('is-live', n > 0); });
      board.querySelectorAll('.lw__end--to').forEach(function (e) { e.classList.toggle('is-live', done); });
      if (done && !solved) {
        solved = true; root.classList.add('is-won');
        if (status) status.textContent = 'Strom fließt vom ' + FROM + ' bis zu ' + TO + '. Geschafft in ' + moves + ' Zügen.';
        setTimeout(function () { if (win) { win.hidden = false; var a = win.querySelector('a,button'); a && a.focus({ preventScroll: true }); } }, reduced ? 0 : 900);
      } else if (!solved && status && !quiet) {
        status.textContent = n ? n + ' Kacheln unter Strom. ' + TO + ' wartet noch.' : 'Kein Strom. Die erste Kachel links braucht eine Leitung nach Westen.';
      }
    }
    function turn(i) {
      if (solved) return; moves++;
      cells[i].m = rot(cells[i].m); cells[i].deg += 90;
      var t = tile(i), s = t.firstChild; s.style.transform = 'rotate(' + cells[i].deg + 'deg)';
      flow(false);
    }
    board.addEventListener('click', function (e) { var t = e.target.closest('.lw__t'); if (t) turn(+t.dataset.i); });
    board.addEventListener('keydown', function (e) {
      var t = e.target.closest('.lw__t'); if (!t) return; var i = +t.dataset.i, r = Math.floor(i / C), c = i % C;
      var k = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[e.key]; if (!k) return;
      e.preventDefault(); var nr = Math.min(R - 1, Math.max(0, r + k[0])), nc = Math.min(C - 1, Math.max(0, c + k[1]));
      t.tabIndex = -1; var n = tile(nr * C + nc); n.tabIndex = 0; n.focus();
    });
    if (help) help.addEventListener('click', function () {
      if (solved) return;
      for (var i = 0; i < R * C; i++) {
        if (onPath[i] && cells[i].m !== sol[i]) {
          var k = 0; while (cells[i].m !== sol[i] && k < 4) { cells[i].m = rot(cells[i].m); cells[i].deg += 90; k++; }
          moves++; var t = tile(i); t.firstChild.style.transform = 'rotate(' + cells[i].deg + 'deg)'; t.classList.add('is-hint');
          setTimeout(function () { t.classList.remove('is-hint'); }, 1200);
          if (status) status.textContent = 'Neri hat eine Kachel gedreht.'; flow(true); return;
        }
      }
    });
    if (reset) reset.addEventListener('click', function () { build(); if (status) status.textContent = 'Neu gemischt. Der Strom startet links beim ' + FROM + '.'; });
    build();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
