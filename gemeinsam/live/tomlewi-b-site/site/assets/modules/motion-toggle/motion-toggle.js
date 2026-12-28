// motion-toggle v1 — sichtbarer Schalter „Bewegung reduzieren“ (DESIGN-SYSTEM §1.4). Ohne Speicher (keine Cookies/Storage):
// Zustand steckt in der URL (?motion=reduced), funktioniert auch unter file://.
export const motionReduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]motion=reduced/.test(location.search);
export function mountMotionToggle(host, opts = {}) {
  if (!host) return;
  const o = Object.assign({ on: 'Bewegung reduzieren', off: 'Bewegung wieder einschalten', sys: 'Bewegung reduziert (Systemeinstellung)', className: 'mt' }, opts);
  const sys = matchMedia('(prefers-reduced-motion: reduce)').matches, url = /[?&]motion=reduced/.test(location.search);
  const b = document.createElement('button'); b.type = 'button'; b.className = o.className;
  b.setAttribute('aria-pressed', String(sys || url)); b.innerHTML = '<span class="mt__dot" aria-hidden="true"></span><span></span>';
  b.lastChild.textContent = sys ? o.sys : url ? o.off : o.on; if (sys) b.disabled = true;
  b.addEventListener('click', () => { const u = new URL(location.href); if (url) u.searchParams.delete('motion'); else u.searchParams.set('motion', 'reduced'); location.href = u.toString(); });
  host.appendChild(b); return b;
}
