// world-switch v1 — setzt <html data-world="…"> je nach Abschnitt unter der Nav-Linie.
// Abschnitte: <section data-world="night">…; Option line (px ab oben, Standard 64). Callback onChange(world).
export function initWorldSwitch(opts = {}) {
  const o = Object.assign({ line: 64, attr: 'world', root: document.documentElement, onChange() {} }, opts);
  const els = [...document.querySelectorAll('[data-' + o.attr + ']')].filter(e => e !== o.root);
  let cur = null, raf = 0;
  function check() {
    raf = 0; let w = null;
    for (const e of els) { const r = e.getBoundingClientRect(); if (r.top <= o.line && r.bottom > o.line) { w = e.dataset[o.attr]; } }
    if (w && w !== cur) { cur = w; o.root.dataset[o.attr] = w; o.onChange(w); }
  }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(check); }, { passive: true });
  addEventListener('resize', check);
  check();
  return { get world() { return cur; }, check };
}
