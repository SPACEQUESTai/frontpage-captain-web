(function(){
var cv=document.getElementById('g'),g=cv.getContext('2d'),msg=document.getElementById('gmsg'),burnBtn=document.getElementById('burn'),again=document.getElementById('again'),bestEl=document.getElementById('best');
var W=800,H=450,GROUND=390,best=null,heat=false,st,raf=0,last=0;
var LINE_X=430,LINE_TOP=250,MEADOW=[640,760];
function hill(x){return GROUND-18*Math.sin(x/90)-10*Math.sin(x/37+1)-(x<120?40-x/3:0);}
function reset(){st={x:70,y:hill(70)-30,vy:0,t:0,state:'ready',puff:[]};draw();msg.textContent='Bereit? Brenner halten zum Starten.';}
function wind(y){return 18+ (GROUND-y)*0.11;}
function step(dt){
  if(st.state!=='fly'&&st.state!=='ready')return;
  if(st.state==='ready'){if(heat)st.state='fly';else return;}
  st.t+=dt;var acc=heat?-34:22;st.vy+=acc*dt;st.vy=Math.max(-40,Math.min(46,st.vy));
  st.y+=st.vy*dt;var gY=hill(st.x)-30;if(st.y<40){st.y=40;st.vy=0;}
  if(st.y<gY-1)st.x+=wind(st.y)*dt;
  if(heat&&Math.random()<.5)st.puff.push({x:st.x,y:st.y-6,a:1});
  st.puff.forEach(function(p){p.y-=20*dt;p.a-=dt*1.4;});st.puff=st.puff.filter(function(p){return p.a>0;});
  // Stromleitung
  if(Math.abs(st.x-LINE_X)<16&&st.y+30>LINE_TOP-4){end('Autsch, Stromleitung. Mehr Brenner vor dem Mast!',false);return;}
  if(st.x>W+20){end('Zu weit gefahren. Weniger Brenner, früher sinken.',false);return;}
  if(st.y>=gY){st.y=gY;
    if(st.t<1.5){st.vy=0;return;}
    var soft=st.vy<22,inM=st.x>MEADOW[0]&&st.x<MEADOW[1];
    if(inM&&soft){var sc=Math.round(1000-Math.abs(st.x-(MEADOW[0]+MEADOW[1])/2)*6-st.vy*10);end('Sanft gelandet! '+sc+' Punkte. Johanna holt schon den Sekt.',true,sc);}
    else if(inM){end('Gelandet, aber zu hart ('+Math.round(st.vy)+' km/h). Kurz vor dem Boden noch einmal heizen.',false);}
    else{st.vy=0;if(st.state==='fly'&&!heat){msg.textContent='Das ist nicht die Wiese. Heizen und weiterfahren!';}}
  }
}
function end(t,ok,sc){st.state='end';msg.textContent=t;if(ok&&(best===null||sc>best)){best=sc;bestEl.textContent=sc+' Punkte';}}
function balloon(x,y){g.save();g.translate(x,y);g.fillStyle='#efe6d6';g.strokeStyle='#27304f';g.lineWidth=2;g.beginPath();g.moveTo(0,-40);g.bezierCurveTo(22,-40,30,-24,30,-12);g.bezierCurveTo(30,4,14,12,8,22);g.lineTo(-8,22);g.bezierCurveTo(-14,12,-30,4,-30,-12);g.bezierCurveTo(-30,-24,-22,-40,0,-40);g.fill();g.stroke();
  g.fillStyle='#27304f';g.beginPath();g.moveTo(0,-40);g.bezierCurveTo(9,-36,10,0,5,22);g.lineTo(-5,22);g.bezierCurveTo(-10,0,-9,-36,0,-40);g.fill();
  g.strokeStyle='#3b2a20';g.beginPath();g.moveTo(-7,22);g.lineTo(-6,28);g.moveTo(7,22);g.lineTo(6,28);g.stroke();g.fillStyle='#7b5a3a';g.fillRect(-7,28,14,10);
  if(heat&&st.state==='fly'){g.fillStyle='rgba(255,170,90,.9)';g.beginPath();g.ellipse(0,18,3,7+Math.random()*3,0,0,7);g.fill();}g.restore();}
function draw(){
  var sky=g.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#25366a');sky.addColorStop(.7,'#d18e86');sky.addColorStop(1,'#ffcf9c');g.fillStyle=sky;g.fillRect(0,0,W,H);
  g.fillStyle='rgba(255,226,176,.9)';g.beginPath();g.arc(600,GROUND-10,26,0,7);g.fill();
  g.fillStyle='#3d4d32';g.beginPath();g.moveTo(0,H);for(var x=0;x<=W;x+=8)g.lineTo(x,hill(x));g.lineTo(W,H);g.fill();
  g.fillStyle='#c8d39a';g.beginPath();g.moveTo(MEADOW[0],H);for(var x2=MEADOW[0];x2<=MEADOW[1];x2+=8)g.lineTo(x2,hill(x2));g.lineTo(MEADOW[1],H);g.fill();
  g.fillStyle='#1b1d26';g.font='15px "Fragment Mono", monospace';g.fillText('Landewiese',MEADOW[0]+14,hill(MEADOW[0]+40)+28);
  // Mast + Leitung
  g.strokeStyle='#1b1d26';g.lineWidth=3;g.beginPath();g.moveTo(LINE_X,hill(LINE_X));g.lineTo(LINE_X,LINE_TOP);g.moveTo(LINE_X-14,LINE_TOP+8);g.lineTo(LINE_X+14,LINE_TOP+8);g.stroke();
  g.lineWidth=1.2;g.beginPath();g.moveTo(LINE_X-200,LINE_TOP+40);g.quadraticCurveTo(LINE_X-100,LINE_TOP+30,LINE_X,LINE_TOP+8);g.quadraticCurveTo(LINE_X+100,LINE_TOP+30,LINE_X+200,LINE_TOP+44);g.stroke();
  // Bäume
  g.fillStyle='#26331f';[180,215,520,560,790].forEach(function(t){var y=hill(t);g.beginPath();g.moveTo(t,y-34);g.lineTo(t+11,y);g.lineTo(t-11,y);g.fill();});
  st.puff.forEach(function(p){g.fillStyle='rgba(255,255,255,'+(p.a*.35)+')';g.beginPath();g.arc(p.x,p.y-40,6,0,7);g.fill();});
  balloon(st.x,st.y);
  g.fillStyle='rgba(246,239,228,.92)';g.font='15px "Fragment Mono", monospace';g.fillText('Höhe '+Math.max(0,Math.round((hill(st.x)-30-st.y)*3))+' m   Wind '+Math.round(wind(st.y))+' km/h',16,26);
}
function loop(t){var dt=Math.min(.05,(t-last)/1000||0);last=t;step(dt);draw();raf=requestAnimationFrame(loop);}
function on(e){if(e)e.preventDefault();heat=true;if(st.state==='end')return;}
function off(){heat=false;}
burnBtn.addEventListener('pointerdown',on);addEventListener('pointerup',off);addEventListener('pointercancel',off);burnBtn.addEventListener('contextmenu',function(e){e.preventDefault();});
addEventListener('keydown',function(e){if(e.code==='Space'&&document.activeElement.tagName!=='A'){e.preventDefault();on();}});addEventListener('keyup',function(e){if(e.code==='Space')off();});
again.addEventListener('click',reset);
reset();raf=requestAnimationFrame(loop);
})();