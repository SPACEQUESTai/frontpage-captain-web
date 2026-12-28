// Load after the corresponding V7 screen adapter. The film and the native page retain their own clocks.
(() => {
  'use strict'
  const spec = window.CaptainFilm
  if (!spec || !window.CaptainProgress) return
  const key = spec.id
  const five = ['hotel-v2-site', 'physio-v2-site', 'schmuck-v2-site', 'uhren-v2-site', 'zahnarzt-v2-site']
  const six = ['restaurant-v2-site', 'patisserie-v2-site']
  const salt = key === 'salzgang-v2-site'
  const fencing = key === 'riposte-v2-site'
  if (!(salt || fencing || five.includes(key) || six.includes(key))) return
  const stage = document.querySelector(spec.stage)
  const slot = document.querySelector(spec.holder)
  if (!stage || !slot || !slot.querySelector(':scope > .cf-motion video') || slot.hasAttribute('data-read-film')) return
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const root = document.documentElement
  const decks = []
  function bind(track, selector, kind, edges) {
    if (!track) return
    const labels = [...track.querySelectorAll(selector)]
    if (labels.length !== edges.length - 1) return
    // Fail open for a future page with extra links, controls or a different chapter count.
    if (labels.some(el => el.querySelector('a,button,input,select,textarea,[tabindex],[contenteditable],[role=button]'))) return
    labels.forEach(label => label.dataset.readCue = kind)
    let previous = -2
    decks.push(on => {
      const box = track.getBoundingClientRect()
      const distance = box.height - innerHeight
      const p = distance > 0 ? Math.max(0, Math.min(1, -box.top / distance)) : 0
      const index = on && distance > 0 ? labels.findIndex((_, i) => edges[i] <= p && p < edges[i + 1]) : -1
      if (index === previous) return
      previous = index
      labels.forEach((label, i) => label.classList.toggle('cf-reading', i === index))
      if (track !== stage) return
      const label = labels[index]
      if (!label) {
        delete slot.dataset.readSide
        return
      }
      slot.dataset.readSide = label.dataset.side || (label.classList.contains('side-r') ? 'right' :
        label.classList.contains('side-l') ? 'left' : 'center')
    })
  }
  if (salt) {
    // Match the five native HUD stops, including its 0.001 early threshold.
    bind(stage, 'article.panel[data-from][data-to], .stage__end[data-from]', 'street', [.09, .279, .499, .719, .929, Infinity])
    bind(document.querySelector('#kin'), '.kin__stack > .kin__line[data-k]', 'sentence', [0, .25, .5, .75, Infinity])
  } else if (fencing) {
    // Leave the opening buttons and the final choice under the original scene's control.
    bind(stage, 'article.panel.ch[data-ch]:not(.ch-final)', 'match', [.09, .28, .43, .56, .71, .78, .87])
  } else {
    // Only the four free-standing GSAP titles. The 5th watch panel contains the strap controls.
    const count = six.includes(key) ? 6 : 5
    bind(stage, 'article.chapter:not([data-at]):not(.strap-choice)', 'plate',
      Array.from({length: 5}, (_, i) => (i + .5) / count))
  }
  if (!decks.length) return
  slot.dataset.readFilm = key
  let frame = 0
  function measure() {
    frame = 0
    const on = slot.classList.contains('cf-show') && !reduced.matches &&
      !root.matches('.rm,.no-webgl,.stage-static,.motion-reduced,.reduced') &&
      (!salt || root.classList.contains('motion'))
    slot.classList.toggle('cf-reading-on', on)
    decks.forEach(draw => draw(on))
  }
  function queue() {
    if (!frame) frame = requestAnimationFrame(measure)
  }
  for (const event of ['scroll', 'resize', 'pageshow', 'load']) window.addEventListener(event, queue, {passive: true})
  reduced.addEventListener?.('change', queue)
  const changes = new MutationObserver(queue)
  for (const el of [root, slot]) changes.observe(el, {attributes: true, attributeFilter: ['class']})
  if ('ResizeObserver' in window) {
    const sizes = new ResizeObserver(queue)
    sizes.observe(stage)
    if (salt && document.querySelector('#kin')) sizes.observe(document.querySelector('#kin'))
  }
  document.fonts?.ready.then(queue)
  measure()
})()
