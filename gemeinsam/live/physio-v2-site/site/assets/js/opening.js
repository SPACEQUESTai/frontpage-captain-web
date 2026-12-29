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
    "M6 12v12M6 108v-12",
    1.1,
    1
  ],
  [
    "M18 12v4M18 108v-4",
    1.1,
    1
  ],
  [
    "M30 12v4M30 108v-4",
    1.1,
    1
  ],
  [
    "M42 12v4M42 108v-4",
    1.1,
    1
  ],
  [
    "M54 12v4M54 108v-4",
    1.1,
    1
  ],
  [
    "M66 12v12M66 108v-12",
    1.1,
    1
  ],
  [
    "M78 12v4M78 108v-4",
    1.1,
    1
  ],
  [
    "M90 12v4M90 108v-4",
    1.1,
    1
  ],
  [
    "M102 12v4M102 108v-4",
    1.1,
    1
  ],
  [
    "M114 12v4M114 108v-4",
    1.1,
    1
  ],
  [
    "M126 12v12M126 108v-12",
    1.1,
    1
  ],
  [
    "M138 12v4M138 108v-4",
    1.1,
    1
  ],
  [
    "M150 12v4M150 108v-4",
    1.1,
    1
  ],
  [
    "M162 12v4M162 108v-4",
    1.1,
    1
  ],
  [
    "M174 12v4M174 108v-4",
    1.1,
    1
  ],
  [
    "M186 12v12M186 108v-12",
    1.1,
    1
  ],
  [
    "M198 12v4M198 108v-4",
    1.1,
    1
  ],
  [
    "M210 12v4M210 108v-4",
    1.1,
    1
  ],
  [
    "M222 12v4M222 108v-4",
    1.1,
    1
  ],
  [
    "M234 12v4M234 108v-4",
    1.1,
    1
  ],
  [
    "M246 12v12M246 108v-12",
    1.1,
    1
  ],
  [
    "M258 12v4M258 108v-4",
    1.1,
    1
  ],
  [
    "M270 12v4M270 108v-4",
    1.1,
    1
  ],
  [
    "M282 12v4M282 108v-4",
    1.1,
    1
  ],
  [
    "M294 12v4M294 108v-4",
    1.1,
    1
  ],
  [
    "M306 12v12M306 108v-12",
    1.1,
    1
  ],
  [
    "M318 12v4M318 108v-4",
    1.1,
    1
  ],
  [
    "M330 12v4M330 108v-4",
    1.1,
    1
  ],
  [
    "M342 12v4M342 108v-4",
    1.1,
    1
  ],
  [
    "M354 12v4M354 108v-4",
    1.1,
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
