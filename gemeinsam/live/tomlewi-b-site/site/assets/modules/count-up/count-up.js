// count-up v1 — Zahlen zählen beim Sichtbarwerden hoch (de-DE-Format). Markup: <b data-count="42" data-dec="0">42</b>
export function countUp(root = document, opts = {}) {
  const o = Object.assign({ duration: 1600, reduced: false }, opts);
  const els = [...root.querySelectorAll('[data-count]')]; if (o.reduced || !els.length) return;
  const fmt = (v, d) => v.toLocaleString('de-DE', { minimumFractionDigits: d, maximumFractionDigits: d });
  const io = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; io.unobserve(en.target); const el = en.target, to = parseFloat(el.dataset.count), d = +(el.dataset.dec || 0), t0 = performance.now();
    const f = now => { const k = Math.min(1, (now - t0) / o.duration), e = 1 - Math.pow(2, -10 * k); el.textContent = fmt(to * (k >= 1 ? 1 : e), d); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }), { threshold: .6 });
  els.forEach(el => { el.style.fontVariantNumeric = 'tabular-nums'; el.textContent = fmt(0, +(el.dataset.dec || 0)); io.observe(el); });
}
