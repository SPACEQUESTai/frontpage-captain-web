// FERRUM · wall dials. Each dial belongs to its own room, below its content.
(() => {
  'use strict';
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches || root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]') || navigator.connection?.saveData ||
      new URLSearchParams(location.search).get('motion') === 'reduced') return;

  const style = document.createElement('style');
  style.textContent = `
    .fe-room { position:relative; isolation:isolate }
    .fe-clock {
      position:absolute; inset:0 0 auto; height:clamp(204px,31vw,464px);
      z-index:-1; pointer-events:none; user-select:none;
      overflow:hidden; contain:strict; color:var(--chalk);
      --fade:linear-gradient(180deg,#000 0%,#000 46%,transparent 100%);
      -webkit-mask-image:var(--fade); mask-image:var(--fade);
    }
    .fe-clock__dial {
      position:absolute; left:min(86%,calc(50% + 580px)); top:33%;
      width:clamp(292px,46vw,720px); aspect-ratio:1;
      opacity:.166; transform:translate(-50%,-50%);
    }
    .fe-clock__dial svg { display:block; width:100%; height:100%; overflow:visible }
    .fe-clock__dial text { font:900 60px var(--f-d); font-stretch:68%; fill:currentColor }
    .fe-clock__arm {
      position:absolute; inset:0;
    }
    .fe-clock--trial {
      color:var(--ink); --fe-hub:var(--chalk);
      --fade:linear-gradient(180deg,#000 0%,#000 46%,transparent 84%);
    }
    .fe-clock--trial .fe-clock__dial { opacity:.122; left:min(79%,calc(50% + 460px)); top:39% }
    .fe-clock--lift {
      height:100%; --fade:linear-gradient(180deg,transparent 0%,#000 31%,#000 58%,transparent 100%);
    }
    .fe-clock--lift .fe-clock__dial {
      left:50%; top:81%; width:clamp(342px,54vw,784px); opacity:.117;
    }
    .fe-clock--lift .fe-clock__arm { transform:rotate(calc(-56deg + 112deg * var(--k,0))) }
    .rm .fe-clock { display:none }
    @media (max-width:900px) {
      .fe-clock:not(.fe-clock--lift) .fe-clock__dial { left:88%; top:29% }
      .fe-clock--trial .fe-clock__dial { opacity:.108 }
      .fe-clock:not(.fe-clock--lift) {
        --fade:linear-gradient(180deg,#000 0%,#000 34%,transparent 83%);
      }
    }
    @media (prefers-reduced-motion:reduce) { .fe-clock { display:none } }
  `;
  document.head.append(style);

  // The split markers quote the start of each station of the trial workout.
  const stations = new Set(Array.from(document.querySelectorAll('.steps__t'), item =>
    Number(item.textContent.split(':')[1])));
  // Three static paths for an entire set of minute marks. The only moving
  // layer is the needle, so no repaint of the typography on each scroll.
  const strokes = ['', '', ''];
  let numerals = '', splits = '';
  for (let m = 0; m < 60; m++) {
    const rank = m % 15 === 0 ? 2 : m % 5 === 0 ? 1 : 0;
    const angle = m * Math.PI / 30;
    const point = (r, dy = 0) => [
      (r * Math.sin(angle)).toFixed(2), (dy - r * Math.cos(angle)).toFixed(2)
    ];
    strokes[rank] += `M${point(448)}L${point([423,400,386][rank])}`;
    if (rank) {
      const [x,y] = point(344,21);
      numerals += `<text text-anchor="middle" x="${x}" y="${y}"
        opacity="${rank === 2 ? 1 : .65}">${String(m || 60).padStart(2,'0')}</text>`;
    }
    if (stations.has(m)) {
      splits += `<path transform="rotate(${6*m})" d="M-11 -474H11L0 -456Z"/>`;
    }
  }
  function face(id) {
    return `<div class="fe-clock__dial">
      <svg viewBox="-500 -500 1000 1000" focusable="false" fill="currentColor">
        <defs>
          <linearGradient id="fe-steel-${id}" x1=".15" y1=".08" x2=".83" y2=".84">
            <stop stop-color="currentColor" stop-opacity=".87"/>
            <stop offset=".23" stop-color="currentColor" stop-opacity=".19"/>
            <stop offset=".5" stop-color="currentColor" stop-opacity=".06"/>
            <stop offset=".94" stop-color="currentColor" stop-opacity=".56"/>
          </linearGradient>
        </defs>
        <circle r="483" fill="none" stroke="url(#fe-steel-${id})" stroke-width="24"/>
        <circle r="465" fill="none" stroke="currentColor" stroke-width="2" opacity=".53"/>
        <circle r="462" opacity=".06"/>
        <g fill="none" stroke="currentColor">
          <path d="${strokes[0]}" stroke-width="4" opacity=".55"/>
          <path d="${strokes[1]}" stroke-width="9"/>
          <path d="${strokes[2]}" stroke-width="14"/>
        </g>
        ${numerals}${id === 'trial' ? splits : ''}
        <circle r="37" fill="none" stroke="currentColor" stroke-width="3" opacity=".52"/>
      </svg>
      <div class="fe-clock__arm">
        <svg viewBox="-500 -500 1000 1000" focusable="false">
          <path fill="currentColor" opacity=".33" d="M-4 -253H4L13 69H-13Z"/>
          <path fill="#ed6333" d="M-3 -417H3L7 80H13V113H-13V80H-7Z"/>
          <circle r="24" fill="currentColor"/>
          <circle r="11" fill="var(--fe-hub,#161618)"/>
          <path stroke="currentColor" stroke-width="3" d="M-5 5L5 -5"/>
        </svg>
      </div>
    </div>`;
  }

  const arms = new Map();
  for (const [selector, id] of [
    ['#probetraining', 'trial'], ['#kursplan', 'classes'], ['.rep__stage', 'lift']
  ]) {
    const room = document.querySelector(selector);
    if (!room) continue;
    const dial = document.createElement('div');
    dial.className = 'fe-clock fe-clock--' + id;
    dial.setAttribute('aria-hidden', 'true');
    dial.innerHTML = face(id);
    room.classList.add('fe-room');
    room.appendChild(dial);
    if (id !== 'lift') arms.set(dial, dial.querySelector('.fe-clock__arm'));
  }

  // One lap as the section crosses the viewport. The last dial is coupled
  // directly to the existing lift via --k. None of the three run on a timer.
  const visible = new Set();
  let pending = 0;
  function paint() {
    pending = 0;
    for (const dial of visible) {
      const {top, height} = dial.getBoundingClientRect();
      if (!height) continue;
      const position = Math.max(0, Math.min(1, (innerHeight - top) / (innerHeight + height)));
      const minute = (position * 60).toFixed(2);
      if (minute === dial.dataset.minute) continue;
      dial.dataset.minute = minute;
      arms.get(dial).style.transform = `rotate(${minute * 6}deg)`;
    }
  }
  function queue() {
    if (visible.size && !pending && !reduced.matches && !root.matches('.rm,.reduce,.reduced,.reduce-motion,.motion-reduced,.reduced-motion,.iv-rm,[data-motion="reduced"]')) {
      pending = requestAnimationFrame(paint);
    }
  }
  const obs = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.add(entry.target);
      else visible.delete(entry.target);
    }
    queue();
  }, {rootMargin:'96px 0px'});
  for (const dial of arms.keys()) obs.observe(dial);
  addEventListener('scroll', queue, {passive:true});
  addEventListener('resize', queue, {passive:true});
  document.fonts.ready.then(queue);
})();
