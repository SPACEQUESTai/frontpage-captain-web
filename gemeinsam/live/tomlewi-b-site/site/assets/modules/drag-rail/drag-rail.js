// Native pan + snap on touchscreens. Mouse and keyboard use each actual card's anchor.
export function dragRail(el, {prev, next} = {}) {
  if (!el) return;
  el.classList.add('dr');
  if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches ||
    new URLSearchParams(location.search).get('motion') === 'reduced';
  const limit = () => Math.max(0, el.scrollWidth - el.clientWidth);
  function stops() {
    const cards = [...el.children].filter(c => c.getClientRects().length);
    if (!cards.length) return [0];
    const left = cards[0].offsetLeft, max = limit();
    return [...new Set([0,...cards.map(c => Math.min(max, Math.max(0, c.offsetLeft - left))), max])];
  }
  function page(direction) {
    const positions = stops(), x = el.scrollLeft;
    const dest = direction > 0 ? positions.find(v => v > x + 3) ?? limit()
      : positions.reverse().find(v => v < x - 3) ?? 0;
    el.scrollTo({left:dest, behavior:reduced() ? 'instant' : 'smooth'});
  }
  prev?.addEventListener('click', () => page(-1));
  next?.addEventListener('click', () => page(1));
  function sync() {
    if (prev) prev.disabled = el.scrollLeft < 3;
    if (next) next.disabled = el.scrollLeft >= limit() - 3;
  }
  el.addEventListener('scroll',sync,{passive:true});
  if (typeof ResizeObserver === 'function') {
    const observer = new ResizeObserver(sync);
    observer.observe(el);
    for (const card of el.children) observer.observe(card);
  } else window.addEventListener('resize', sync);
  sync();
  el.addEventListener('keydown', e => {
    if (e.target !== el || e.altKey || e.ctrlKey || e.metaKey || !limit()) return;
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      page(e.key === 'ArrowRight' ? 1 : -1);
    }
  });
  let gesture = null, suppress = false;
  function reset() {
    if (!gesture) return;
    const id = gesture.id;
    gesture = null;
    el.classList.remove('is-drag');
    if (el.hasPointerCapture(id)) el.releasePointerCapture(id);
  }
  el.addEventListener('pointerdown', e => {
    suppress = false;
    if (e.pointerType !== 'mouse' || e.button !== 0 || !limit() || e.target.closest('input,textarea,select')) return;
    gesture = {id:e.pointerId,x:e.clientX,origin:el.scrollLeft,velocity:0,lastX:e.clientX,time:e.timeStamp};
  });
  el.addEventListener('pointermove', e => {
    const g = gesture;
    if (!g || g.id !== e.pointerId) return;
    if (!(e.buttons & 1)) return reset();
    const dx = e.clientX - g.x;
    if (!suppress && Math.abs(dx) < 5) return;
    if (!suppress) {
      suppress = true;
      el.setPointerCapture(g.id);
      el.classList.add('is-drag');
    }
    const dt = Math.max(1,e.timeStamp-g.time);
    g.velocity = 0.6*g.velocity + 0.4*(g.lastX - e.clientX)/dt;
    g.lastX = e.clientX;
    g.time = e.timeStamp;
    el.scrollLeft = g.origin-dx;
  });
  el.addEventListener('pointerup', e => {
    const g = gesture;
    if (!g || g.id !== e.pointerId) return;
    if (!suppress) return reset();
    const drift = reduced() || e.timeStamp-g.time > 90 ? 0 : Math.min(1.7, Math.max(-1.7, g.velocity)) * 155;
    const target = el.scrollLeft + drift;
    const left = stops().reduce((a,b) => Math.abs(a-target) < Math.abs(b-target) ? a : b);
    reset();
    el.scrollTo({left,behavior:reduced() ? 'instant':'smooth'});
  });
  el.addEventListener('pointerleave', () => { if (!suppress) reset(); });
  for (const type of ['pointercancel','lostpointercapture']) el.addEventListener(type,reset);
  window.addEventListener('blur',reset);
  el.addEventListener('click', e => {
    if (suppress && e.detail) { e.preventDefault(); e.stopPropagation(); suppress=false; }
  },true);
  el.addEventListener('dragstart',e=>e.preventDefault());
}
