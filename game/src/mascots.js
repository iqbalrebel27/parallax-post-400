// PARALLAX POST — 18 postmaster mascots, a different silhouette per world.
// Poses: search (magnifier up), celebrate (arms up + stars), hurt (X eyes,
// wobble), hint (pointing + lightbulb). Drawn feet-at-(0,0), ~64px tall.
'use strict';
var PP = window.PP;

PP.MASCOTS = [
 {id:'crab',     name:'CAPTAIN CLAW', body:'#e05260', belly:'#ffb3ab', ears:'claws'},
 {id:'owl',      name:'PROF. HOOT',   body:'#8a6aa8', belly:'#f2e3c9', ears:'horns'},
 {id:'fox',      name:'FENN POST',    body:'#f28c3b', belly:'#fff4e0', ears:'pointy'},
 {id:'penguin',  name:'PIP PARCEL',   body:'#3d3d5c', belly:'#ffffff', ears:'none'},
 {id:'turtle',   name:'OLD SLOWPOST', body:'#3e9e5c', belly:'#f2e3c9', ears:'shell'},
 {id:'frog',     name:'FERN HOPPER',  body:'#5da24a', belly:'#e8f7d8', ears:'eyestalks'},
 {id:'cat',      name:'MISO MAIL',    body:'#f2a65a', belly:'#fff4e0', ears:'pointy'},
 {id:'bee',      name:'BUZZY BEE',    body:'#f2c94c', belly:'#fff3b0', ears:'wings'},
 {id:'rabbit',   name:'CLOVER POST',  body:'#f2d8e8', belly:'#ffffff', ears:'long'},
 {id:'dragon',   name:'EMBER DRAKE',  body:'#c0392b', belly:'#f7d08a', ears:'dragonwings'},
 {id:'owl2',     name:'DR. MOONWING', body:'#3d5a80', belly:'#d8ecff', ears:'round'},
 {id:'panda',    name:'BAO STAMP',    body:'#ffffff', belly:'#ffffff', ears:'rounddark'},
 {id:'koala',    name:'EUKA POST',    body:'#9aa8b8', belly:'#e8eef4', ears:'fluffy'},
 {id:'hedgehog', name:'BRAMBLE',      body:'#8a6a4a', belly:'#f2e3c9', ears:'spikes'},
 {id:'deer',     name:'AUTUMN ANTLER',body:'#c98a5a', belly:'#f7ead2', ears:'antlers'},
 {id:'octopus',  name:'INKY EIGHT',   body:'#7a5af8', belly:'#d8ccff', ears:'tentacles'},
 {id:'flamingo', name:'FIFI POST',    body:'#f27ab0', belly:'#ffe0ec', ears:'crest'},
 {id:'meerkat',  name:'MILO LOOKOUT', body:'#d9a85c', belly:'#fff4e0', ears:'meerkat'},
];
PP.MASCOT_BY_ID = {};
PP.MASCOTS.forEach(function(m){ PP.MASCOT_BY_ID[m.id] = m; });

