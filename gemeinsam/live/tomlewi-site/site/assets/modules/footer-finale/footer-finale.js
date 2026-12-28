// footer-finale v1 — Footer als Schlussmoment (Abspann).
// Modi: 'iris' (Kreis wächst von unten, gut über WebGL-Hintergründen), 'slash' (schräger Wischer),
//       'curtain' (sticky bottom:0 unter opakem Inhalt; nur wenn Footer < 85 % Viewport und Breite >= 640 px, sonst iris).
// Setzt --ff-p (0..1) auf dem Footer, Klassen .is-near / .is-in, ruft onProgress/onEnter-Callbacks.
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export function initFooterFinale(el, opts = {}) {
  if (!el) return null;
  const o = Object.assign({ mode: el.dataset.ffMode || 'iris', reduced: false, curtainMinW: 640, curtainMaxH: 0.85, fitPad: 0 }, opts);
  const word = el.querySelector('[data-ff-fit]');
  const cbs = [], enterCbs = [];
  let p = -1, entered = false, raf = 0;
  const sentinel = document.createElement('div');
  sentinel.className = 'ff-sentinel'; sentinel.setAttribute('aria-hidden', 'true');
  el.parentNode.insertBefore(sentinel, el);
  el.classList.add('ff', 'ff--js');
  function fit() {
    if (!word) return;
    const inner = word.firstElementChild || word;
    word.style.fontSize = '100px';
    const avail = word.clientWidth - o.fitPad;
    const w = inner.getBoundingClientRect().width || 1;
    const k = parseFloat(word.dataset.ffFit) || 1;
    word.style.fontSize = Math.max(32, Math.floor(100 * avail * k / w * 100) / 100) + 'px';
  }
  function layout() {
    fit();
    let mode = o.mode;
    if (mode === 'curtain') {
      el.classList.remove('ff--curtain');
      if (!(innerWidth >= o.curtainMinW && el.offsetHeight < innerHeight * o.curtainMaxH)) mode = 'iris';
      else el.classList.add('ff--curtain');
    }
    el.dataset.ffActive = mode;
    update(true);
  }
  function update(force) {
    raf = 0;
    const vh = innerHeight;
    const top = sentinel.getBoundingClientRect().top;
    const span = Math.max(1, Math.min(el.offsetHeight, vh) * 0.92);
    const np = o.reduced ? 1 : clamp((vh - top) / span);
    if (!force && Math.abs(np - p) < 0.001) return;
    p = np;
    el.style.setProperty('--ff-p', p.toFixed(4));
    el.classList.toggle('is-near', p > 0);
    if (p > 0.55 && !entered) { entered = true; el.classList.add('is-in'); enterCbs.forEach(f => f()); }
    cbs.forEach(f => f(p));
  }
  const onScroll = () => { if (!raf) raf = requestAnimationFrame(() => update(false)); };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', () => requestAnimationFrame(layout));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(layout);
  layout();
  return {
    el, get progress() { return p; }, refit: layout,
    onProgress(f) { cbs.push(f); f(Math.max(0, p)); return this; },
    onEnter(f) { if (entered) f(); else enterCbs.push(f); return this; },
  };
}
