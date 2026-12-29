(() => {
  const root = document.documentElement;
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  if (new URLSearchParams(location.search).get('motion') === 'reduced') return;
  const setup = () => {
    root.classList.toggle('opening-live', !preference.matches);
  };
  setup();
  preference.addEventListener?.('change', setup);
  const place = () => {
    const host = document.querySelector("#top");
    if (!host || host.querySelector('.opening-ink')) return;
    const shape = name => document.createElementNS('http://www.w3.org/2000/svg',name);
    const ink = shape('svg');
    ink.setAttribute('class','opening-ink');
    ink.setAttribute('aria-hidden','true');
    ink.setAttribute('focusable','false');
    ink.setAttribute('viewBox','0 0 360 120');
    ink.setAttribute('fill','none');
    ink.setAttribute('stroke','currentColor');
    ink.setAttribute('stroke-linecap','round');
    ink.setAttribute('stroke-linejoin','round');
    const lines = [
  [
    "M4 98Q171 41 344 41",
    2,
    1
  ],
  [
    "M162 57 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M190 54 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M218 51 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M246 48 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M274 45 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M302 42 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ],
  [
    "M330 39 q-18 -26 -45 -23 q10 22 45 23 q-10 23 -39 31 q3 -18 39 -31",
    2,
    0.85
  ]
];
    lines.forEach(([d, weight, strength], i) => {
      const curve = shape('path');
      curve.setAttribute('d', d);
      curve.setAttribute('pathLength','1');
      curve.setAttribute('stroke-width', weight);
      curve.setAttribute('opacity', strength);
      curve.style.setProperty('--ink-delay', (0.32 + i * Math.min(.13, 1.5 / lines.length)) + 's');
      ink.appendChild(curve);
    });
    host.appendChild(ink);
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', place, {once:true});
  else place();
})();
