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
    const host = document.querySelector(".hero .hero__in");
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
    "M3 90L180 20L357 90 M3 98L180 28L357 98 M112 56V92M248 56V92M70 76V105M290 76V105",
    1.3,
    0.75
  ],
  [
    "M131 55L180 35L229 55",
    3,
    0.87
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
