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
    const host = document.querySelector("#top .cine__img");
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
    "M33 16l0 -2",
    1,
    0.4
  ],
  [
    "M104 63l1 -3",
    2,
    0.5800000000000001
  ],
  [
    "M175 23l2 -4",
    3,
    0.76
  ],
  [
    "M246 70l3 -5",
    1,
    0.9400000000000001
  ],
  [
    "M57 30l0 -6",
    2,
    0.4
  ],
  [
    "M128 77l1 -7",
    3,
    0.5800000000000001
  ],
  [
    "M199 37l2 -8",
    1,
    0.76
  ],
  [
    "M270 84l3 -9",
    2,
    0.9400000000000001
  ],
  [
    "M81 44l0 -2",
    3,
    0.4
  ],
  [
    "M152 91l1 -3",
    1,
    0.5800000000000001
  ],
  [
    "M223 51l2 -4",
    2,
    0.76
  ],
  [
    "M34 98l3 -5",
    3,
    0.9400000000000001
  ],
  [
    "M105 58l0 -6",
    1,
    0.4
  ],
  [
    "M176 18l1 -7",
    2,
    0.5800000000000001
  ],
  [
    "M247 65l2 -8",
    3,
    0.76
  ],
  [
    "M58 25l3 -9",
    1,
    0.9400000000000001
  ],
  [
    "M129 72l0 -2",
    2,
    0.4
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
