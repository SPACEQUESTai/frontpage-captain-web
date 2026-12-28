(()=>{
 const $=q=>document.getElementById(q);
 const events={
  gt:['GT-Taxi','Drei Runden im GT 27','17.00',149],
  turn:['Abendturn','Zwei Turns im eigenen Auto','16.30',229],
  deck:['Boxendach','Boxengasse und Tribüne','16.00',29]
 };
 const pick=new URLSearchParams(location.search).get('fahrt');
 if(Object.hasOwn(events,pick))$('ride').value=pick;
 function show(){
  const img=document.querySelector('#ticket img')
  const [file,description]={
    gt:['media/gt27-pass.jpg','Roter GT mit Heckflügel in der Kurve im Abendlicht'],
    turn:['assets/cockpit.jpg','Klassisches Sportlenkrad im Cockpit'],
    deck:['media/gt27-finish.jpg','Überblick über die Strecke am Wald']
  }[$('ride').value]
  if(img.getAttribute('src')!==file)img.src=file
  img.alt=description
  const [event,detail,hour,price]=events[$('ride').value];
  $('price').textContent=(price*Number($('people').value))+' €';
  $('amount').textContent=$('people').selectedOptions[0].textContent;
  $('event').textContent=event;
  $('detail').textContent=detail;
  $('hour').textContent=hour;
  $('day').textContent=$('date').value
 }
 $('plan').onchange=show;
 $('plan').onsubmit=e=>{
  e.preventDefault();show();
  $('plan').hidden=true;$('result').hidden=false;
  $('status').textContent='Erstellt';
  $('result').querySelector('h2').focus({preventScroll:true});
  if(innerWidth<840)$('result').scrollIntoView({block:'start'});
  else scrollTo(0,0)
 };
 $('edit').onclick=()=>{
  $('plan').hidden=false;$('result').hidden=true;
  $('status').textContent='Vorschau';
  $('ride').focus({preventScroll:true});scrollTo(0,0)
 };
 $('print').onclick=()=>window.print();
 addEventListener('pageshow',show);
 show()
})()
