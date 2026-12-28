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
    const host = document.querySelector("#hero");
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
    "M33 42h15m-12 4h10m-5 4h6m-4 5h4",
    1.5,
    1
  ],
  [
    "M72 45h14m-12 4h11m-5 4h7m-4 5h4",
    1.5,
    1
  ],
  [
    "M111 48h13m-12 4h12m-5 4h8m-4 5h4",
    1.5,
    1
  ],
  [
    "M150 42h12m-12 4h13m-5 4h6m-4 5h4",
    1.5,
    1
  ],
  [
    "M189 45h11m-12 4h14m-5 4h7m-4 5h4",
    1.5,
    1
  ],
  [
    "M228 48h15m-12 4h15m-5 4h8m-4 5h4",
    1.5,
    1
  ],
  [
    "M267 42h14m-12 4h10m-5 4h6m-4 5h4",
    1.5,
    1
  ],
  [
    "M306 45h13m-12 4h11m-5 4h7m-4 5h4",
    1.5,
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
