/* page-404-knopf (v1) — spielbare 404 für Mode/Schneiderei: Ein Knopf ist abgerissen und liegt am Boden.
   Ziehen (Maus/Touch) oder „Knopf annähen“ (Tastatur) → Knopf rastet ein, Faden wird kreuzweise genäht.
   Standalone (kein Build nötig). Auto-Init auf [data-knopf]. API: window.__knopf.sew(), .reset() */
(function () {
  const root = document.querySelector('[data-knopf]'); if (!root) return;
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches || /[?&]motion=reduced/.test(location.search);
  const stage = root.querySelector('[data-knopf-stage]'), btn = root.querySelector('[data-knopf-btn]'), target = root.querySelector('[data-knopf-target]');
  const sewBtn = root.querySelector('[data-knopf-sew]'), resetBtn = root.querySelector('[data-knopf-reset]'), status = root.querySelector('[data-knopf-status]');
  const home = { x: +btn.dataset.x, y: +btn.dataset.y }, goal = { x: +target.dataset.x, y: +target.dataset.y };
  let pos = { ...home }, sewn = false, drag = null, count = 0;
  function place(p, anim) { pos = p; btn.style.transition = anim && !rm ? 'left .55s cubic-bezier(.2,.8,.2,1), top .55s cubic-bezier(.2,.8,.2,1)' : 'none'; btn.style.left = p.x + '%'; btn.style.top = p.y + '%'; }
  function sew() {
    if (sewn) return; sewn = true; count++; place(goal, true);
    root.classList.add('is-sewn'); btn.setAttribute('aria-disabled', 'true');
    status.textContent = count > 1 ? `Sitzt wieder – zum ${count}. Mal. Helga nickt anerkennend.` : 'Sitzt. Danke! Jetzt fehlt nur noch die Seite – die finden Sie über die Startseite.';
    sewBtn.hidden = true; resetBtn.hidden = false;
  }
  function reset() {
    sewn = false; root.classList.remove('is-sewn'); btn.removeAttribute('aria-disabled');
    place(home, true); status.textContent = 'Der Knopf liegt wieder am Boden.'; sewBtn.hidden = false; resetBtn.hidden = true;
  }
  const toPct = (cx, cy) => { const r = stage.getBoundingClientRect(); return { x: Math.max(4, Math.min(96, (cx - r.left) / r.width * 100)), y: Math.max(4, Math.min(96, (cy - r.top) / r.height * 100)) }; };
  btn.addEventListener('pointerdown', e => { if (sewn) return; drag = e.pointerId; btn.setPointerCapture(e.pointerId); root.classList.add('is-drag'); e.preventDefault(); });
  btn.addEventListener('pointermove', e => { if (drag !== e.pointerId) return; const p = toPct(e.clientX, e.clientY); place(p); const near = Math.hypot((p.x - goal.x) * 1.3, p.y - goal.y) < 9; root.classList.toggle('is-near', near); });
  const up = e => { if (drag !== e.pointerId) return; drag = null; root.classList.remove('is-drag', 'is-near');
    if (Math.hypot((pos.x - goal.x) * 1.3, pos.y - goal.y) < 9) sew(); else { status.textContent = 'Fast – ziehen Sie den Knopf auf die Kreidemarke.'; } };
  btn.addEventListener('pointerup', up); btn.addEventListener('pointercancel', up);
  btn.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); sew(); } });
  sewBtn.addEventListener('click', sew); resetBtn.addEventListener('click', reset);
  place(home); window.__knopf = { sew, reset };
})();
