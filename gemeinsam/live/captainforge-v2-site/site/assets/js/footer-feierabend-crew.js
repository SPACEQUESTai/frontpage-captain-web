/* footer-feierabend-crew · klassisches Script (IIFE), keine Abhängigkeiten, läuft per file://.
   Markup: [data-fc] mit [data-fc-bot][data-task], [data-fc-say], [data-fc-go]. */
(function () {
  function init() {
    var root = document.querySelector('[data-fc]'); if (!root) return;
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || /motion=reduced/.test(location.search);
    var bots = [].slice.call(root.querySelectorAll('[data-fc-bot]'));
    var say = root.querySelector('[data-fc-say]'), go = root.querySelector('[data-fc-go]');
    var base = say ? say.textContent : '', off = false, timers = [];
    function speak(t) { if (say) say.textContent = t; }
    // Augen folgen dem Finger oder der Maus
    if (!reduced) {
      var raf = 0, px = 0, py = 0;
      var look = function () {
        raf = 0;
        bots.forEach(function (b) {
          var f = b.querySelector('.fc__face'); var r = f.getBoundingClientRect();
          var dx = px - (r.left + r.width / 2), dy = py - (r.top + r.height * .45);
          var d = Math.max(1, Math.hypot(dx, dy)), m = Math.min(1, d / 260) * 3.6;
          f.style.setProperty('--ex', (dx / d * m).toFixed(2) + 'px'); f.style.setProperty('--ey', (dy / d * m * .7).toFixed(2) + 'px');
        });
      };
      root.addEventListener('pointermove', function (e) { px = e.clientX; py = e.clientY; if (!raf) raf = requestAnimationFrame(look); }, { passive: true });
      root.addEventListener('pointerleave', function () { bots.forEach(function (b) { var f = b.querySelector('.fc__face'); f.style.setProperty('--ex', '0px'); f.style.setProperty('--ey', '0px'); }); });
      // gelegentliches Blinzeln
      setInterval(function () {
        if (document.hidden) return; var b = bots[Math.floor(Math.random() * bots.length)]; if (b.classList.contains('is-off')) return;
        var eyes = b.querySelectorAll('.fc__eye'); eyes.forEach(function (i) { i.style.setProperty('--lid', '.1'); });
        setTimeout(function () { eyes.forEach(function (i) { i.style.removeProperty('--lid'); }); }, 140);
      }, 2300);
    }
    bots.forEach(function (b) {
      b.addEventListener('click', function () {
        if (off && !b.classList.contains('fc__bot--neri')) { speak(b.querySelector('.fc__n').textContent + ' schläft schon. Morgen um acht ist er wieder da.'); return; }
        bots.forEach(function (o) { o.classList.remove('is-talk'); }); void b.offsetWidth; b.classList.add('is-talk');
        speak(b.getAttribute('data-task'));
      });
    });
    if (go) go.addEventListener('click', function () {
      timers.forEach(clearTimeout); timers = [];
      if (!off) {
        off = true; go.textContent = 'Crew wecken'; speak('Feierabend ist freigegeben. Die Crew fährt herunter …');
        var order = bots.filter(function (b) { return !b.classList.contains('fc__bot--neri'); });
        order.forEach(function (b, k) { timers.push(setTimeout(function () { b.classList.add('is-off'); }, reduced ? 0 : 380 + k * 420)); });
        timers.push(setTimeout(function () {
          speak('Alle aus. Nur Neri hält lokal die Stellung, Ihre Daten bleiben im Haus. Morgen um acht geht es weiter, gern mit Ihnen.');
          root.classList.add('is-done');
        }, reduced ? 0 : 380 + order.length * 420 + 300));
      } else {
        off = false; go.textContent = 'Feierabend freigeben'; root.classList.remove('is-done');
        bots.forEach(function (b, k) { timers.push(setTimeout(function () { b.classList.remove('is-off'); }, reduced ? 0 : k * 160)); });
        speak('Guten Morgen, Crew. ' + base);
      }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
