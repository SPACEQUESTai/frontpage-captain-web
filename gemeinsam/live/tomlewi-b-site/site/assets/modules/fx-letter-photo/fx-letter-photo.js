// fx-letter-photo v1 — Riesige Versal-Wortmarke, jeder Buchstabe wird zum Fenster auf ein Foto (Text-Maske).
// Inspiriert von HABITAT-Footer (@kopp, Toms Video v16). Desktop: Hover/Fokus. Handy: Finger über die Buchstaben ziehen
// oder einfach scrollen (aktiver Buchstabe folgt dem Footer-Fortschritt). Reduced: alle Buchstaben dezent mit Foto.
// Markup: <p class="flp" data-flp aria-label="TOM LEWI"><span data-img="a.webp">T</span>…</p>
export function initLetterPhoto(el, opts = {}) {
  if (!el) return null;
  const o = Object.assign({ reduced: false, auto: true }, opts);
  const letters = [...el.querySelectorAll('[data-img]')];
  letters.forEach(s => { s.style.setProperty("--flp-img", `url("${new URL(s.dataset.img, document.baseURI).href}")`); s.setAttribute('aria-hidden', 'true'); });
  el.classList.add('flp--js');
  if (o.reduced) { el.classList.add('flp--all'); return { setProgress() {} }; }
  let active = -1, manualUntil = 0;
  function set(i) { if (i === active) return; active = i; letters.forEach((s, k) => s.classList.toggle('is-on', k === i)); }
  function lit(v) { el.classList.toggle('flp--lit', v); }
  function fromX(x) { let best = -1, d = 1e9; letters.forEach((s, k) => { const r = s.getBoundingClientRect(); const c = Math.abs(x - (r.left + r.width / 2)); if (c < d) { d = c; best = k; } }); return best; }
  el.addEventListener('pointermove', e => { lit(false); manualUntil = performance.now() + 2500; set(fromX(e.clientX)); }, { passive: true });
  el.addEventListener('pointerleave', () => { manualUntil = 0; });
  el.addEventListener('touchmove', e => { lit(false); manualUntil = performance.now() + 3000; set(fromX(e.touches[0].clientX)); }, { passive: true });
  return {
    // p 0..1: Buchstaben leuchten nacheinander auf; ab finaleAt (Standard 0.97) zeigen alle ihr Foto (Finale).
    setProgress(p) { if (!o.auto || performance.now() < manualUntil) return; const fa = o.finaleAt ?? 0.97; lit(p >= fa); if (p >= fa) return set(-1); p = p / fa; if (p <= 0.05) return set(-1); set(Math.min(letters.length - 1, Math.floor((p - 0.05) / 0.95 * letters.length * 1.0))); },
    set, lit,
  };
}
