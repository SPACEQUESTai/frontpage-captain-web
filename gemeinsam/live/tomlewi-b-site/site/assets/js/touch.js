/* Input and orientation changes. Each site keeps its own menu and visual language. */
(() => {
  'use strict';
  function mount() {
    const settings = {"toggle": "button.burger", "drawer": "#menue", "rows": ["#rail"]};
    const toggle = document.querySelector(settings.toggle), drawer = document.querySelector(settings.drawer);
    const visible = el => el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
    if (toggle && drawer) {
      const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
      const dismiss = document.createElement('button');
      dismiss.type = 'button';
      dismiss.dataset.menuClose = '';
      dismiss.setAttribute('aria-label','Menü schließen');
      dismiss.addEventListener('click', () => { if (isOpen()) toggle.click(); });
      drawer.prepend(dismiss);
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
        if (visible(toggle) && !drawer.contains(toggle) && !visible(dismiss)) list.unshift(toggle);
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
