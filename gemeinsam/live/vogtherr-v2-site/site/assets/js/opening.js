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
    const host = document.querySelector("#top .cine__screen");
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
    "M3 17L357 91",
    0.95,
    0.88
  ],
  [
    "M3 23L357 93",
    0.95,
    0.88
  ],
  [
    "M3 29L357 95",
    0.95,
    0.88
  ],
  [
    "M3 35L357 97",
    0.95,
    0.88
  ],
  [
    "M3 41L357 99",
    0.95,
    0.88
  ],
  [
    "M3 47L357 101",
    0.95,
    0.88
  ],
  [
    "M3 53L357 103",
    0.95,
    0.88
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
