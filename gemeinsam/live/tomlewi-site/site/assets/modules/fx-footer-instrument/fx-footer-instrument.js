// fx-footer-instrument v1 — Footer als spielbares Instrument (nach Codrops „DKTON“, DESIGN-SYSTEM F5).
// Links/rechts = Ton einer Moll-Pentatonik über zwei Oktaven (Basis 110 Hz), oben/unten = Filter 320–2600 Hz,
// Bewegungstempo = Lautstärke, Stillstand = Ausklingen, Tippen/Klicken = Zupfen. Saiten lehnen sich zum Finger,
// die Spur wird aus der echten Wellenform gezeichnet. Ton standardmäßig AUS (Schalter), keine Audiodateien.
export function initFooterInstrument(host, canvas, opts = {}) {
  if (!host || !canvas) return null;
  const o = Object.assign({
    base: 110, octaves: 2, scale: [0, 3, 5, 7, 10], filter: [320, 2600], strings: 26,
    color: '#f0a55a', trace: '#f4f1eb', reduced: false, dprMax: 1.5, muteBtn: null, onState: null, ghost: true,
  }, opts);
  const g = canvas.getContext('2d');
  const notes = [];
  for (let oc = 0; oc < o.octaves; oc++) for (const s of o.scale) notes.push(o.base * Math.pow(2, oc + s / 12));
  notes.push(o.base * Math.pow(2, o.octaves));
  let W = 0, H = 0, dpr = 1, raf = 0, inView = false, muted = true, last = 0;
  let px = -1, py = -1, vx = 0, energy = 0, active = false;
  const trail = [];
  const str = Array.from({ length: o.strings }, () => ({ off: 0, vel: 0, amp: 0, ph: Math.random() * 6.28 }));
  let ac = null, master, filt, vg, o1, o2, an, wave;

  function size() {
    const r = host.getBoundingClientRect();
    dpr = Math.min(devicePixelRatio || 1, o.dprMax);
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    canvas.style.width = W + 'px'; canvas.style.height = H + 'px';
    if (!raf) draw(performance.now(), true);
  }
  function impulse(seconds, decay) {
    const len = Math.floor(ac.sampleRate * seconds), b = ac.createBuffer(2, len, ac.sampleRate);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, decay); }
    return b;
  }
  function ensureAudio() {
    if (ac) return true;
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return false;
    ac = new AC();
    master = ac.createGain(); master.gain.value = 0;
    an = ac.createAnalyser(); an.fftSize = 1024; wave = new Uint8Array(an.fftSize);
    filt = ac.createBiquadFilter(); filt.type = 'lowpass'; filt.frequency.value = 900; filt.Q.value = 5;
    vg = ac.createGain(); vg.gain.value = 0;
    o1 = ac.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = notes[4];
    o2 = ac.createOscillator(); o2.type = 'sine'; o2.frequency.value = notes[4] / 2;
    const g2 = ac.createGain(); g2.gain.value = 0.7;
    const nb = ac.createBuffer(1, ac.sampleRate, ac.sampleRate), nd = nb.getChannelData(0);
    for (let i = 0; i < nd.length; i++) nd[i] = Math.random() * 2 - 1;
    const ns = ac.createBufferSource(); ns.buffer = nb; ns.loop = true;
    const nf = ac.createBiquadFilter(); nf.type = 'bandpass'; nf.frequency.value = 1800; nf.Q.value = 0.8;
    const ng = ac.createGain(); ng.gain.value = 0.05;
    o1.connect(vg); o2.connect(g2).connect(vg); ns.connect(nf).connect(ng).connect(vg);
    const verb = ac.createConvolver(); verb.buffer = impulse(2.4, 2.6);
    const wet = ac.createGain(); wet.gain.value = 0.38;
    vg.connect(filt); filt.connect(master); filt.connect(verb).connect(wet).connect(master);
    master.connect(an); an.connect(ac.destination);
    o1.start(); o2.start(); ns.start();
    return true;
  }
  function setMuted(v) {
    muted = v;
    if (!v) { if (!ensureAudio()) { muted = true; } else ac.resume(); }
    if (ac) master.gain.setTargetAtTime(muted ? 0 : 0.42, ac.currentTime, 0.06);
    if (o.muteBtn) { o.muteBtn.setAttribute('aria-pressed', String(!muted)); }
    o.onState && o.onState({ muted });
  }
  function noteAt(x) { return notes[Math.max(0, Math.min(notes.length - 1, Math.round(x / W * (notes.length - 1))))]; }
  function voice(x, y, level) {
    if (!ac || muted) return;
    const t = ac.currentTime, f = noteAt(x);
    o1.frequency.setTargetAtTime(f, t, 0.018); o2.frequency.setTargetAtTime(f / 2, t, 0.018);
    const k = 1 - Math.max(0, Math.min(1, y / H));
    filt.frequency.setTargetAtTime(o.filter[0] * Math.pow(o.filter[1] / o.filter[0], k), t, 0.05);
    vg.gain.setTargetAtTime(Math.min(0.55, level), t, 0.03);
  }
  function pluck(x, y) {
    const i = Math.round(x / W * (o.strings - 1)); for (let j = -2; j <= 2; j++) { const s = str[i + j]; if (s) s.amp = Math.max(s.amp, 14 - Math.abs(j) * 4); }
    energy = Math.max(energy, 0.7);
    if (ac && !muted) { const t = ac.currentTime; vg.gain.cancelScheduledValues(t); vg.gain.setValueAtTime(0.55, t); vg.gain.setTargetAtTime(0, t + 0.05, 0.35); voice(x, y, 0.55); }
    kick();
  }
  function local(e) { const r = canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  host.addEventListener('pointermove', e => {
    const [x, y] = local(e); const now = performance.now();
    if (px >= 0) { const dt = Math.max(8, now - last); const sp = Math.hypot(x - px, y - py) / dt; energy = Math.min(1, energy * 0.6 + sp * 0.5); vx = (x - px) / dt; }
    px = x; py = y; last = now; active = true;
    trail.push({ x, y, a: 1 }); if (trail.length > 90) trail.shift();
    voice(x, y, energy * 0.6); kick();
  }, { passive: true });
  host.addEventListener('pointerleave', () => { active = false; px = -1; if (ac) vg.gain.setTargetAtTime(0, ac.currentTime, 0.3); });
  host.addEventListener('pointerdown', e => { if (e.target.closest('a,button,input,select,textarea')) return; const [x, y] = local(e); px = x; py = y; pluck(x, y); });
  if (o.muteBtn) o.muteBtn.addEventListener('click', () => setMuted(!muted));
  document.addEventListener('visibilitychange', () => { if (document.hidden && !muted) setMuted(true); });
  addEventListener('blur', () => { if (!muted) setMuted(true); });

  function draw(now, once) {
    raf = 0;
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);
    energy *= 0.94;
    if (ac && !muted && energy < 0.02) vg.gain.setTargetAtTime(0, ac.currentTime, 0.4);
    const gap = W / (o.strings + 1);
    g.lineWidth = 1;
    for (let i = 0; i < o.strings; i++) {
      const s = str[i], x0 = gap * (i + 1);
      let target = 0;
      if (active && px >= 0) { const d = x0 - px; target = -Math.sign(d) * Math.max(0, 1 - Math.abs(d) / (W * 0.18)) * 22; }
      s.vel += (target - s.off) * 0.08; s.vel *= 0.82; s.off += s.vel;
      s.amp *= 0.965; s.ph += 0.55;
      const lit = Math.min(1, 0.16 + Math.abs(s.off) / 30 + s.amp / 16);
      g.strokeStyle = o.color; g.globalAlpha = lit;
      g.beginPath();
      for (let k = 0; k <= 24; k++) {
        const t = k / 24, y = t * H, bend = Math.sin(t * Math.PI);
        const wob = s.amp * Math.sin(t * Math.PI) * Math.sin(s.ph + t * 9);
        const yy = (py >= 0 && active) ? Math.exp(-Math.pow((y - py) / (H * 0.35), 2)) : bend;
        const x = x0 + s.off * yy + wob;
        k ? g.lineTo(x, y) : g.moveTo(x, y);
      }
      g.stroke();
    }
    g.globalAlpha = 1;
    if (trail.length > 1) {
      if (an && !muted) an.getByteTimeDomainData(wave);
      g.strokeStyle = o.trace; g.lineWidth = 1.6;
      for (let i = 1; i < trail.length; i++) {
        const a = trail[i - 1], b = trail[i];
        b.a *= 0.965;
        const w = (an && !muted) ? (wave[(i * 11) % wave.length] - 128) / 128 * 10 : Math.sin(now / 120 + i) * 1.5;
        g.globalAlpha = b.a * 0.85;
        g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y + w); g.stroke();
      }
      while (trail.length && trail[0].a < 0.03) trail.shift();
      g.globalAlpha = 1;
    }
    const busy = energy > 0.01 || trail.length > 0 || str.some(s => Math.abs(s.off) > 0.05 || s.amp > 0.05);
    if (!once && inView && !o.reduced && busy) raf = requestAnimationFrame(draw);
  }
  function kick() { if (!raf && inView && !o.reduced) raf = requestAnimationFrame(draw); if (o.reduced) draw(performance.now(), true); }
  let ghosted = false;
  function ghost() {
    if (ghosted || o.reduced || !o.ghost) return; ghosted = true;
    const pts = [[0.22, 0.55], [0.5, 0.42], [0.78, 0.6]];
    pts.forEach(([x, y], i) => setTimeout(() => { if (inView) pluck(W * x, H * y); }, 500 + i * 420));
  }
  new IntersectionObserver(es => { inView = es[0].isIntersecting; if (inView) { kick(); ghost(); } }, { threshold: 0.25 }).observe(host);
  addEventListener('resize', size);
  size();
  return { setMuted, get muted() { return muted; }, pluck, resize: size };
}
