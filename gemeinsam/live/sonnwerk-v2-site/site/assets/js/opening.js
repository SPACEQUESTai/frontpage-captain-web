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
    const host = document.querySelector("#start");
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
    "M63 63C75 12 210 20 289 52S182 115 95 90Q42 77 63 63",
    0.65,
    1
  ],
  [
    "M59 63C75 9 210 23 293 52S182 113 92 90Q37 77 59 63",
    0.65,
    1
  ],
  [
    "M55 63C75 6 210 26 297 52S182 111 89 90Q32 77 55 63",
    0.65,
    1
  ],
  [
    "M51 63C75 3 210 29 301 52S182 109 86 90Q27 77 51 63",
    0.65,
    1
  ],
  [
    "M47 63C75 0 210 32 305 52S182 107 83 90Q22 77 47 63",
    0.65,
    1
  ],
  [
    "M43 63C75 -3 210 35 309 52S182 105 80 90Q17 77 43 63",
    0.65,
    1
  ],
  [
    "M39 63C75 -6 210 38 313 52S182 103 77 90Q12 77 39 63",
    0.65,
    1
  ],
  [
    "M35 63C75 -9 210 41 317 52S182 101 74 90Q7 77 35 63",
    0.65,
    1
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
