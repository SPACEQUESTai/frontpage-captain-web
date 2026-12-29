// nav-morph-pill v1 — Logo links, Pill-Navigation rechts mit gleitendem „Blob“ (aktiver Abschnitt / Hover),
// Farbwelt wechselt je nach Abschnitt unter der Nav (data-nm-theme), blendet beim Runterscrollen aus,
// mobil: Layered Drawer (zwei Farbschichten fahren versetzt ein, dann das Panel). Fokusfalle + Esc.
export function initNavMorph(nav, opts = {}) {
  if (!nav) return null;
  const o = Object.assign({ drawer: null, toggle: null, hideOnScroll: true, probe: 64, onToggle: null, onTheme: null }, opts);
  const pill = nav.querySelector('[data-nm-pill]');
  const blob = nav.querySelector('[data-nm-blob]');
  const links = [...nav.querySelectorAll('[data-nm-link]')];
  const themed = [...document.querySelectorAll('[data-nm-theme]')];
  let active = null, open = false, lastY = scrollY, raf = 0, theme = null;
  const targets = links.map(a => { const h = a.getAttribute('href'); return h && h[0] === '#' ? document.querySelector(h) : null; });

  function moveTo(a) {
    if (!blob || !pill) return;
    if (!a) { blob.style.opacity = '0'; return; }
    const r = a.getBoundingClientRect(), pr = pill.getBoundingClientRect();
    blob.style.opacity = '1';
    blob.style.width = r.width + 'px';
    blob.style.transform = `translateX(${r.left - pr.left}px)`;
  }
  links.forEach(a => { a.addEventListener('pointerenter', () => moveTo(a)); a.addEventListener('focus', () => moveTo(a)); a.addEventListener('blur', () => moveTo(active)); });
  pill && pill.addEventListener('pointerleave', () => moveTo(active));

  function update() {
    raf = 0;
    const y = scrollY, mid = innerHeight * 0.45;
    let cur = null;
    targets.forEach((s, i) => { if (!s) return; const r = s.getBoundingClientRect(); if (r.top <= mid && r.bottom > mid) cur = links[i]; });
    if (cur !== active) { links.forEach(a => a === cur ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')); active = cur; moveTo(cur); }
    let th = null;
    for (const s of themed) { const r = s.getBoundingClientRect(); if (r.top <= o.probe && r.bottom > o.probe) th = s.dataset.nmTheme; }
    if (th && th !== theme) { theme = th; nav.setAttribute('data-theme', th); o.onTheme && o.onTheme(th); }
    nav.classList.toggle('nm--scrolled', y > 40);
    if (o.hideOnScroll && !open) {
      if (y > lastY + 6 && y > innerHeight * 0.7) nav.classList.add('nm--hidden');
      else if (y < lastY - 6) nav.classList.remove('nm--hidden');
    }
    lastY = y;
  }
  addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(update); }, { passive: true });
  addEventListener('resize', () => moveTo(active));
  nav.addEventListener('focusin', () => nav.classList.remove('nm--hidden'));

  const dr = o.drawer, tg = o.toggle;
  function focusables() { return [...dr.querySelectorAll('a,button,[tabindex]:not([tabindex="-1"])')].filter(e => !e.disabled); }
  function setOpen(v) {
    if (!dr || !tg || v === open) return;
    open = v;
    tg.setAttribute('aria-expanded', String(v));
    nav.classList.toggle('nm--open', v);
    document.documentElement.classList.toggle('nm-lock', v);
    if (v) {
      dr.hidden = false;
      requestAnimationFrame(() => requestAnimationFrame(() => dr.classList.add('nm-drawer--open')));
      setTimeout(() => { const f = focusables()[0]; f && f.focus({ preventScroll: true }); }, 120);
    } else {
      dr.classList.remove('nm-drawer--open');
      setTimeout(() => { if (!open) dr.hidden = true; }, 620);
      tg.focus({ preventScroll: true });
    }
    o.onToggle && o.onToggle(v);
  }
  if (dr && tg) {
    tg.addEventListener('click', () => setOpen(!open));
    dr.addEventListener('click', e => { const a = e.target.closest('a'); if (a) setOpen(false); if (e.target.matches('[data-nm-close], .nm-drawer__scrim')) setOpen(false); }, true);
    addEventListener('keydown', e => {
      if (!open) return;
      if (e.key === 'Escape') { setOpen(false); return; }
      if (e.key === 'Tab') {
        const f = [tg, ...focusables()]; const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
  }
  update();
  return { setOpen, update, get open() { return open; }, get theme() { return theme; } };
}