PP.drawMascot = function(g, mascot, x, y, s, pose){
  var m = mascot, hurt = pose === 'hurt', cel = pose === 'celebrate';
  g.save(); g.translate(x, y); g.scale(s, s);
  if(hurt) g.rotate(-0.07);
  PP.ell(g, 2, 3, 27, 6); g.fillStyle = 'rgba(30,25,55,.22)'; g.fill();
  PP.ell(g, 0, 2, 21, 4.4); g.fillStyle = 'rgba(24,18,48,.4)'; g.fill();
  g.shadowColor='rgba(28,20,56,.45)'; g.shadowBlur=6;
  g.shadowOffsetX=3; g.shadowOffsetY=4;
  // behind-body silhouettes first
  if(m.ears === 'dragonwings' || m.ears === 'wings'){
    [-1,1].forEach(function(sd){
      PP.poly(g,[sd*14,-40,sd*38,-58,sd*34,-34,sd*40,-26,sd*16,-24]);
      PP.fillStroke(g, m.ears==='wings' ? 'rgba(189,232,245,.85)' : PP.shade(m.body,-25),
        'rgba(40,30,60,.45)'); });
  }
  if(m.ears === 'shell'){ PP.ell(g,0,-26,27,24);
    PP.fillStroke(g, PP.shade(m.body,-22), 'rgba(40,30,60,.5)');
    g.strokeStyle='rgba(30,80,50,.55)'; g.lineWidth=2.4;
    PP.ell(g,0,-27,16,13); g.stroke(); }
  if(m.ears === 'spikes'){
    for(var i=0;i<9;i++){ var a=Math.PI*(0.95+i*0.14);
      PP.tri(g, Math.cos(a)*20,-30+Math.sin(a)*20,
        Math.cos(a)*33,-30+Math.sin(a)*33,
        Math.cos(a+0.13)*20,-30+Math.sin(a+0.13)*20);
      PP.fillStroke(g, PP.shade(m.body,-28), 'rgba(40,30,60,.4)'); } }
  if(m.id === 'fox'){
    PP.ell(g, 27, -16, 19, 11); PP.fillStroke(g, m.body, 'rgba(40,30,60,.45)');
    PP.ell(g, 40, -19, 9, 7); PP.fillStroke(g, '#ffffff','rgba(40,30,60,.35)');
    PP.tri(g,-19,-34,-30,-26,-18,-20); PP.fillStroke(g,m.body,'rgba(40,30,60,.45)');
    PP.tri(g,19,-34,30,-26,18,-20); PP.fillStroke(g,m.body,'rgba(40,30,60,.45)'); }
  if(m.id === 'cat'){
    g.strokeStyle=m.body; g.lineWidth=7; g.lineCap='round'; g.beginPath();
    g.moveTo(16,-10); g.quadraticCurveTo(34,-14,32,-34); g.stroke();
    PP.circ(g,32,-37,5); PP.fillStroke(g,PP.shade(m.body,-20),'rgba(40,30,60,.4)'); }
  // body
  var bw = m.id==='penguin' ? 19 : m.id==='octopus' ? 23 : 20;
  PP.ell(g, 0, -26, bw, 25);
  PP.fillStroke(g, PP.grad(g,0,-51,0,PP.shade(m.body, m.id==='panda'?0:28), m.body),
    'rgba(40,30,60,.5)');
  PP.ell(g, 0, -18, bw*0.62, 15); PP.fillStroke(g, m.belly);
  g.shadowBlur=0; g.shadowOffsetX=0; g.shadowOffsetY=0;
  // key-light highlight + belly shading so the mascot is modelled, not flat
  var mSheen=g.createRadialGradient(-8,-44,2,-8,-44,26);
  mSheen.addColorStop(0,'rgba(255,255,255,.34)'); mSheen.addColorStop(1,'rgba(255,255,255,0)');
  g.fillStyle=mSheen; PP.ell(g,-8,-40,13,17); g.fill();
  g.strokeStyle='rgba(40,30,60,.20)'; g.lineWidth=2.2; g.beginPath();
  g.ellipse(0,-18,bw*0.62,15,0,0.25*Math.PI,0.75*Math.PI); g.stroke();
  if(m.id === 'bee'){ g.save(); PP.ell(g,0,-26,bw,25); g.clip();
    g.fillStyle = '#3d3d5c'; g.fillRect(-bw,-38,bw*2,8); g.fillRect(-bw,-22,bw*2,8);
    g.restore(); PP.ell(g,0,-18,bw*0.62,15); PP.fillStroke(g,'rgba(255,243,176,.85)'); }
  if(m.id === 'octopus'){ g.fillStyle = m.body;
    for(var t=-3;t<=3;t++){ PP.ell(g, t*7, -3, 5, 7); g.fill(); } }
  if(m.id === 'crab'){ [-1,1].forEach(function(sd){
      PP.circ(g, sd*27, -42, 11); PP.fillStroke(g, m.body, 'rgba(40,30,60,.5)');
      PP.tri(g, sd*27,-53, sd*38,-60, sd*34,-44); PP.fillStroke(g, m.belly, 'rgba(40,30,60,.4)');
      g.strokeStyle = PP.shade(m.body,-30); g.lineWidth=4; g.lineCap='round';
      [-14,-6].forEach(function(yy){ g.beginPath(); g.moveTo(sd*17,yy);
        g.lineTo(sd*29,yy+5); g.stroke(); }); }); }
  // ears / headgear silhouettes
  if(m.ears === 'pointy'){ [-1,1].forEach(function(sd){
      PP.tri(g, sd*15,-48, sd*(m.id==='fox'?22:18),m.id==='fox'?-74:-64, sd*4,-55);
      PP.fillStroke(g, m.body, 'rgba(40,30,60,.5)');
      PP.tri(g, sd*13,-52, sd*16,-62, sd*7,-54); PP.fillStroke(g, '#f2a8c0'); }); }
  if(m.ears === 'horns'){ [-1,1].forEach(function(sd){
      PP.tri(g, sd*16,-46, sd*22,-64, sd*5,-54);
      PP.fillStroke(g, PP.shade(m.body,-22), 'rgba(40,30,60,.5)'); }); }
  if(m.ears === 'long'){ [-1,1].forEach(function(sd){
      g.save(); g.translate(sd*9,-52); g.rotate(sd*0.16);
      PP.ell(g,0,-16,6,19); PP.fillStroke(g, m.body, 'rgba(40,30,60,.5)');
      PP.ell(g,0,-16,3,13); PP.fillStroke(g, '#f2a8c0'); g.restore(); }); }
  if(m.ears === 'antlers'){ g.strokeStyle='#8a5a2e'; g.lineWidth=4; g.lineCap='round';
    [-1,1].forEach(function(sd){ g.beginPath(); g.moveTo(sd*10,-50);
      g.quadraticCurveTo(sd*18,-64,sd*15,-74); g.stroke();
      g.beginPath(); g.moveTo(sd*15,-62); g.lineTo(sd*24,-66);
      g.moveTo(sd*14,-70); g.lineTo(sd*22,-76); g.stroke(); }); }
  if(m.ears === 'rounddark' || m.ears === 'fluffy' || m.ears === 'round'){
    [-1,1].forEach(function(sd){ PP.circ(g, sd*17, -48, m.ears==='fluffy'?10:8);
      PP.fillStroke(g, m.ears==='rounddark' ? '#3d3d5c' : PP.shade(m.body,-12),
        'rgba(40,30,60,.5)'); }); }
  if(m.ears === 'eyestalks'){ [-1,1].forEach(function(sd){
      g.strokeStyle=m.body; g.lineWidth=5; g.beginPath();
      g.moveTo(sd*9,-48); g.lineTo(sd*12,-60); g.stroke();
      PP.circ(g, sd*12, -63, 7); PP.fillStroke(g, '#ffffff', 'rgba(40,30,60,.5)'); }); }
  if(m.id === 'dragon'){ [-1,1].forEach(function(sd){
      PP.tri(g, sd*10,-50, sd*16,-66, sd*3,-55);
      PP.fillStroke(g, '#f2c94c', 'rgba(40,30,60,.45)'); }); }
  if(m.id === 'penguin'){ PP.tri(g,-6,-40,6,-40,0,-33); PP.fillStroke(g,'#f28c3b'); }
  if(m.id === 'deer' || m.id === 'koala'){ PP.ell(g,0,-40,6,4.4);
    PP.fillStroke(g,'#3d3d5c'); }
  if(m.id === 'panda'){ [-1,1].forEach(function(sd){
      PP.ell(g, sd*8, -42, 6, 8); PP.fillStroke(g, '#3d3d5c'); });
    g.strokeStyle='#5da24a'; g.lineWidth=6; g.lineCap='round'; g.beginPath();
    g.moveTo(30,-4); g.lineTo(36,-58); g.stroke();
    PP.ell(g,44,-52,11,4.6); PP.fillStroke(g,'#5da24a','rgba(40,30,60,.35)');
    PP.ell(g,28,-64,10,4.2); PP.fillStroke(g,'#7fbf6e','rgba(40,30,60,.35)'); }
  if(m.id === 'owl2'){ // mortarboard + spectacles: the professor silhouette
    PP.poly(g,[-24,-56,0,-66,24,-56,0,-46]); PP.fillStroke(g,'#2a2a44','rgba(40,30,60,.55)');
    PP.rr(g,-11,-56,22,9,3); PP.fillStroke(g,'#3d3d5c');
    g.strokeStyle='#f2c94c'; g.lineWidth=3; g.beginPath();
    g.moveTo(22,-57); g.lineTo(22,-42); g.stroke();
    PP.circ(g,22,-39,3.6); PP.fillStroke(g,'#f2c94c');
    g.strokeStyle='rgba(255,248,230,.9)'; g.lineWidth=2.2;
    PP.circ(g,-8,-42,7.5); g.stroke(); PP.circ(g,8,-42,7.5); g.stroke();
    g.beginPath(); g.moveTo(-1,-42); g.lineTo(1,-42); g.stroke(); }
  if(m.id === 'flamingo'){ // feather crest + long curved beak + one leg
    [-14,-5,4].forEach(function(x,i){ PP.ell(g,x,-58-i*3,5,13);
      PP.fillStroke(g, PP.shade(m.body,-18), 'rgba(40,30,60,.45)'); });
    PP.poly(g,[10,-44,34,-36,11,-31]); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.5)');
    PP.poly(g,[26,-39,34,-36,25,-33]); PP.fillStroke(g,'#22223a');
    g.strokeStyle=PP.shade(m.body,-30); g.lineWidth=4; g.lineCap='round'; g.beginPath();
    g.moveTo(14,-8); g.lineTo(22,2); g.lineTo(14,4); g.stroke(); }
  if(m.id === 'meerkat'){ // small round ears, dark eye patches, upright tail
    [-1,1].forEach(function(sd){ PP.circ(g, sd*16, -50, 6);
      PP.fillStroke(g, PP.shade(m.body,-25), 'rgba(40,30,60,.5)');
      PP.ell(g, sd*8, -42, 6.5, 5); PP.fillStroke(g,'rgba(90,60,30,.55)'); });
    g.strokeStyle=PP.shade(m.body,-25); g.lineWidth=6; g.lineCap='round'; g.beginPath();
    g.moveTo(18,-12); g.quadraticCurveTo(36,-18,34,-42); g.stroke();
    PP.circ(g,34,-45,4.6); PP.fillStroke(g,'#5d3418'); }
  // face
  var ey = m.ears==='eyestalks' ? -63 : -42, ex = m.ears==='eyestalks' ? 12 : 8;
  [-1,1].forEach(function(sd){
    if(hurt){ g.strokeStyle='#22223a'; g.lineWidth=2.6; g.lineCap='round';
      g.beginPath(); g.moveTo(sd*ex-3.4,ey-3.4); g.lineTo(sd*ex+3.4,ey+3.4);
      g.moveTo(sd*ex+3.4,ey-3.4); g.lineTo(sd*ex-3.4,ey+3.4); g.stroke(); }
    else if(cel){ g.strokeStyle='#22223a'; g.lineWidth=2.6; g.lineCap='round';
      g.beginPath(); g.arc(sd*ex, ey+1, 4, Math.PI*1.1, Math.PI*1.9); g.stroke(); }
    else { PP.circ(g, sd*ex, ey, 3.6); PP.fillStroke(g,'#22223a');
      PP.circ(g, sd*ex+1.2, ey-1.2, 1.3); PP.fillStroke(g,'#ffffff'); }
  });
  if(m.id !== 'penguin' && m.id !== 'deer' && m.id !== 'koala'){
    g.strokeStyle='#7a3a4a'; g.lineWidth=2.4; g.lineCap='round'; g.beginPath();
    if(hurt) g.arc(0,-26,6,Math.PI*1.15,Math.PI*1.85);
    else if(cel) g.arc(0,-34,7,Math.PI*0.1,Math.PI*0.9);
    else g.arc(0,-35,6,Math.PI*0.15,Math.PI*0.85);
    g.stroke();
  }
  g.fillStyle='rgba(242,122,176,.55)';
  PP.circ(g,-14,-34,4); PP.circ(g,14,-34,4); g.fill();
  // arms by pose + mail satchel (the postmaster uniform)
  g.strokeStyle = PP.shade(m.body,-18); g.lineWidth=7; g.lineCap='round';
  if(cel){ g.beginPath(); g.moveTo(-16,-32); g.lineTo(-30,-52);
           g.moveTo(16,-32); g.lineTo(30,-52); g.stroke(); }
  else if(pose === 'hint'){ g.beginPath(); g.moveTo(-16,-30); g.lineTo(-26,-16);
           g.moveTo(16,-32); g.lineTo(34,-44); g.stroke(); }
  else if(pose === 'search'){ g.beginPath(); g.moveTo(-16,-30); g.lineTo(-27,-18);
           g.moveTo(16,-32); g.lineTo(30,-40); g.stroke(); }
  else { g.beginPath(); g.moveTo(-16,-30); g.lineTo(-28,-20);
         g.moveTo(16,-30); g.lineTo(28,-20); g.stroke(); }
  PP.rr(g,-13,-24,26,17,4); PP.fillStroke(g,'#a9713f','rgba(40,30,60,.55)');
  PP.poly(g,[-13,-24,13,-24,0,-14]); PP.fillStroke(g,'#c98a4b','rgba(40,30,60,.45)');
  PP.circ(g,0,-19,3.6); PP.fillStroke(g,'#e05260','rgba(40,30,60,.4)');
  // pose props
  if(pose === 'search'){
    PP.circ(g, 38, -48, 11); g.strokeStyle='#3d3d5c'; g.lineWidth=4; g.stroke();
    g.fillStyle='rgba(189,232,245,.45)'; PP.circ(g,38,-48,10); g.fill();
    g.strokeStyle='#6e4525'; g.lineWidth=5; g.beginPath();
    g.moveTo(31,-40); g.lineTo(24,-32); g.stroke(); }
  if(pose === 'hint'){
    PP.circ(g, 40, -56, 9); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.45)');
    g.strokeStyle='rgba(242,201,76,.9)'; g.lineWidth=3;
    for(var r=0;r<6;r++){ var a2=r*Math.PI/3;
      g.beginPath(); g.moveTo(40+Math.cos(a2)*12,-56+Math.sin(a2)*12);
      g.lineTo(40+Math.cos(a2)*16,-56+Math.sin(a2)*16); g.stroke(); } }
  if(cel){ g.fillStyle='#f2c94c';
    [[-34,-62],[0,-72],[34,-62]].forEach(function(q){
      PP.starPath(g,q[0],q[1],7,5,0.5); g.fill(); }); }
  if(hurt){ g.strokeStyle='#7a5af8'; g.lineWidth=3;
    g.beginPath(); g.arc(0,-66,10,0.4,5.2); g.stroke();
    PP.starPath(g,12,-72,5,5,0.5); PP.fillStroke(g,'#7a5af8'); }
  g.restore();
};
