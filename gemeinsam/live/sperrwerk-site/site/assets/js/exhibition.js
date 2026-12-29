// The exhibition viewer owns this mode. Directly opened websites retain their own contact actions.
(()=>{
 if(window.name!=='captainforge-fair'||self===top)return;
 function preview(kind){
  let dialog=document.getElementById('fair-preview');
  if(!dialog){
   dialog=document.createElement('dialog');dialog.id='fair-preview';
   dialog.setAttribute('aria-labelledby','fair-caption');
   dialog.style.cssText='max-width:min(420px,90vw);border:0;border-radius:12px;background:#fcfcf8;color:#161915;padding:26px;margin:auto;font:500 17px/1.5 system-ui;box-shadow:0 12px 90px #0005';
   dialog.innerHTML='<strong id="fair-caption" style="font:650 22px/1.2 system-ui">Messe-Demo</strong><p style="font:inherit;margin:16px 0 22px;color:inherit"></p><button type="button" autofocus style="display:block;width:100%;padding:14px 20px;background:#20251e;color:white;font:600 16px system-ui;border:0;border-radius:6px;cursor:pointer">Zurück zur Demo</button>';
   document.body.append(dialog);
   dialog.querySelector('button').onclick=()=>dialog.close();
   dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
  }
  dialog.querySelector('p').textContent=kind==='tel'?'Hier würde die Telefon-App starten. In der Demo wird kein Anruf getätigt.':kind==='web'?'Dieser Link führt aus der Ausstellung. Die externe Seite bleibt in der Demo geschlossen.':'Hier würde sich die E-Mail-App öffnen. In der Demo wird keine Nachricht verschickt.';
  if(!dialog.open)dialog.showModal();
 }
 window.fairPreview=preview;
 function externalLink(e){
   const link=e.target.closest?.('a[href]');if(!link)return;
   const addr=link.getAttribute('href');
   if(!/^(tel:|mailto:|https?:|\/\/)/i.test(addr))return;
   e.preventDefault();e.stopImmediatePropagation();preview(/^tel:/i.test(addr)?'tel':/^mailto:/i.test(addr)?'mail':'web')
 }
 addEventListener('click',externalLink,true);
 addEventListener('auxclick',e=>{if(e.button===1)externalLink(e)},true);
 addEventListener('submit',e=>e.preventDefault());
 document.addEventListener('DOMContentLoaded',()=>{
  for(const form of document.forms)form.autocomplete='off';
  const booking=document.getElementById('bookForm'),note=document.getElementById('bookNote');
  if(booking&&note){
   note.textContent='Messe-Demo. Sie können hier eine Anfrage für ein Erstgespräch ausprobieren.';
   booking.addEventListener('submit',()=>{
    if(!booking.querySelector('[aria-invalid=true]')&&document.querySelector('#fair-preview[open]')){
     note.textContent='Ihre Anfrage ist vorbereitet. Die Messe-Demo verschickt keine Nachricht.';
    }
   });
  }
 });
})();
