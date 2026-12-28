/* Premium-Pass 13.12.: Team-Einleitung am Handy über die Wisch-Reihe */
(function(){ if(!matchMedia('(max-width:640px)').matches) return; var g=document.querySelector('.team__grid'), l=g&&g.querySelector(':scope > .lead'); if(!l) return;
 l.classList.add('pp-lead'); g.before(l); g.setAttribute('tabindex','0'); g.setAttribute('aria-label','Team – seitlich wischen');
 var h=document.createElement('p'); h.className='pp-swipe'; h.textContent=g.querySelectorAll('.member').length+' Menschen · seitlich wischen'; g.before(h); })();
