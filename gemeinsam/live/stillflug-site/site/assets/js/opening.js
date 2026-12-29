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
    "M6 88Q60 79 107 89C140 97 185 63 206 74S240 99 282 52T354 25",
    0.95,
    0.7
  ],
  [
    "M6 92Q60 78 107 86C140 94 185 63 206 71S240 97 282 51T354 24",
    0.95,
    0.7
  ],
  [
    "M6 96Q60 77 107 83C140 91 185 63 206 68S240 95 282 50T354 23",
    0.95,
    0.7
  ],
  [
    "M6 100Q60 76 107 80C140 88 185 63 206 65S240 93 282 49T354 22",
    0.95,
    0.7
  ],
  [
    "M6 104Q60 75 107 77C140 85 185 63 206 62S240 91 282 48T354 21",
    0.95,
    0.7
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
