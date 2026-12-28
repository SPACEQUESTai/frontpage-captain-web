/* indiv.js – Individualisierung 12.12. (Hälfte 2): langsame, führende Reveals + Bühnen-Fortschritt. Ohne Abhängigkeiten, file://-tauglich. */
(function () {
  var d = document, h = d.documentElement;
  var rm = (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) || h.classList.contains('rm') || /[?&]motion=reduced/.test(location.search);
  h.classList.add('iv'); if (rm) h.classList.add('iv-rm');
  [].forEach.call(d.querySelectorAll('[data-iv-group]'), function (g) {
    [].forEach.call(g.children, function (c, i) { c.style.setProperty('--iv-i', Math.min(3,i)); if (!c.hasAttribute('data-iv')) c.setAttribute('data-iv', g.getAttribute('data-iv-group') || ''); });
  });
  var els = [].slice.call(d.querySelectorAll('[data-iv]'));
  function show(e) { e.classList.add('iv-in'); }
  if (rm || !('IntersectionObserver' in window)) els.forEach(show);
  else {
    /* Rechteck-Prüfung statt IntersectionObserver (clip-path würde die Schnittfläche auf 0 setzen) */
    var pending = els.slice(), tick = false;
    var check = function () { tick = false; var vh = innerHeight; pending = pending.filter(function (e) { var r = e.getBoundingClientRect(); if (r.top < vh * 1.055 || r.bottom < 0) { show(e); return false; } return true; }); };
    var req = function () { if (!tick) { tick = true; requestAnimationFrame(check); } };
    addEventListener('scroll', req, { passive: true }); addEventListener('resize', req); setTimeout(check, 60); d.fonts.ready.then(req);addEventListener('load',req);
  }
  var stages = d.querySelectorAll('[data-iv-stage]');
  if (stages.length) {
    var up = function () { [].forEach.call(stages, function (st) { var r = st.getBoundingClientRect(), span = Math.max(1, r.height - innerHeight); var p = Math.min(1, Math.max(0, -r.top / span)); st.style.setProperty('--ivp', p.toFixed(4)); [].forEach.call(st.querySelectorAll('[data-iv-pct]'), function (o) { var v = String(Math.round(p * 100)); if (o.textContent !== v) o.textContent = v; }); }); };
    addEventListener('scroll', up, { passive: true }); addEventListener('resize', up); up();
  }
})();
