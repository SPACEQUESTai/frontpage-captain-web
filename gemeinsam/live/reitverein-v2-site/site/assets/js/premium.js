/* Premium-Pass 13.12.: lange Listen am Handy kürzen, Rest auf Wunsch */
function ppMore(sel, keep, label){ if(!matchMedia('(max-width:640px)').matches) return; document.querySelectorAll(sel).forEach(function(ul){ var items=[].slice.call(ul.children); if(items.length<=keep+1) return;
  items.slice(keep).forEach(function(li){li.classList.add('pp-hid');}); var w=document.createElement('div'); w.className='pp-more'; var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-expanded','false');
  var txt=label.replace('{n}',items.length); b.textContent=txt; b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')!=='true'; items.slice(keep).forEach(function(li){li.classList.toggle('pp-hid',!open);}); b.setAttribute('aria-expanded',String(open)); b.textContent=open?'Weniger zeigen':txt; if(window.ScrollTrigger) ScrollTrigger.refresh();});
  w.appendChild(b); ul.after(w); }); }
ppMore('.courses',2,'Alle {n} Ferienkurse zeigen');
ppMore('.tour__list',3,'Alle {n} Turniertermine zeigen');
