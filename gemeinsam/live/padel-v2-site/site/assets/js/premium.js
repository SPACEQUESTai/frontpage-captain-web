/* Premium-Pass 13.12.: Shop am Handy kürzer */
(function(){var ul=document.querySelector('.prods'); if(!ul) return; var n=ul.children.length; if(n<8) return;
ul.classList.add('pp-short'); var w=document.createElement('div'); w.className='pp-more';
var b=document.createElement('button'); b.type='button'; b.textContent='Alle '+n+' Produkte zeigen'; b.setAttribute('aria-expanded','false');
b.addEventListener('click',function(){var open=ul.classList.toggle('pp-short'); b.setAttribute('aria-expanded',String(!open)); b.textContent=open?'Alle '+n+' Produkte zeigen':'Weniger zeigen'; if(window.ScrollTrigger) ScrollTrigger.refresh();});
w.appendChild(b); ul.after(w);})();
