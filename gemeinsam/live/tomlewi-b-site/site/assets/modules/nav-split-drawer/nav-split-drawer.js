// nav-split-drawer v1 — mobiles Menü als zweigeteilte Schublade (oben Welt A, unten Welt B).
// Markup: <button data-nsd-toggle aria-controls="menu" aria-expanded="false"> + <div id="menu" class="nsd" hidden>
//           <div class="nsd__pane nsd__pane--a">…</div><div class="nsd__pane nsd__pane--b">…</div></div>
// Optionen: onOpen/onClose (z. B. Lenis stoppen), closeOnLink (true).
export function initSplitDrawer(btn, opts = {}) {
  if (!btn) return null;
  const o = Object.assign({ closeOnLink: true, onOpen() {}, onClose() {} }, opts);
  const menu = document.getElementById(btn.getAttribute('aria-controls'));
  if (!menu) return null;
  let open = false, lastFocus = null;
  const focusables = () => [...menu.querySelectorAll('a[href],button:not([disabled]),input,select,textarea')].filter(e => e.offsetParent !== null);
  function set(v) {
    if (v === open) return; open = v;
    btn.setAttribute('aria-expanded', String(v));
    document.documentElement.classList.toggle('nsd-open', v);
    if (v) {
      lastFocus = document.activeElement; menu.hidden = false;
      requestAnimationFrame(() => { menu.classList.add('is-open'); const f = focusables()[0]; f && f.focus({ preventScroll: true }); });
      o.onOpen();
    } else {
      menu.classList.remove('is-open');
      const done = () => { if (!open) menu.hidden = true; };
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || document.documentElement.classList.contains('reduce-motion');
      reduced ? done() : setTimeout(done, 420);
      lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
      o.onClose();
    }
  }
  btn.addEventListener('click', () => set(!open));
  menu.addEventListener('click', e => { if (o.closeOnLink && e.target.closest('a')) set(false); if (e.target.closest('[data-nsd-close]')) set(false); });
  addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') set(false);
    if (e.key === 'Tab') { const f = focusables(); if (!f.length) return; const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
  });
  addEventListener('resize', () => { if (open && innerWidth >= (o.closeAbove || 1100)) set(false); });
  return { open: () => set(true), close: () => set(false), get isOpen() { return open; } };
}
