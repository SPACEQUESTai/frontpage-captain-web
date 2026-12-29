/* Input and orientation changes. Each site keeps its own menu and visual language. */
(() => {
  'use strict';
  function mount() {
    const settings = {"toggle": "button.nav__burger", "drawer": "#menu", "rows": [".voices__grid"], "gallery": ".treat__track", "counter": "#treatNum", "bar": "#treatBar", "count": 5, "offset": 1};
    const toggle = document.querySelector(settings.toggle), drawer = document.querySelector(settings.drawer);
    const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches ||
      new URLSearchParams(location.search).get('motion') === 'reduced';
    const visible = el => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    if (toggle && drawer) {
      const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
      const originalLabel = toggle.getAttribute('aria-label');
      const items = () => [...drawer.querySelectorAll('a[href],button:not(:disabled),[tabindex="0"]')].filter(visible);
      let viaLink = false, expanded = isOpen();
      drawer.setAttribute('data-lenis-prevent','');
      drawer.addEventListener('click', e => {viaLink = !!e.target.closest('a[href]');},true);
      function sync(open) {
        if (open === expanded) return;
        expanded = open;
        drawer.inert = !open;
        if (originalLabel && originalLabel.includes('öffnen')) {
          toggle.setAttribute('aria-label', open ? originalLabel.replace('öffnen','schließen') : originalLabel);
        }
        if (open) {
          viaLink = false;
          drawer.scrollTop = 0;
          requestAnimationFrame(() => {
            if (isOpen() && !drawer.contains(document.activeElement)) items()[0]?.focus({preventScroll:true});
          });
        } else if (!viaLink && visible(toggle)) {
          toggle.focus({preventScroll:true});
        }
      }
      drawer.inert = !isOpen();
      new MutationObserver(() => sync(isOpen())).observe(toggle,{attributes:true,attributeFilter:['aria-expanded']});
      window.addEventListener('keydown', e => {
        if (!isOpen()) return;
        if (e.key === 'Escape') {
          requestAnimationFrame(() => { if (isOpen()) toggle.click(); });
          return;
        }
        if (e.key !== 'Tab' || e.defaultPrevented) return;
        const list = items();
        if (visible(toggle) && !drawer.contains(toggle)) list.unshift(toggle);
        if (!list.length) return;
        const i = list.indexOf(document.activeElement);
        if (i < 0 || (e.shiftKey ? i === 0 : i === list.length-1)) {
          e.preventDefault();
          list[e.shiftKey ? list.length-1 : 0].focus();
        }
      });
      if (typeof ResizeObserver === 'function') {
        new ResizeObserver(() => {
          if (isOpen() && !toggle.getClientRects().length) {
            const close = drawer.querySelector('button[data-menu-close]');
            (close || toggle).click();
          }
        }).observe(toggle);
      }
    }
    const desktop = matchMedia('(min-width: 761px) and (min-height: 561px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const rail = settings.gallery && document.querySelector(settings.gallery);
    if (rail) {
      const pin = rail.parentElement;
      const cards = [...rail.children];
      const motionMode = () => !desktop.matches || reduced();
      const controls = document.createElement('div');
      controls.className = 'cf-swipe-tools';
      const arrows = [-1,1].map(direction => {
        const button = document.createElement('button');
        button.type = 'button';
        button.innerHTML = '<svg aria-hidden="true" width="25" height="22" viewBox="0 0 25 22" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M2 11 H22 M14 3 L22 11 L14 19"/></svg>';
        if (direction === -1) button.firstElementChild.style.transform = 'rotate(180deg)';
        button.setAttribute('aria-label', direction < 0 ? 'Zurück' : 'Weiter');
        button.addEventListener('click', () => jump(direction));
        controls.append(button);
        return button;
      });
      const indicator = document.createElement('span');
      indicator.className = 'cf-swipe-progress';
      indicator.setAttribute('aria-hidden','true');
      controls.prepend(indicator);
      rail.after(controls);
      let max = 0, stops = [], active = 0, layoutWidth = 0, scheduled = 0;
      let settle = 0, anchor = null;
      function cancelRestore() {
        clearTimeout(settle);
        anchor = null;
      }
      rail.addEventListener('pointerdown',cancelRestore,{passive:true});
      rail.addEventListener('wheel',cancelRestore,{passive:true});
      const num = settings.counter && document.querySelector(settings.counter);
      const bar = settings.bar && document.querySelector(settings.bar);
      function jump(dir) {
        cancelRestore();
        const x = rail.scrollLeft;
        const left = dir > 0 ? stops.find(v => v > x+3) ?? max : [...stops].reverse().find(v => v < x-3) ?? 0;
        rail.scrollTo({left,behavior:reduced() ? 'instant':'smooth'});
      }
      function paint() {
        scheduled = 0;
        if (!pin.classList.contains('cf-swipe-pin') || !stops.length || layoutWidth !== rail.clientWidth) return;
        const x = Math.max(0,Math.min(max,rail.scrollLeft));
        const ratio = max ? x/max : 0;
        active = stops.reduce((i,offset,j) => Math.abs(offset-x) < Math.abs(stops[i]-x) ? j:i,0);
        arrows[0].disabled = x < 3;
        arrows[1].disabled = x >= max-3;
        indicator.style.setProperty('--cf-progress',String(ratio));
        if (num) {
          const index = x >= max-3 ? settings.count : Math.min(settings.count,Math.max(1,active + settings.offset));
          const label = String(index).padStart(2,'0');
          if (num.textContent !== label) num.textContent = label;
        }
        if (bar) bar.style.transform = 'scaleX('+ratio+')';
      }
      function layout() {
        const native = motionMode();
        pin.classList.toggle('cf-swipe-pin',native);
        if (!native) controls.hidden = true;
        if (!native) {
          cancelRestore();
          layoutWidth = 0;
          rail.removeAttribute('tabindex');
          rail.scrollLeft = 0;
          return;
        }
        rail.tabIndex = 0;
        rail.setAttribute('role','group');
        const title = rail.closest('section')?.querySelector('h2');
        if (title?.id) rail.setAttribute('aria-labelledby',title.id);
        else if (title) rail.setAttribute('aria-label',title.textContent.trim());
        max = Math.max(0,rail.scrollWidth-rail.clientWidth);
        stops = cards.map(c => Math.min(max, Math.max(0,c.offsetLeft-cards[0].offsetLeft)));
        controls.hidden = max < 4;
        if (layoutWidth && layoutWidth !== rail.clientWidth && stops.length) {
          // A browser can re-snap during a viewport resize. Retain the last
          // settled card until the new geometry is stable, unless touched.
          if (anchor === null) anchor = active;
          clearTimeout(settle);
          const align = () => rail.scrollTo({left:stops[anchor] ?? 0,behavior:'instant'});
          align();
          settle = setTimeout(() => {
            align();
            anchor = null;
            paint();
          }, 125);
        }
        layoutWidth = rail.clientWidth;
        paint();
      }
      rail.addEventListener('scroll',() => {
        if (!scheduled) scheduled = requestAnimationFrame(paint);
      },{passive:true});
      rail.addEventListener('keydown',e => {
        if (e.target !== rail || !pin.classList.contains('cf-swipe-pin')) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
          e.preventDefault();
          jump(e.key === 'ArrowLeft' ? -1 : 1);
        }
      });
      // Commit changes to the counter and arrow row outside observer delivery.
      let pending = 0;
      const scheduleLayout = () => {
        if (pending) return;
        pending = requestAnimationFrame(() => { pending = 0; layout(); });
      };
      desktop.addEventListener('change', scheduleLayout);
      layout();
      if (typeof ResizeObserver === 'function') new ResizeObserver(scheduleLayout).observe(rail);
      else window.addEventListener('resize',scheduleLayout);
      document.fonts?.ready.then(scheduleLayout);
    }
    for (const selector of settings.rows) {
      for (const row of document.querySelectorAll(selector)) {
        const update = () => {
          const isScrollable = row.scrollWidth > row.clientWidth + 3 && ['auto','scroll'].includes(getComputedStyle(row).overflowX);
          row.toggleAttribute('data-cf-strip',isScrollable);
          if (!row.hasAttribute('tabindex') && isScrollable) {
            row.tabIndex = 0;
            row.dataset.cfFocus = '';
          } else if (!isScrollable && row.hasAttribute('data-cf-focus')) {
            row.removeAttribute('tabindex');
            row.removeAttribute('data-cf-focus');
          }
        };
        update();
        if (typeof ResizeObserver === 'function') new ResizeObserver(update).observe(row);
      }
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount, {once:true});
  else mount();
})();
