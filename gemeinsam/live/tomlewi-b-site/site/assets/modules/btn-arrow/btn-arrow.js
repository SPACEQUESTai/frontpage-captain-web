// btn-arrow v1 — hängt den Pfeil an Buttons an. Bestehende "→"/"↓"-Spans werden ersetzt.
export function addArrows(selector, root = document) {
  root.querySelectorAll(selector).forEach(el => {
    if (el.querySelector('.ba__arr')) return;
    let down = false;
    el.querySelectorAll('span[aria-hidden="true"]').forEach(s => { const t = s.textContent.trim(); if (t === '→' || t === '↓') { down = t === '↓'; s.remove(); } });
    const a = document.createElement('span'); a.className = 'ba__arr'; a.setAttribute('aria-hidden', 'true');
    el.classList.add('ba'); if (down || el.dataset.ba === 'down') el.classList.add('ba--down');
    el.appendChild(a);
  });
}
