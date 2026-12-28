/* Premium-Pass 13.12.: lange Listen am Handy kürzen, Rest auf Wunsch */
function ppMore(sel, keep, label){ if(!matchMedia('(max-width:640px)').matches) return; document.querySelectorAll(sel).forEach(function(ul){ var items=[].slice.call(ul.children); if(items.length<=keep+1) return;
  items.slice(keep).forEach(function(li){li.classList.add('pp-hid');}); var w=document.createElement('div'); w.className='pp-more'; var b=document.createElement('button'); b.type='button'; b.setAttribute('aria-expanded','false');
  var txt=label.replace('{n}',items.length); b.textContent=txt; b.addEventListener('click',function(){var open=b.getAttribute('aria-expanded')!=='true'; items.slice(keep).forEach(function(li){li.classList.toggle('pp-hid',!open);}); b.setAttribute('aria-expanded',String(open)); b.textContent=open?'Weniger zeigen':txt; if(window.ScrollTrigger) ScrollTrigger.refresh();});
  w.appendChild(b); ul.after(w); }); }
ppMore('.people',3,'Alle {n} aus dem Team zeigen');
(function(){ if(!matchMedia('(max-width:640px)').matches) return;
 document.querySelectorAll('.svc > .svc__item').forEach(function(li,i){var h=li.querySelector('h3'),u=li.querySelector(':scope > ul'); if(!h||!u) return; li.classList.add('pp-acc'); u.id=u.id||('pp-svc-'+i);
  var b=document.createElement('button'); b.type='button'; b.className='pp-tg'; b.setAttribute('aria-expanded','false'); b.setAttribute('aria-controls',u.id); b.innerHTML=h.innerHTML; h.innerHTML=''; h.appendChild(b);
  b.addEventListener('click',function(){var o=li.classList.toggle('pp-open'); b.setAttribute('aria-expanded',String(o)); if(window.ScrollTrigger) ScrollTrigger.refresh();});}); })();
