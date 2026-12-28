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
    "M-4 40C53 65 80 60 108 50S189 5 220 15S300 36 351 14",
    0.78,
    1
  ],
  [
    "M-4 47C53 72 80 66 108 57S189 9 220 20S300 41 351 20",
    0.78,
    1
  ],
  [
    "M-4 54C53 79 80 72 108 64S189 13 220 25S300 46 351 26",
    0.78,
    1
  ],
  [
    "M-4 61C53 86 80 78 108 71S189 17 220 30S300 51 351 32",
    0.78,
    1
  ],
  [
    "M-4 68C53 93 80 84 108 78S189 21 220 35S300 56 351 38",
    0.78,
    1
  ],
  [
    "M-4 75C53 100 80 90 108 85S189 25 220 40S300 61 351 44",
    0.78,
    1
  ],
  [
    "M-4 82C53 107 80 96 108 92S189 29 220 45S300 66 351 50",
    0.78,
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
