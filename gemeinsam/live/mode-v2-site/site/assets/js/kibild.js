/* KI-Bild-Kennzeichnung: positioniert die kleinen "KI-Bild"-Marken an jedem generierten Foto (kein externer Zugriff, keine Cookies). */
(function () {
  'use strict';
  var chips = [].slice.call(document.querySelectorAll('.kibild'));
  if (!chips.length) return;
  function imgOf(c) {
    var p = c.previousElementSibling;
    if (!p) return null;
    return p.tagName === 'IMG' ? p : (p.querySelector ? p.querySelector('img') : null);
  }
  function hasAbsKids(host, chip) {
    for (var i = 0; i < host.children.length; i++) {
      var k = host.children[i];
      if (k === chip) continue;
      var pos = getComputedStyle(k).position;
      if (pos === 'absolute' || pos === 'fixed') return true;
    }
    return false;
  }
  function visible(img) {
    var r = img.getBoundingClientRect();
    var v = { l: r.left, t: r.top, r: r.right, b: r.bottom };
    v.l = Math.max(v.l, 6); v.r = Math.min(v.r, window.innerWidth - 6);
    var n = img.parentElement, d = 0;
    while (n && n !== document.body && n !== document.documentElement && d < 10) {
      var cs = getComputedStyle(n);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') {
        var q = n.getBoundingClientRect();
        v.l = Math.max(v.l, q.left); v.t = Math.max(v.t, q.top);
        v.r = Math.min(v.r, q.right); v.b = Math.min(v.b, q.bottom);
      }
      n = n.parentElement; d++;
    }
    return v;
  }
  function place(c) {
    var img = imgOf(c);
    if (!img) return;
    var cs = getComputedStyle(img);
    var v = visible(img);
    if (!img.offsetParent || cs.display === 'none' || cs.visibility === 'hidden' || img.offsetWidth < 110 || img.offsetHeight < 80 || v.r - v.l < 110 || v.b - v.t < 80) {
      c.classList.remove('is-on');
      return;
    }
    var host = c.parentElement;
    if (host && !host.dataset.kiHost && getComputedStyle(host).position === 'static' && !hasAbsKids(host, c)) {
      host.style.position = 'relative';
      host.dataset.kiHost = '1';
    }
    var cw = c.offsetWidth, ch = c.offsetHeight;
    var hero = (v.b - v.t) >= window.innerHeight * 0.7 && (v.r - v.l) >= window.innerWidth * 0.9;
    var m = hero ? 16 : 10;
    var cb = c.offsetParent, ox, oy;
    if (!cb || (cb === document.body && getComputedStyle(cb).position === 'static')) {
      ox = -window.pageXOffset; oy = -window.pageYOffset;
    } else {
      var o = cb.getBoundingClientRect();
      ox = o.left + cb.clientLeft; oy = o.top + cb.clientTop;
    }
    var left = v.r - cw - m - ox;
    var top = hero ? v.b - ch - m - (window.innerWidth < 700 ? 56 : 0) - oy : v.t + m - oy;
    c.style.left = Math.max(0, Math.round(left)) + 'px';
    c.style.top = Math.max(0, Math.round(top)) + 'px';
    c.classList.add('is-on');
  }
  function all() { chips.forEach(place); }
  all();
  window.addEventListener('load', all);
  window.addEventListener('resize', all);
  window.addEventListener('orientationchange', all);
  window.addEventListener('scroll', function () { if (!all.t) all.t = setTimeout(function () { all.t = 0; all(); }, 250); }, { passive: true });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(all);
  if (window.ResizeObserver) {
    var ro = new ResizeObserver(all);
    chips.forEach(function (c) { var i = imgOf(c); if (i) ro.observe(i); });
  }
  setInterval(all, 1000);
})();
