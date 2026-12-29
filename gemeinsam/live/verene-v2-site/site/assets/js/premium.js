/* Premium-Pass 13.12. */
(function(){ if(!matchMedia('(max-width:640px)').matches) return; var s=document.querySelector('.svc'); if(!s) return; s.setAttribute('tabindex','0'); s.setAttribute('aria-label','Düfte – seitlich wischen'); var p=document.createElement('p'); p.className='pp-swipe'; p.textContent=s.children.length+' Düfte · seitlich wischen'; s.before(p); })();
