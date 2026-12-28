// preloader-iris v1 — Preloader mit Zähler, der sich als kreisrunde Iris (Maske) zum Hero öffnet.
// Markup: <div class="pi" data-pi> … <span data-pi-count></span> … </div>
// Nutzung: initPreloaderIris(el, { origin: () => ({x,y}), format: p => '…', onReveal, onDone, reduced })
export function initPreloaderIris(el, opts = {}) {
  const o = Object.assign({
    min: 1400, max: 4200, duration: 1100, reduced: false,
    origin: () => ({ x: innerWidth / 2, y: innerHeight / 2 }),
    format: p => String(Math.round(p * 100)).padStart(3, '0'),
    onReveal: null, onDone: null,
  }, opts);
  if (!el) { o.onReveal && o.onReveal(); o.onDone && o.onDone(); return Promise.resolve(); }
  const count = el.querySelector('[data-pi-count]');
  const root = document.documentElement;
  root.classList.add('pi-lock');
  el.style.setProperty('--pi-dur', o.duration + 'ms');
  let loaded = document.readyState === 'complete';
  if (!loaded) addEventListener('load', () => { loaded = true; }, { once: true });
  let t0 = 0, p = 0, done = false, lastT = 0;
  return new Promise(resolve => {
    const finish = () => {
      if (done) return; done = true;
      el.classList.add('pi--done'); el.setAttribute('aria-hidden', 'true');
      root.classList.remove('pi-lock');
      o.onDone && o.onDone(); resolve();
      setTimeout(() => el.remove(), 60);
    };
    const reveal = () => {
      const { x, y } = o.origin();
      el.style.setProperty('--pi-x', x + 'px');
      el.style.setProperty('--pi-y', y + 'px');
      const R = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + 60;
      el.style.setProperty('--pi-rmax', R + 'px');
      o.onReveal && o.onReveal();
      if (o.reduced || !(window.CSS && CSS.registerProperty !== undefined)) { el.classList.add('pi--fade'); setTimeout(finish, 380); return; }
      // erzwingt Layout, damit die Transition von 0 startet
      void el.offsetWidth;
      el.classList.add('pi--open');
      setTimeout(finish, o.duration + 80);
    };
    const tick = now => {
      if (!t0) { t0 = lastT = now; } // Uhr startet mit dem ersten gemalten Frame
      const t = now - t0, dt = Math.min(200, now - lastT); lastT = now;
      const target = loaded ? 1 : Math.min(0.92, t / o.max);
      // zeitbasiert (nicht pro Frame), damit langsame Geräte nicht hängen
      p += (target - p) * (o.reduced ? 1 : 1 - Math.exp(-dt / 220));
      if (target === 1 && p > 0.996) p = 1;
      if (count) count.textContent = o.format(p);
      el.style.setProperty('--pi-p', p.toFixed(3));
      if ((p >= 1 && t >= (o.reduced ? 0 : o.min)) || t > o.max + 1500) return reveal();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
