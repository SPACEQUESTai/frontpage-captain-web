// preloader-groove v1 — Rille zeichnet sich, Zähler läuft, dann öffnet sich ein Kreis aus der Mitte (Iris-Reveal per Maske).
// Markup: <div class="pg" data-pg><svg class="pg__ring" viewBox="0 0 100 100"><circle class="pg__track" cx="50" cy="50" r="46"/><circle class="pg__arc" pathLength="1" cx="50" cy="50" r="46"/></svg>
//           <p class="pg__mark">MARKE</p><p class="pg__count" data-pg-count>000</p></div>
// Optionen: to (Zielzahl, 100), pad (Stellen, 3), min (ms Mindestdauer, 1400), max (ms Notbremse, 5000), reduced, onDone.
export function initPreloader(el, opts = {}) {
  if (!el) return Promise.resolve();
  const o = Object.assign({ to: 100, pad: 3, min: 1400, max: 4000, reduced: false, onDone() {}, ready: null }, opts);
  const cnt = el.querySelector('[data-pg-count]');
  const t0 = performance.now();
  const ready = Promise.race([
    Promise.all([new Promise(r => document.readyState === 'complete' ? r() : addEventListener('load', r, { once: true })), document.fonts ? document.fonts.ready : null, o.ready]),
    new Promise(r => setTimeout(r, o.max)),
  ]);
  let isReady = false; ready.then(() => { isReady = true; });
  return new Promise(resolve => {
    if (o.reduced) { ready.then(() => { el.classList.add('is-done'); el.remove(); o.onDone(); resolve(); }); return; }
    el.classList.add('is-running');
    let shown = 0, last = t0;
    function tick(now) {
      const dt = Math.min(.25, (now - last) / 1000); last = now;
      const t = Math.min(1, (now - t0) / o.min);
      const cap = isReady ? 1 : 0.86;
      const target = Math.min(t, cap);
      shown += (target - shown) * (1 - Math.exp(-dt * 10)); // zeitbasiert, unabhängig von der Bildrate
      if (isReady && t >= 1 && shown > 0.995) shown = 1;
      el.style.setProperty('--pg-p', shown.toFixed(4));
      if (cnt) cnt.textContent = String(Math.round(shown * o.to)).padStart(o.pad, '0');
      if (shown < 1) requestAnimationFrame(tick);
      else { el.classList.add('is-done'); o.onDone(); setTimeout(() => { el.remove(); resolve(); }, 1100); }
    }
    requestAnimationFrame(tick);
  });
}
