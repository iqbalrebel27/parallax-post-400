// PARALLAX POST — 124 prop families. Each entry is a distinct silhouette:
// kind painters branch on variant v (roof, sails, ears, appendages), and
// verify.mjs hashes the alpha channel of every prop to prove uniqueness.
// A prop's label is locked to its catalogue name — labels can never stray.
'use strict';
var PP = window.PP;

// [id, label, painter kind, variant, main colour, accent colour]
PP.PROPS = [
 ['sailboat','SAILBOAT','boat',0,'#e05260','#fff4e0'],['lighthouse','LIGHTHOUSE','lighthouse',0,'#e05260','#ffffff'],
 ['anchor','ANCHOR','anchor',0,'#2f6db3','#98c1d9'],['shell','SHELL','shell',0,'#f2a8c0','#fff0f4'],
 ['crab','CRAB','crab',0,'#e05260','#ffb3ab'],['fish','FISH','fish',0,'#3aa7c9','#bde8f5'],
 ['barrel','BARREL','barrel',0,'#a9713f','#6e4525'],['lantern','LANTERN','lantern',0,'#f2a65a','#ffe9b8'],
 ['kite','KITE','kite',0,'#7a5af8','#f2c94c'],['signpost','SIGNPOST','sign',0,'#a9713f','#f7d08a'],
 ['crate','CRATE','crate',0,'#c98a4b','#8a5a2e'],['wheel','WHEEL','wheel',0,'#8a5a2e','#f2c94c'],
 ['gull','GULL','bird',0,'#ffffff','#f2a65a'],['buoy','BUOY','buoy',0,'#e05260','#ffffff'],
 ['compass','COMPASS','compass',0,'#f2c94c','#3d5a80'],['pine','PINE','pine',0,'#2f7d4c','#7a4a2e'],
 ['cabin','CABIN','house',0,'#b86a45','#6e3a2a'],['mushroom','MUSHROOM','mushroom',0,'#e05260','#fff4e0'],
 ['tent','TENT','tent',0,'#3d8b7a','#f2c94c'],['stump','STUMP','stump',0,'#a9713f','#d9b380'],
 ['fern','FERN','fern',0,'#3e9e5c','#b8e6a8'],['acorn','ACORN','acorn',0,'#c98a4b','#6e4525'],
 ['owlpost','OWL POST','owl',0,'#8a6aa8','#f2c94c'],['flower','FLOWER','flower',0,'#f27ab0','#ffe45e'],
 ['rock','ROCK','rock',0,'#7f9cc4','#4a6a9e'],['torch','TORCH','torch',0,'#f28c3b','#ffe45e'],
 ['beehive','BEEHIVE','beehive',0,'#f2c94c','#c98a2e'],['cactus','CACTUS','cactus',0,'#3e9e5c','#f27ab0'],
 ['camel','CAMEL','beast',0,'#d9a85c','#a9713f'],['dome','DOME','dome',0,'#3aa7c9','#f2e3c9'],
 ['teapot','TEAPOT','teapot',0,'#c95d8a','#ffe0ec'],['rug','RUG','rug',0,'#c0392b','#f2c94c'],
 ['jar','JAR','jar',0,'#b85c38','#f2d492'],['palm','PALM','tree',2,'#3e9e5c','#a9713f'],
 ['sunstone','SUNSTONE','sunstone',0,'#f28c3b','#ffe45e'],['scarab','SCARAB','beetle',1,'#2a9d8f','#f2c94c'],
 ['umbrella','UMBRELLA','umbrella',0,'#e05260','#ffffff'],['hourglass','HOURGLASS','hourglass',0,'#c98a4b','#f7d08a'],
 ['snowman','SNOWMAN','snowman',0,'#ffffff','#e05260'],['sled','SLED','sled',0,'#c0392b','#a9713f'],
 ['bell','BELL','bell',0,'#f2c94c','#c98a2e'],['skate','SKATE','skate',0,'#3aa7c9','#ffffff'],
 ['igloo','IGLOO','igloo',0,'#e8f4fc','#a9c8e4'],['mug','MUG','mug',0,'#e05260','#fff4e0'],
 ['star','STAR','star',0,'#ffe45e','#f28c3b'],['gift','GIFT','gift',0,'#7a5af8','#f2c94c'],
 ['candle','CANDLE','candle',0,'#fff4e0','#f28c3b'],['coral','CORAL','coral',0,'#f27a6a','#ffb3ab'],
 ['turtle','TURTLE','turtle',0,'#3e9e5c','#b8e6a8'],['pearl','PEARL','pearl',0,'#f6e8f0','#c9a8d8'],
 ['starfish','STARFISH','starfish',0,'#f28c3b','#ffd8a8'],['boat','ROWBOAT','boat',1,'#3d8b7a','#f2d492'],
 ['kelp','KELP','kelp',0,'#2f7d5c','#8fd9a8'],['bottle','BOTTLE','bottle',0,'#3aa7c9','#bde8f5'],
 ['submarine','SUBMARINE','submarine',0,'#f2c94c','#3d5a80'],['toadstool','TOADSTOOL','mushroom',1,'#7a5af8','#e8e0ff'],
 ['snail','SNAIL','snail',0,'#f2a65a','#c95d8a'],['pond','POND','pond',0,'#5ec8e6','#bde8f5'],
 ['beetle','BEETLE','beetle',0,'#5d4a8a','#a88fd9'],['butterfly','BUTTERFLY','butterfly',0,'#f27ab0','#7a5af8'],
 ['balloon','BALLOON','balloon',0,'#e05260','#f2c94c'],['cloud','CLOUD','cloud',0,'#ffffff','#cfe4f5'],
 ['telescope','TELESCOPE','telescope',0,'#c98a2e','#3d5a80'],['windmill','WINDMILL','windmill',0,'#f2e3c9','#c0392b'],
 ['flag','FLAG','flag',0,'#3aa7c9','#ffffff'],['rocket','ROCKET','rocket',0,'#e8ecf4','#e05260'],
 ['bird','SONGBIRD','bird',1,'#3aa7c9','#ffe45e'],['tower','TOWER','tower',0,'#9a86c9','#5d4a8a'],
 ['rainbow','RAINBOW','rainbow',0,'#e05260','#3aa7c9'],['clock','CLOCK','clock',0,'#f2e3c9','#3d3d5c'],
 ['gear','GEAR','gear',0,'#c98a2e','#8a5a2e'],['lamp','LAMP','lamp',0,'#3d5a80','#ffe9b8'],
 ['key','KEY','key',0,'#f2c94c','#c98a2e'],['house','HOUSE','house',1,'#f2d492','#c0392b'],
 ['car','CAR','car',0,'#e05260','#bde8f5'],['book','BOOK','book',0,'#3d8b7a','#f2e3c9'],
 ['drum','DRUM','drum',0,'#c0392b','#f2e3c9'],['train','TRAIN','train',0,'#3d5a80','#e05260'],
 ['sakura','SAKURA','tree',1,'#f2a8c0','#6e4525'],['pagoda','PAGODA','pagoda',0,'#c0392b','#3d3d5c'],
 ['bridge','BRIDGE','bridge',0,'#c0392b','#8a2a20'],['koi','KOI','fish',1,'#f28c3b','#ffffff'],
 ['bamboo','BAMBOO','bamboo',0,'#5da24a','#b8e6a8'],['fan','FAN','fan',0,'#f27ab0','#f2c94c'],
 ['fountain','FOUNTAIN','fountain',0,'#7fa8d9','#5ec8e6'],['volcano','VOLCANO','volcano',0,'#6e4a3a','#f28c3b'],
 ['anvil','ANVIL','anvil',0,'#5d7ba8','#a8c4e8'],['hammer','HAMMER','hammer',0,'#86a8d9','#a9713f'],
 ['crystal','CRYSTAL','crystal',0,'#a88fd9','#e8e0ff'],['gate','GATE','gate',0,'#c0392b','#f2c94c'],
 ['moon','MOON','moon',0,'#f4f0d8','#d9c98a'],['globe','GLOBE','globe',0,'#3aa7c9','#5da24a'],
 ['castle','CASTLE','castle',0,'#a9bdf0','#7a5af8'],['cupcake','CUPCAKE','cupcake',0,'#f27ab0','#fff0f4'],
 ['lollipop','LOLLIPOP','lollipop',0,'#e05260','#ffffff'],['ferris','FERRIS','ferris',0,'#f27ab0','#f2c94c'],
 ['crown','CROWN','crown',0,'#f2c94c','#e05260'],['hat','TOP HAT','hat',0,'#3d3d5c','#e05260'],
 ['well','WELL','well',0,'#84a3cc','#6e4525'],['gem','GEM','gem',0,'#3ad9c9','#d8fff8'],
 ['cave','CAVE','cave',0,'#5d4a6a','#2a1f3a'],['apple','APPLE TREE','tree',0,'#3e9e5c','#e05260'],
 ['pumpkin','PUMPKIN','pumpkin',0,'#f28c3b','#3e7d4c'],['tree','OAK','tree',3,'#e08a3b','#6e4525'],
 ['barn','BARN','house',2,'#c0392b','#ffffff'],['scarecrow','SCARECROW','scarecrow',0,'#f2c94c','#3d5a80'],
 ['jug','JUG','jar',1,'#3d8b7a','#f2e3c9'],['cart','CART','cart',0,'#a9713f','#f2c94c'],
 ['guitar','GUITAR','guitar',0,'#c98a4b','#6e4525'],['camera','CAMERA','camera',0,'#3d3d5c','#bde8f5'],
 ['violin','VIOLIN','guitar',1,'#a85a2e','#5d3418'],['statue','STATUE','statue',0,'#aec2e8','#6a86b8'],
 ['airship','AIRSHIP','airship',0,'#e05260','#f2c94c'],['peacock','PEACOCK','peacock',0,'#2a9d8f','#3aa7c9'],
 ['elephant','ELEPHANT','elephant',0,'#8fa8e0','#f2a8c0'],['carousel','CAROUSEL','carousel',0,'#f27ab0','#ffe45e'],
 ['pyramid','PYRAMID','pyramid',0,'#e8c87a','#c98a45'],['waterfall','WATERFALL','waterfall',0,'#5ec8e6','#ffffff'],
 ['greenhouse','GREENHOUSE','greenhouse',0,'#bde8d8','#3e9e5c'],['iceberg','ICEBERG','iceberg',0,'#e8f4fc','#7ab8e8'],
 ['totem','TOTEM','totem',0,'#c95d3b','#3aa7c9'],['piano','PIANO','piano',0,'#3d3d5c','#ffffff'],
 ['flamingo','FLAMINGO','flamingo',0,'#f27ab0','#e05260'],['saxophone','SAXOPHONE','saxophone',0,'#f2c94c','#c98a2e'],
];
PP.PROP_BY_ID = {};
PP.PROPS.forEach(function(p){ PP.PROP_BY_ID[p[0]] = {id:p[0], name:p[1], kind:p[2], v:p[3], c1:p[4], c2:p[5]}; });

// ---- tiny drawing helpers (shared with mascots/render via PP) ----
PP.rr = function(g,x,y,w,h,r){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r);
  g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); };
PP.circ = function(g,x,y,r){ g.beginPath(); g.arc(x,y,r,0,6.2832); };
PP.ell = function(g,x,y,rx,ry){ g.beginPath(); g.ellipse(x,y,rx,ry,0,0,6.2832); };
PP.tri = function(g,x1,y1,x2,y2,x3,y3){ g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.lineTo(x3,y3); g.closePath(); };
PP.poly = function(g,pts){ g.beginPath(); g.moveTo(pts[0],pts[1]);
  for(var i=2;i<pts.length;i+=2) g.lineTo(pts[i],pts[i+1]); g.closePath(); };
PP.fillStroke = function(g,fill,stroke,lw){ g.fillStyle=fill; g.fill();
  if(stroke){ g.strokeStyle=stroke; g.lineWidth=lw||2; g.stroke(); } };
PP.shade = function(hex,amt){ var n=parseInt(hex.slice(1),16);
  var r=Math.max(0,Math.min(255,(n>>16)+amt)), gg=Math.max(0,Math.min(255,((n>>8)&255)+amt)),
      b=Math.max(0,Math.min(255,(n&255)+amt));
  return 'rgb('+r+','+gg+','+b+')'; };
PP.grad = function(g,x,y0,y1,c1,c2){ var gr=g.createLinearGradient(x,y0,x,y1);
  gr.addColorStop(0,c1); gr.addColorStop(1,c2); return gr; };
PP.starPath = function(g,x,y,r,points,inner){ g.beginPath();
  for(var i=0;i<points*2;i++){ var a=-Math.PI/2+i*Math.PI/points, rad=i%2?r*inner:r;
    var px=x+Math.cos(a)*rad, py=y+Math.sin(a)*rad; i?g.lineTo(px,py):g.moveTo(px,py); }
  g.closePath(); };
PP.heartPath = function(g,x,y,s){ g.beginPath(); g.moveTo(x,y+s*0.9);
  g.bezierCurveTo(x-s*1.4,y, x-s*0.7,y-s*1.1, x,y-s*0.35);
  g.bezierCurveTo(x+s*0.7,y-s*1.1, x+s*1.4,y, x,y+s*0.9); g.closePath(); };
PP.glyphBadge = function(g,x,y,s,kind){
  g.save(); PP.circ(g,x,y,7*s); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.55)',1.4*s);
  g.fillStyle='#e05260';
  if(kind===0){ PP.starPath(g,x,y,4.6*s,5,0.5); g.fill(); }
  else if(kind===1){ PP.heartPath(g,x,y+1*s,3.6*s); g.fill(); }
  else if(kind===2){ PP.poly(g,[x,y-4.6*s,x+4*s,y,x,y+4.6*s,x-4*s,y]); g.fill(); }
  else { PP.circ(g,x,y,3.4*s); g.fill(); }
  g.restore(); };

// ---- prop painters: drawn feet-at-(0,0), roughly 56 wide x 64 tall ----
PP.PAINTERS = {
boat:function(g,p,o){ var A=o.c1,B=o.c2;
  PP.poly(g,[-26,-14,26,-14,18,0,-18,0]); PP.fillStroke(g,PP.grad(g,0,-14,0,A,PP.shade(A,-40)),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=2; g.beginPath(); g.moveTo(-22,-8); g.lineTo(22,-8); g.stroke();
  if(p.v===0){ g.strokeStyle='#6e4525'; g.lineWidth=3; g.beginPath(); g.moveTo(0,-14); g.lineTo(0,-58); g.stroke();
    PP.tri(g,2,-57,2,-18,24,-18); PP.fillStroke(g,B,'rgba(40,30,60,.45)');
    PP.tri(g,-2,-52,-2,-18,-18,-18); PP.fillStroke(g,PP.shade(B,-18),'rgba(40,30,60,.45)');
    if(o.detail){ PP.tri(g,0,-58,13,-54,0,-50); PP.fillStroke(g,'#e05260'); } }
  else { g.strokeStyle='#6e4525'; g.lineWidth=3; g.beginPath();
    g.moveTo(-14,-14); g.lineTo(-30,-30); g.moveTo(14,-14); g.lineTo(30,-30); g.stroke();
    PP.rr(g,-16,-26,32,9,3); PP.fillStroke(g,B,'rgba(40,30,60,.45)');
    PP.circ(g,0,-32,6); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)'); } },
lighthouse:function(g,p,o){ PP.poly(g,[-13,0,-9,-52,9,-52,13,0]); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.5)');
  g.save(); PP.poly(g,[-13,0,-9,-52,9,-52,13,0]); g.clip(); g.fillStyle=o.c1;
  g.fillRect(-14,-44,28,10); g.fillRect(-14,-26,28,10); g.fillRect(-14,-9,28,9); g.restore();
  PP.rr(g,-11,-62,22,11,3); PP.fillStroke(g,'#3d3d5c'); PP.circ(g,0,-56,4.5); PP.fillStroke(g,'#ffe45e');
  PP.tri(g,-13,-62,13,-62,0,-72); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  if(o.detail){ g.fillStyle='rgba(255,228,94,.35)'; PP.tri(g,10,-56,34,-66,34,-46); g.fill(); } },
anchor:function(g,p,o){ g.strokeStyle=o.c1; g.lineWidth=6; g.lineCap='round';
  g.beginPath(); g.moveTo(0,-52); g.lineTo(0,-6); g.stroke();
  g.beginPath(); g.moveTo(-16,-42); g.lineTo(16,-42); g.stroke();
  g.beginPath(); g.arc(0,-16,17,0.25*Math.PI,0.75*Math.PI); g.stroke();
  PP.circ(g,0,-58,7); g.strokeStyle=o.c1; g.lineWidth=4; g.stroke();
  PP.tri(g,-20,-14,-8,-20,-12,-4); PP.fillStroke(g,o.c1);
  PP.tri(g,20,-14,8,-20,12,-4); PP.fillStroke(g,o.c1);
  if(o.detail){ g.strokeStyle=o.c2; g.lineWidth=2.5; g.beginPath();
    g.moveTo(6,-60); g.quadraticCurveTo(20,-48,14,-34); g.stroke(); } },
shell:function(g,p,o){ for(var i=-2;i<=2;i++){ g.save(); g.translate(0,0); g.rotate(i*0.34);
    PP.ell(g,0,-24,11,25); PP.fillStroke(g,i%2?o.c2:o.c1,'rgba(40,30,60,.35)'); g.restore(); }
  PP.ell(g,0,-4,15,7); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.4)');
  if(o.detail){ PP.circ(g,0,-14,6); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.3)'); } },
crab:function(g,p,o){ g.strokeStyle=PP.shade(o.c1,-30); g.lineWidth=4; g.lineCap='round';
  [-1,1].forEach(function(s){ for(var i=0;i<3;i++){ g.beginPath();
    g.moveTo(s*14,-12-i*4); g.lineTo(s*27,-6-i*7); g.lineTo(s*31,-1-i*2); g.stroke(); }
    PP.circ(g,s*24,-34,10); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
    PP.tri(g,s*24,-44,s*33,-50,s*30,-36); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)'); });
  PP.ell(g,0,-18,21,14); PP.fillStroke(g,PP.grad(g,0,-32,0,o.c2,o.c1),'rgba(40,30,60,.5)');
  [-7,7].forEach(function(x){ g.strokeStyle='#3d3d5c'; g.lineWidth=2.5;
    g.beginPath(); g.moveTo(x,-30); g.lineTo(x,-40); g.stroke();
    PP.circ(g,x,-42,4); PP.fillStroke(g,'#ffffff'); PP.circ(g,x,-42,2); PP.fillStroke(g,'#22223a'); });
  if(o.detail){ g.strokeStyle='#7a2a33'; g.lineWidth=2; g.beginPath(); g.arc(0,-16,7,0.15*Math.PI,0.85*Math.PI); g.stroke(); } },
fish:function(g,p,o){ PP.ell(g,-2,-22,p.v?27:24,p.v?11:13); PP.fillStroke(g,PP.grad(g,0,-35,-9,o.c2,o.c1),'rgba(40,30,60,.45)');
  if(p.v){ PP.poly(g,[20,-22,38,-42,34,-22,38,-2]); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.45)');
    g.strokeStyle=PP.shade(o.c1,-35); g.lineWidth=2.6; g.lineCap='round'; g.beginPath();
    g.moveTo(-26,-18); g.quadraticCurveTo(-36,-14,-38,-6);
    g.moveTo(-25,-26); g.quadraticCurveTo(-35,-28,-39,-34); g.stroke(); }
  else { PP.tri(g,18,-22,33,-36,33,-8); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.45)'); }
  PP.tri(g,-4,-33,6,-44,10,-32); PP.fillStroke(g,PP.shade(o.c1,-15),'rgba(40,30,60,.4)');
  g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=3;
  [-12,-2,8].forEach(function(x){ g.beginPath(); g.arc(x,-22,9,-1.1,1.1); g.stroke(); });
  PP.circ(g,-16,-26,3.6); PP.fillStroke(g,'#22223a');
  if(o.detail){ PP.circ(g,-24,-18,3); PP.fillStroke(g,'rgba(255,255,255,.85)'); } },
barrel:function(g,p,o){ PP.ell(g,0,-44,17,6); PP.fillStroke(g,PP.shade(o.c1,25),'rgba(40,30,60,.5)');
  PP.poly(g,[-17,-44,17,-44,20,-22,17,0,-17,0,-20,-22]); PP.fillStroke(g,PP.grad(g,0,-44,0,o.c1,PP.shade(o.c1,-35)),'rgba(40,30,60,.5)');
  g.strokeStyle=o.c2; g.lineWidth=4; [-36,-22,-8].forEach(function(y){
    g.beginPath(); g.moveTo(-19,y); g.quadraticCurveTo(0,y+4,19,y); g.stroke(); });
  if(o.detail){ PP.starPath(g,0,-22,6,5,0.5); PP.fillStroke(g,'#f2c94c'); } },
lantern:function(g,p,o){ g.strokeStyle='#3d3d5c'; g.lineWidth=3;
  g.beginPath(); g.moveTo(0,-66); g.lineTo(0,-56); g.stroke(); PP.circ(g,0,-68,4); g.stroke();
  PP.ell(g,0,-30,19,26); PP.fillStroke(g,PP.grad(g,0,-56,-4,o.c2,o.c1),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(122,58,32,.55)'; g.lineWidth=2;
  [-12,-6,0,6,12].forEach(function(x){ g.beginPath(); g.moveTo(x,-54);
    g.quadraticCurveTo(x*1.5,-30,x,-6); g.stroke(); });
  PP.rr(g,-10,-60,20,6,2); PP.fillStroke(g,'#3d3d5c');
  PP.rr(g,-9,-7,18,6,2); PP.fillStroke(g,'#3d3d5c');
  if(o.detail){ g.fillStyle='#e05260'; PP.rr(g,-2,-2,4,10,2); g.fill(); } },
kite:function(g,p,o){ PP.poly(g,[0,-64,22,-40,0,-14,-22,-40]); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.poly(g,[0,-64,22,-40,0,-40]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.35)');
  PP.poly(g,[0,-14,-22,-40,0,-40]); PP.fillStroke(g,PP.shade(o.c1,-30),'rgba(40,30,60,.35)');
  g.strokeStyle='rgba(40,30,60,.6)'; g.lineWidth=2; g.beginPath();
  g.moveTo(0,-14); g.quadraticCurveTo(10,-4,2,4); g.stroke();
  if(o.detail){ [-8,0,8].forEach(function(y,i){ PP.tri(g,2+i*3,y,12+i*3,y+3,3+i*3,y+6);
    PP.fillStroke(g,i%2?'#f2c94c':'#3aa7c9'); }); } },
sign:function(g,p,o){ g.fillStyle='#6e4525'; g.fillRect(-3,-56,6,56);
  PP.poly(g,[-4,-56,26,-56,32,-49,26,-42,-4,-42]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.poly(g,[4,-40,-26,-40,-32,-33,-26,-26,4,-26]); PP.fillStroke(g,PP.shade(o.c2,-25),'rgba(40,30,60,.5)');
  g.fillStyle='#6e4525'; PP.circ(g,12,-49,3.4); g.fill(); PP.circ(g,-12,-33,3.4); g.fill();
  if(o.detail){ PP.starPath(g,0,-60,6,5,0.5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)'); } },
crate:function(g,p,o){ PP.rr(g,-24,-46,48,46,3); PP.fillStroke(g,PP.grad(g,0,-46,0,o.c1,PP.shade(o.c1,-30)),'rgba(40,30,60,.55)');
  g.strokeStyle=o.c2; g.lineWidth=4; g.strokeRect(-24,-46,48,46);
  g.beginPath(); g.moveTo(-24,-46); g.lineTo(24,0); g.moveTo(24,-46); g.lineTo(-24,0); g.stroke();
  if(o.detail){ PP.circ(g,0,-23,8); PP.fillStroke(g,'#fff4e0','rgba(40,30,60,.4)');
    g.fillStyle='#c0392b'; g.font='bold 10px sans-serif'; g.textAlign='center'; g.fillText('PP',0,-19); } },
wheel:function(g,p,o){ PP.circ(g,0,-28,27); g.strokeStyle=o.c1; g.lineWidth=7; g.stroke();
  g.strokeStyle=o.c2; g.lineWidth=4;
  for(var i=0;i<6;i++){ var a=i*Math.PI/3; g.beginPath(); g.moveTo(0,-28);
    g.lineTo(Math.cos(a)*24,-28+Math.sin(a)*24); g.stroke(); }
  PP.circ(g,0,-28,7); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  if(o.detail){ PP.circ(g,0,-28,3); PP.fillStroke(g,'#e05260'); } },
bird:function(g,p,o){ PP.ell(g,0,-24,17,13); PP.fillStroke(g,PP.grad(g,0,-37,-11,'#ffffff',o.c1),'rgba(40,30,60,.45)');
  PP.circ(g,-15,-36,9); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.45)');
  PP.tri(g,-23,-36,-34,-32,-23,-29); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  PP.ell(g,4,-25,12,7); PP.fillStroke(g,PP.shade(o.c1,-20),'rgba(40,30,60,.4)');
  PP.tri(g,15,-28,30,-38,28,-18); PP.fillStroke(g,PP.shade(o.c1,-35),'rgba(40,30,60,.4)');
  PP.circ(g,-17,-38,2.2); PP.fillStroke(g,'#22223a');
  g.strokeStyle='#f28c3b'; g.lineWidth=2.5; g.beginPath();
  g.moveTo(-4,-12); g.lineTo(-4,0); g.moveTo(5,-12); g.lineTo(5,0); g.stroke();
  if(o.detail && p.v===1){ PP.tri(g,-15,-45,-8,-56,-4,-44); PP.fillStroke(g,'#e05260'); } },
buoy:function(g,p,o){ PP.poly(g,[-16,0,-11,-40,11,-40,16,0]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  g.save(); PP.poly(g,[-16,0,-11,-40,11,-40,16,0]); g.clip(); g.fillStyle=o.c1;
  g.fillRect(-17,-34,34,11); g.fillRect(-17,-14,34,11); g.restore();
  PP.circ(g,0,-48,7); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.5)');
  if(o.detail){ g.strokeStyle='rgba(255,228,94,.6)'; g.lineWidth=3;
    g.beginPath(); g.arc(0,-48,13,-0.7,0.7); g.stroke(); } },
compass:function(g,p,o){ PP.circ(g,0,-30,27); PP.fillStroke(g,o.c1,'rgba(40,30,60,.55)');
  PP.circ(g,0,-30,21); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.4)');
  PP.poly(g,[0,-49,5,-30,0,-11,-5,-30]); PP.fillStroke(g,'#e05260');
  PP.poly(g,[-19,-30,0,-35,19,-30,0,-25]); PP.fillStroke(g,o.c2);
  PP.circ(g,0,-30,4); PP.fillStroke(g,'#3d3d5c');
  if(o.detail){ PP.circ(g,0,-62,6); g.strokeStyle=o.c1; g.lineWidth=4; g.stroke(); } },
pine:function(g,p,o){ g.fillStyle='#6e4525'; g.fillRect(-4,-14,8,14);
  [[30,-8],[24,-28],[17,-46]].forEach(function(t,i){
    PP.tri(g,-t[0],t[1],t[0],t[1],0,t[1]-26);
    PP.fillStroke(g,PP.shade(o.c1,i*22),'rgba(40,30,60,.4)'); });
  if(o.detail){ PP.starPath(g,0,-74,7,5,0.5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)');
    g.fillStyle='#e05260'; [[-14,-20],[12,-34],[-8,-48]].forEach(function(q){
      PP.circ(g,q[0],q[1],3.4); g.fill(); }); } },
house:function(g,p,o){ var w=p.v===2?30:24, h=p.v===0?30:34;
  PP.rr(g,-w,-h,w*2,h,2); PP.fillStroke(g,PP.grad(g,0,-h,0,o.c1,PP.shade(o.c1,-28)),'rgba(40,30,60,.5)');
  if(p.v===0){ PP.tri(g,-w-5,-h,w+5,-h,0,-h-24); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
    g.fillStyle='#8a5a4a'; g.fillRect(10,-h-18,8,14); }
  else if(p.v===1){ PP.poly(g,[-w-5,-h,-14,-h-20,14,-h-20,w+5,-h]);
    PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)'); g.fillStyle='#8a5a4a'; g.fillRect(-20,-h-16,8,12); }
  else { PP.tri(g,-w-4,-h,w+4,-h,0,-h-30); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
    g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=4;
    g.beginPath(); g.moveTo(-w+2,-6); g.lineTo(w-2,-h+4); g.moveTo(w-2,-6); g.lineTo(-w+2,-h+4); g.stroke(); }
  PP.rr(g,-7,-20,14,20,6); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.5)');
  [[-w+5,-h+7],[w-15,-h+7]].forEach(function(q){ PP.rr(g,q[0],q[1],10,10,2);
    PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.5)');
    g.strokeStyle='#6e4525'; g.lineWidth=1.6; g.beginPath();
    g.moveTo(q[0]+5,q[1]); g.lineTo(q[0]+5,q[1]+10); g.stroke(); });
  if(o.detail){ g.fillStyle='rgba(255,255,255,.75)';
    [[16,-h-24,5],[21,-h-33,7],[27,-h-43,9]].forEach(function(q){
      PP.circ(g,q[0],q[1],q[2]); g.fill(); }); } },
mushroom:function(g,p,o){ PP.poly(g,[-9,0,-6,-26,6,-26,9,0]); PP.fillStroke(g,'#fff4e0','rgba(40,30,60,.45)');
  g.beginPath(); g.arc(0,-26,p.v?30:27,Math.PI,0); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-56,-26,o.c1,PP.shade(o.c1,-35)),'rgba(40,30,60,.5)');
  g.fillStyle=o.c2; [[-16,-38,5],[2,-48,6],[16,-36,4],[-4,-34,3.4]].forEach(function(q){
    PP.circ(g,q[0],q[1],q[2]); g.fill(); });
  if(p.v===1){ PP.poly(g,[16,0,19,-14,25,-14,27,0]); PP.fillStroke(g,'#fff4e0','rgba(40,30,60,.4)');
    g.beginPath(); g.arc(22,-14,11,Math.PI,0); g.closePath(); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)'); }
  if(o.detail){ PP.circ(g,-3,-14,2); PP.circ(g,4,-14,2); PP.fillStroke(g,'#3d3d5c'); } },
tent:function(g,p,o){ PP.tri(g,-30,0,30,0,0,-52); PP.fillStroke(g,PP.grad(g,0,-52,0,o.c1,PP.shade(o.c1,-35)),'rgba(40,30,60,.5)');
  PP.tri(g,-11,0,11,0,0,-34); PP.fillStroke(g,'#2a2a44','rgba(40,30,60,.5)');
  PP.tri(g,0,-34,11,0,20,0); PP.fillStroke(g,PP.shade(o.c1,25),'rgba(40,30,60,.35)');
  g.strokeStyle='rgba(40,30,60,.55)'; g.lineWidth=2; g.beginPath();
  g.moveTo(-30,0); g.lineTo(-38,4); g.moveTo(30,0); g.lineTo(38,4); g.stroke();
  if(o.detail){ PP.tri(g,0,-52,16,-47,0,-42); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)'); } },
stump:function(g,p,o){ PP.poly(g,[-20,0,-16,-30,16,-30,20,0]); PP.fillStroke(g,PP.grad(g,0,-30,0,o.c1,PP.shade(o.c1,-30)),'rgba(40,30,60,.5)');
  PP.ell(g,0,-30,17,6); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.strokeStyle='rgba(110,69,37,.7)'; g.lineWidth=2;
  [11,6].forEach(function(r){ PP.ell(g,0,-30,r,r*0.35); g.stroke(); });
  PP.tri(g,-20,0,-34,2,-18,-8); PP.fillStroke(g,PP.shade(o.c1,-20));
  PP.tri(g,20,0,34,2,18,-8); PP.fillStroke(g,PP.shade(o.c1,-20));
  if(o.detail){ PP.ell(g,10,-38,6,8); PP.fillStroke(g,'#3e9e5c','rgba(40,30,60,.35)'); } },
fern:function(g,p,o){ g.strokeStyle=o.c1; g.lineCap='round';
  for(var i=-3;i<=3;i++){ g.lineWidth=4; g.beginPath(); g.moveTo(0,0);
    g.quadraticCurveTo(i*7,-30,i*11,-46+Math.abs(i)*6); g.stroke();
    g.lineWidth=2.4; for(var k=1;k<=3;k++){ var t=k/4;
      var x=i*11*t, y=-46*t+Math.abs(i)*6*t;
      g.beginPath(); g.moveTo(x,y); g.lineTo(x-7,y-5); g.moveTo(x,y); g.lineTo(x+7,y-5); g.stroke(); } }
  if(o.detail){ g.fillStyle=o.c2; [[-18,-30],[0,-48],[18,-30]].forEach(function(q){
    PP.circ(g,q[0],q[1],3.6); g.fill(); }); } },
acorn:function(g,p,o){ PP.ell(g,0,-20,17,21); PP.fillStroke(g,PP.grad(g,0,-40,0,'#e8b878',o.c1),'rgba(40,30,60,.5)');
  g.beginPath(); g.arc(0,-34,19,Math.PI,0); g.closePath();
  PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  g.strokeStyle=o.c2; g.lineWidth=4; g.beginPath(); g.moveTo(0,-52);
  g.quadraticCurveTo(6,-60,13,-58); g.stroke();
  if(o.detail){ PP.ell(g,14,-50,10,5); PP.fillStroke(g,'#3e9e5c','rgba(40,30,60,.35)'); } },
owl:function(g,p,o){ PP.ell(g,0,-26,19,25); PP.fillStroke(g,PP.grad(g,0,-51,0,o.c1,PP.shade(o.c1,-35)),'rgba(40,30,60,.5)');
  PP.tri(g,-17,-44,-8,-58,-3,-45); PP.fillStroke(g,PP.shade(o.c1,-20),'rgba(40,30,60,.45)');
  PP.tri(g,17,-44,8,-58,3,-45); PP.fillStroke(g,PP.shade(o.c1,-20),'rgba(40,30,60,.45)');
  PP.ell(g,0,-16,12,14); PP.fillStroke(g,'#f2e3c9');
  [-8,8].forEach(function(x){ PP.circ(g,x,-38,7); PP.fillStroke(g,'#ffffff');
    PP.circ(g,x,-38,3.2); PP.fillStroke(g,'#22223a'); });
  PP.tri(g,-4,-31,4,-31,0,-25); PP.fillStroke(g,o.c2);
  PP.ell(g,-19,-24,6,14); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.4)');
  PP.ell(g,19,-24,6,14); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.4)');
  if(o.detail){ PP.rr(g,-9,-12,18,11,2); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.5)');
    g.strokeStyle='#c0392b'; g.lineWidth=1.6; g.beginPath();
    g.moveTo(-9,-12); g.lineTo(0,-5); g.lineTo(9,-12); g.stroke(); } },
flower:function(g,p,o){ g.strokeStyle='#3e7d4c'; g.lineWidth=4; g.beginPath();
  g.moveTo(0,0); g.quadraticCurveTo(3,-20,0,-36); g.stroke();
  PP.ell(g,-9,-14,9,4.5); PP.fillStroke(g,'#5da24a','rgba(40,30,60,.35)');
  PP.ell(g,9,-22,9,4.5); PP.fillStroke(g,'#5da24a','rgba(40,30,60,.35)');
  for(var i=0;i<6;i++){ var a=i*Math.PI/3;
    PP.ell(g,Math.cos(a)*12,-46+Math.sin(a)*12,9,9);
    PP.fillStroke(g,o.c1,'rgba(40,30,60,.4)'); }
  PP.circ(g,0,-46,8); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  if(o.detail){ PP.circ(g,-2,-48,1.8); PP.circ(g,3,-48,1.8); PP.fillStroke(g,'#3d3d5c'); } },
rock:function(g,p,o){ PP.poly(g,[-26,0,-20,-22,-6,-36,12,-32,25,-16,27,0]);
  PP.fillStroke(g,PP.grad(g,0,-36,0,o.c1,o.c2),'rgba(40,30,60,.5)');
  PP.poly(g,[-6,-36,12,-32,6,-14,-12,-16]); PP.fillStroke(g,PP.shade(o.c1,28));
  g.strokeStyle='rgba(40,30,60,.45)'; g.lineWidth=2; g.beginPath();
  g.moveTo(-12,-16); g.lineTo(-4,-6); g.lineTo(4,-12); g.stroke();
  if(o.detail){ PP.ell(g,14,-6,9,4); PP.fillStroke(g,'#5da24a'); } },
torch:function(g,p,o){ g.fillStyle='#6e4525'; PP.poly(g,[-4,0,-7,-30,7,-30,4,0]); g.fill();
  PP.rr(g,-10,-38,20,10,3); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.5)');
  PP.poly(g,[0,-70,11,-48,6,-36,-6,-36,-11,-48]); PP.fillStroke(g,o.c1);
  PP.poly(g,[0,-58,6,-44,3,-37,-3,-37,-6,-44]); PP.fillStroke(g,o.c2);
  if(o.detail){ g.fillStyle='#ffe45e'; [[-14,-52],[13,-58],[0,-76]].forEach(function(q){
    PP.circ(g,q[0],q[1],2.6); g.fill(); }); } },
beehive:function(g,p,o){ [26,23,18,12].forEach(function(w,i){
    PP.ell(g,0,-10-i*13,w,9); PP.fillStroke(g,i%2?PP.shade(o.c1,-18):o.c1,'rgba(40,30,60,.45)'); });
  PP.ell(g,0,-18,7,9); PP.fillStroke(g,'#6e4525');
  if(o.detail){ PP.ell(g,20,-44,7,4.5); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.4)');
    PP.ell(g,16,-50,6,3.5); PP.fillStroke(g,'rgba(255,255,255,.85)'); } },
cactus:function(g,p,o){ PP.rr(g,-9,-58,18,58,9); PP.fillStroke(g,PP.grad(g,0,-58,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-26,-42,11,24,5); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,-26,-24,18,10,5); PP.fillStroke(g,o.c1);
  PP.rr(g,15,-50,11,28,5); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,8,-30,18,10,5); PP.fillStroke(g,o.c1);
  g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=2;
  [-4,3].forEach(function(x){ g.beginPath(); g.moveTo(x,-52); g.lineTo(x,-6); g.stroke(); });
  if(o.detail){ for(var i=0;i<5;i++){ var a=i*1.256;
    PP.ell(g,Math.cos(a)*6,-62+Math.sin(a)*6,5,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.35)'); }
    PP.circ(g,0,-62,4); PP.fillStroke(g,'#ffe45e'); } },
beast:function(g,p,o){ PP.ell(g,0,-26,25,15); PP.fillStroke(g,PP.grad(g,0,-41,-11,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  PP.ell(g,-8,-40,11,9); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.ell(g,8,-38,9,7); PP.fillStroke(g,PP.shade(o.c1,-12),'rgba(40,30,60,.4)');
  g.strokeStyle=o.c1; g.lineWidth=9; g.lineCap='round'; g.beginPath();
  g.moveTo(20,-34); g.quadraticCurveTo(30,-48,34,-54); g.stroke();
  PP.ell(g,37,-55,9,6); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.tri(g,31,-60,29,-68,36,-61); PP.fillStroke(g,PP.shade(o.c1,-25));
  g.fillStyle=PP.shade(o.c1,-25); [-17,-6,10,19].forEach(function(x){ g.fillRect(x,-16,6,16); });
  g.strokeStyle=PP.shade(o.c1,-35); g.lineWidth=4; g.beginPath();
  g.moveTo(-24,-32); g.quadraticCurveTo(-32,-20,-29,-8); g.stroke();
  PP.circ(g,39,-57,2); PP.fillStroke(g,'#22223a');
  if(o.detail){ PP.rr(g,-14,-46,24,10,3); PP.fillStroke(g,'#c0392b','rgba(40,30,60,.45)');
    PP.starPath(g,-2,-41,4,5,0.5); PP.fillStroke(g,'#f2c94c'); } },
dome:function(g,p,o){ PP.rr(g,-26,-26,52,26,3); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  g.beginPath(); g.arc(0,-26,26,Math.PI,0); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-52,-26,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-7,-20,14,20,7); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.5)');
  [-18,18].forEach(function(x){ PP.rr(g,x-5,-20,10,12,5); PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.45)'); });
  if(o.detail){ g.strokeStyle='#c98a2e'; g.lineWidth=3; g.beginPath();
    g.moveTo(0,-52); g.lineTo(0,-62); g.stroke(); PP.circ(g,0,-65,4.5); PP.fillStroke(g,'#f2c94c'); } },
teapot:function(g,p,o){ PP.ell(g,0,-20,24,17); PP.fillStroke(g,PP.grad(g,0,-37,-3,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.poly(g,[-20,-28,-36,-40,-30,-18,-18,-14]); PP.fillStroke(g,PP.shade(o.c1,-15),'rgba(40,30,60,.45)');
  g.strokeStyle=PP.shade(o.c1,-25); g.lineWidth=6; g.beginPath(); g.arc(26,-22,11,-1.2,1.2); g.stroke();
  PP.ell(g,0,-37,11,5); PP.fillStroke(g,PP.shade(o.c1,-20),'rgba(40,30,60,.45)');
  PP.circ(g,0,-43,4.5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  g.fillStyle='rgba(255,255,255,.8)'; [-12,0,12].forEach(function(x){
    PP.circ(g,x,-20,3.4); g.fill(); });
  if(o.detail){ g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=3; g.beginPath();
    g.moveTo(-32,-44); g.quadraticCurveTo(-38,-54,-32,-62); g.stroke(); } },
rug:function(g,p,o){ PP.poly(g,[-28,0,-20,-44,20,-44,28,0]); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.poly(g,[-21,-6,-15,-38,15,-38,21,-6]); PP.fillStroke(g,PP.shade(o.c1,-25));
  PP.poly(g,[0,-34,13,-22,0,-10,-13,-22]); PP.fillStroke(g,o.c2);
  PP.poly(g,[0,-28,7,-22,0,-16,-7,-22]); PP.fillStroke(g,'#3aa7c9');
  g.strokeStyle=o.c2; g.lineWidth=2.5;
  for(var x=-24;x<=24;x+=8){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,6); g.stroke(); }
  if(o.detail){ PP.circ(g,0,-22,3); PP.fillStroke(g,'#ffffff'); } },
jar:function(g,p,o){
  if(p.v){ PP.poly(g,[-7,-58,10,-58,13,-44,17,-16,11,0,-11,0,-16,-16,-12,-40]);
    PP.fillStroke(g,PP.grad(g,0,-58,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
    PP.poly(g,[-7,-58,-20,-50,-12,-42,-6,-46]); PP.fillStroke(g,PP.shade(o.c1,-18),'rgba(40,30,60,.45)');
    g.strokeStyle=PP.shade(o.c1,-28); g.lineWidth=6; g.beginPath();
    g.arc(19,-34,13,-1.3,1.3); g.stroke(); }
  else { PP.poly(g,[-9,-52,9,-52,15,-38,18,-14,12,0,-12,0,-18,-14,-15,-38]);
    PP.fillStroke(g,PP.grad(g,0,-52,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)'); }
  PP.rr(g,-11,p.v?-63:-57,22,7,3); PP.fillStroke(g,PP.shade(o.c1,-30),'rgba(40,30,60,.45)');
  g.strokeStyle=o.c2; g.lineWidth=4; g.beginPath();
  g.moveTo(-16,-26); g.quadraticCurveTo(0,-18,16,-26); g.stroke();
  PP.poly(g,[0,-36,8,-26,0,-16,-8,-26]); PP.fillStroke(g,o.c2);
  if(o.detail && !p.v){ g.strokeStyle=PP.shade(o.c1,-30); g.lineWidth=4;
    g.beginPath(); g.arc(-16,-38,7,1.2,4.4); g.stroke();
    g.beginPath(); g.arc(16,-38,7,-1.3,1.9); g.stroke(); } },
tree:function(g,p,o){ g.strokeStyle='#6e4525'; g.lineCap='round';
  if(p.v===2){ g.lineWidth=8; g.beginPath(); g.moveTo(0,0);
      g.quadraticCurveTo(6,-26,12,-44); g.stroke();
    g.strokeStyle=o.c1; g.lineWidth=6;
    for(var i=0;i<6;i++){ var a=-0.4-i*0.5; g.beginPath(); g.moveTo(12,-44);
      g.quadraticCurveTo(12+Math.cos(a)*20,-44+Math.sin(a)*14-8,12+Math.cos(a)*32,-44+Math.sin(a)*20+4); g.stroke(); }
    g.fillStyle='#a9713f'; PP.circ(g,7,-40,5); PP.circ(g,17,-40,5); g.fill(); }
  else { g.lineWidth=p.v===3?13:9; g.beginPath(); g.moveTo(0,0); g.lineTo(0,-30); g.stroke();
    g.lineWidth=5; g.beginPath(); g.moveTo(0,-24); g.lineTo(-15,-38);
    g.moveTo(0,-28); g.lineTo(14,-42); g.stroke();
    var canopy = p.v===1 ? [[0,-50,20],[-24,-42,15],[24,-42,15],[-13,-58,13],[13,-58,13]]
      : p.v===3 ? [[0,-56,21],[-15,-44,14],[15,-44,14],[0,-70,14]]
      : [[0,-52,24],[-18,-40,16],[18,-40,16],[-8,-62,15],[10,-63,14]];
    canopy.forEach(function(q){
      PP.circ(g,q[0],q[1],q[2]); PP.fillStroke(g,PP.grad(g,0,q[1]-q[2],q[1]+q[2],PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.35)'); });
    if(o.detail){ g.fillStyle=o.c2;
      [[-16,-46],[4,-58],[16,-42],[-4,-38],[12,-66]].forEach(function(q){
        PP.circ(g,q[0],q[1],4); g.fill(); }); } } },
sunstone:function(g,p,o){ for(var i=0;i<8;i++){ var a=i*Math.PI/4;
    PP.tri(g,Math.cos(a-0.16)*18,-32+Math.sin(a-0.16)*18,
      Math.cos(a)*34,-32+Math.sin(a)*34,Math.cos(a+0.16)*18,-32+Math.sin(a+0.16)*18);
    PP.fillStroke(g,o.c2,'rgba(40,30,60,.35)'); }
  PP.circ(g,0,-32,20); PP.fillStroke(g,PP.grad(g,0,-52,-12,o.c2,o.c1),'rgba(40,30,60,.45)');
  PP.circ(g,-6,-36,2.4); PP.circ(g,6,-36,2.4); PP.fillStroke(g,'#7a3a1a');
  g.strokeStyle='#7a3a1a'; g.lineWidth=2.4; g.beginPath(); g.arc(0,-30,8,0.2*Math.PI,0.8*Math.PI); g.stroke();
  g.fillStyle='#8a5a2e'; g.fillRect(-4,-12,8,12); },
beetle:function(g,p,o){ PP.ell(g,0,-24,19,23); PP.fillStroke(g,PP.grad(g,0,-47,-1,PP.shade(o.c1,35),o.c1),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(40,30,60,.6)'; g.lineWidth=3; g.beginPath(); g.moveTo(0,-46); g.lineTo(0,-4); g.stroke();
  PP.circ(g,0,-50,9); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.5)');
  g.strokeStyle=PP.shade(o.c1,-30); g.lineWidth=3.4; g.lineCap='round';
  [-1,1].forEach(function(s){ [-38,-24,-10].forEach(function(y){
      g.beginPath(); g.moveTo(s*16,y); g.lineTo(s*29,y+6); g.stroke(); });
    g.beginPath(); g.moveTo(s*5,-57); g.quadraticCurveTo(s*14,-68,s*20,-64); g.stroke(); });
  g.fillStyle=o.c2; [[-9,-34],[9,-28],[-8,-16],[10,-40]].forEach(function(q){
    PP.circ(g,q[0],q[1],3.4); g.fill(); });
  if(o.detail && p.v===1){ PP.ell(g,-24,-40,12,6); PP.fillStroke(g,'rgba(189,232,245,.8)');
    PP.ell(g,24,-40,12,6); PP.fillStroke(g,'rgba(189,232,245,.8)'); } },
umbrella:function(g,p,o){ g.beginPath(); g.arc(0,-34,32,Math.PI,0);
  g.quadraticCurveTo(21,-26,11,-34); g.quadraticCurveTo(0,-26,-11,-34);
  g.quadraticCurveTo(-21,-26,-32,-34); g.closePath();
  PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  g.save(); g.beginPath(); g.arc(0,-34,32,Math.PI,0); g.lineTo(32,-34); g.closePath(); g.clip();
  g.fillStyle=o.c2; PP.poly(g,[0,-66,14,-34,-14,-34]); g.fill(); g.restore();
  g.strokeStyle='#6e4525'; g.lineWidth=4; g.beginPath(); g.moveTo(0,-66); g.lineTo(0,-8);
  g.arc(6,-8,6,Math.PI,0,true); g.stroke();
  if(o.detail){ PP.circ(g,0,-69,4); PP.fillStroke(g,'#f2c94c'); } },
hourglass:function(g,p,o){ PP.rr(g,-20,-62,40,8,3); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,-20,-8,40,8,3); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.poly(g,[-15,-54,15,-54,3,-31,15,-8,-15,-8,-3,-31]);
  PP.fillStroke(g,'rgba(189,232,245,.75)','rgba(40,30,60,.5)');
  PP.poly(g,[-11,-52,11,-52,2,-36,-2,-36]); PP.fillStroke(g,o.c2);
  PP.poly(g,[-12,-8,12,-8,0,-22]); PP.fillStroke(g,o.c2);
  if(o.detail){ g.fillStyle='#6e4525'; g.fillRect(-19,-54,5,46); g.fillRect(14,-54,5,46); } },
snowman:function(g,p,o){ PP.circ(g,0,-16,19); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.4)');
  PP.circ(g,0,-44,14); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.4)');
  PP.rr(g,-13,-62,26,6,3); PP.fillStroke(g,'#3d3d5c');
  PP.rr(g,-9,-76,18,15,3); PP.fillStroke(g,'#3d3d5c');
  PP.tri(g,2,-44,20,-41,2,-38); PP.fillStroke(g,'#f28c3b');
  PP.circ(g,-5,-48,2.2); PP.circ(g,5,-48,2.2); PP.fillStroke(g,'#22223a');
  PP.rr(g,-13,-36,26,8,4); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  PP.rr(g,6,-30,8,16,3); PP.fillStroke(g,PP.shade(o.c2,-20));
  g.strokeStyle='#6e4525'; g.lineWidth=3.4; g.lineCap='round'; g.beginPath();
  g.moveTo(-16,-24); g.lineTo(-30,-36); g.moveTo(16,-24); g.lineTo(29,-14); g.stroke();
  if(o.detail){ PP.circ(g,0,-20,2.6); PP.circ(g,0,-11,2.6); PP.fillStroke(g,'#3d3d5c'); } },
sled:function(g,p,o){ g.strokeStyle='#8d99ae'; g.lineWidth=4; g.lineCap='round';
  g.beginPath(); g.moveTo(-32,-4); g.lineTo(24,-4); g.quadraticCurveTo(36,-4,34,-16); g.stroke();
  g.fillStyle=o.c1; PP.rr(g,-28,-22,54,9,4); g.fill();
  g.strokeStyle=o.c2; g.lineWidth=4; [-20,-4,12].forEach(function(x){
    g.beginPath(); g.moveTo(x,-13); g.lineTo(x,-4); g.stroke(); });
  PP.rr(g,-24,-38,34,16,4); PP.fillStroke(g,'#3aa7c9','rgba(40,30,60,.45)');
  if(o.detail){ PP.rr(g,-24,-38,34,6,3); PP.fillStroke(g,'#ffffff'); } },
bell:function(g,p,o){ PP.poly(g,[-8,-52,8,-52,14,-34,20,-12,-20,-12,-14,-34]);
  PP.fillStroke(g,PP.grad(g,0,-52,-12,PP.shade(o.c1,35),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-22,-14,44,8,4); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.circ(g,0,-2,6); PP.fillStroke(g,PP.shade(o.c2,-20),'rgba(40,30,60,.4)');
  PP.circ(g,0,-58,6); g.strokeStyle=o.c2; g.lineWidth=4; g.stroke();
  if(o.detail){ PP.rr(g,-14,-30,28,6,3); PP.fillStroke(g,'#e05260'); } },
skate:function(g,p,o){ PP.poly(g,[-24,-8,-24,-34,-6,-34,2,-20,26,-16,28,-8]);
  PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,-24,-40,20,10,4); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.strokeStyle='#ffffff'; g.lineWidth=2.4;
  [-16,-8,0].forEach(function(x){ g.beginPath(); g.moveTo(x,-30); g.lineTo(x+7,-20); g.stroke(); });
  g.strokeStyle='#8d99ae'; g.lineWidth=4; g.lineCap='round'; g.beginPath();
  g.moveTo(-28,-2); g.lineTo(26,-2); g.quadraticCurveTo(34,-2,33,-9); g.stroke();
  if(o.detail){ PP.starPath(g,-14,-22,5,5,0.5); PP.fillStroke(g,'#ffffff'); } },
igloo:function(g,p,o){ g.beginPath(); g.arc(0,0,32,Math.PI,0); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-32,0,'#ffffff',o.c2),'rgba(40,30,60,.45)');
  g.strokeStyle='rgba(109,147,184,.65)'; g.lineWidth=2.4;
  [-20,-10].forEach(function(y){ g.beginPath(); g.arc(0,0,-y+12,Math.PI*1.08,Math.PI*1.92); g.stroke(); });
  [-18,0,18].forEach(function(x){ g.beginPath(); g.moveTo(x,-6); g.lineTo(x*0.7,-26); g.stroke(); });
  PP.rr(g,8,-20,20,20,9); PP.fillStroke(g,PP.shade(o.c2,-15),'rgba(40,30,60,.45)');
  PP.rr(g,13,-15,11,15,5); PP.fillStroke(g,'#3d5a80');
  if(o.detail){ PP.tri(g,0,-32,14,-28,0,-24); PP.fillStroke(g,'#e05260'); } },
mug:function(g,p,o){ PP.rr(g,-18,-40,36,40,5); PP.fillStroke(g,PP.grad(g,0,-40,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  g.strokeStyle=PP.shade(o.c1,-25); g.lineWidth=7; g.beginPath(); g.arc(22,-20,12,-1.25,1.25); g.stroke();
  PP.ell(g,0,-40,18,5); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.45)');
  PP.heartPath(g,0,-18,8); PP.fillStroke(g,o.c2);
  if(o.detail){ g.strokeStyle='rgba(255,255,255,.9)'; g.lineWidth=3; g.beginPath();
    g.moveTo(-6,-48); g.quadraticCurveTo(-10,-56,-5,-63);
    g.moveTo(6,-48); g.quadraticCurveTo(2,-56,7,-63); g.stroke(); } },
star:function(g,p,o){ PP.starPath(g,0,-34,30,5,0.52);
  PP.fillStroke(g,PP.grad(g,0,-64,-4,o.c1,o.c2),'rgba(40,30,60,.45)');
  PP.circ(g,-6,-38,2.6); PP.circ(g,7,-38,2.6); PP.fillStroke(g,'#7a4a1a');
  g.strokeStyle='#7a4a1a'; g.lineWidth=2.4; g.beginPath(); g.arc(0,-32,7,0.2*Math.PI,0.8*Math.PI); g.stroke();
  g.fillStyle='rgba(242,122,176,.75)'; PP.circ(g,-13,-31,4); PP.circ(g,14,-31,4); g.fill();
  if(o.detail){ PP.starPath(g,22,-58,7,5,0.5); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.3)'); } },
gift:function(g,p,o){ PP.rr(g,-22,-38,44,38,3); PP.fillStroke(g,PP.grad(g,0,-38,0,o.c1,PP.shade(o.c1,-30)),'rgba(40,30,60,.5)');
  PP.rr(g,-26,-48,52,12,3); PP.fillStroke(g,PP.shade(o.c1,25),'rgba(40,30,60,.5)');
  g.fillStyle=o.c2; g.fillRect(-5,-48,10,48);
  PP.ell(g,-11,-56,11,7); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.ell(g,11,-56,11,7); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  if(o.detail){ PP.circ(g,0,-54,5); PP.fillStroke(g,PP.shade(o.c2,-25)); } },
candle:function(g,p,o){ PP.rr(g,-13,-44,26,44,4); PP.fillStroke(g,PP.grad(g,0,-44,0,'#ffffff',o.c1),'rgba(40,30,60,.45)');
  g.fillStyle=o.c1; PP.ell(g,-8,-42,5,9); PP.ell(g,7,-42,4,7); g.fill();
  PP.poly(g,[0,-74,8,-56,4,-46,-4,-46,-8,-56]); PP.fillStroke(g,o.c2);
  PP.poly(g,[0,-64,4,-54,2,-47,-2,-47,-4,-54]); PP.fillStroke(g,'#ffe45e');
  PP.ell(g,0,-2,20,5); PP.fillStroke(g,'#c98a2e','rgba(40,30,60,.4)');
  if(o.detail){ g.fillStyle='rgba(255,228,94,.3)'; PP.circ(g,0,-58,17); g.fill(); } },
coral:function(g,p,o){ g.strokeStyle=o.c1; g.lineCap='round';
  [[0,-52,9],[-16,-40,7],[16,-44,7],[-26,-26,6],[26,-28,6]].forEach(function(b){
    g.lineWidth=b[2]; g.beginPath(); g.moveTo(b[0]*0.3,0);
    g.quadraticCurveTo(b[0]*0.8,b[1]*0.6,b[0],b[1]); g.stroke();
    g.fillStyle=o.c2; PP.circ(g,b[0],b[1],b[2]*0.62); g.fill(); });
  PP.ell(g,0,-3,24,7); PP.fillStroke(g,PP.shade(o.c1,-30),'rgba(40,30,60,.4)');
  if(o.detail){ PP.starPath(g,18,-12,7,5,0.55); PP.fillStroke(g,'#f28c3b','rgba(40,30,60,.4)'); } },
turtle:function(g,p,o){ PP.ell(g,0,-18,27,17); PP.fillStroke(g,PP.grad(g,0,-35,-1,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(30,80,50,.6)'; g.lineWidth=2.4;
  PP.ell(g,0,-19,16,10); g.stroke();
  [-14,14].forEach(function(x){ g.beginPath(); g.moveTo(x,-31); g.lineTo(x*0.6,-8); g.stroke(); });
  PP.circ(g,31,-22,9); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.circ(g,34,-25,2.2); PP.fillStroke(g,'#22223a');
  PP.ell(g,-22,-4,10,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  PP.ell(g,20,-4,10,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  if(o.detail){ PP.starPath(g,0,-20,7,6,0.6); PP.fillStroke(g,'#f2c94c'); } },
pearl:function(g,p,o){ PP.poly(g,[-30,-6,30,-6,18,2,-18,2]); PP.fillStroke(g,'#c9a8d8','rgba(40,30,60,.45)');
  g.beginPath(); g.arc(0,-8,30,Math.PI*1.05,Math.PI*1.95); g.lineTo(0,-8); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-38,-8,'#f6d8ec','#c9a8d8'),'rgba(40,30,60,.45)');
  PP.circ(g,0,-16,13); PP.fillStroke(g,PP.grad(g,0,-29,-3,'#ffffff',o.c1),'rgba(40,30,60,.4)');
  PP.circ(g,-4,-21,4); PP.fillStroke(g,'rgba(255,255,255,.95)');
  if(o.detail){ PP.starPath(g,20,-34,6,4,0.35); PP.fillStroke(g,'#ffe45e'); } },
starfish:function(g,p,o){ PP.starPath(g,0,-26,29,5,0.58);
  PP.fillStroke(g,PP.grad(g,0,-55,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.45)');
  g.fillStyle=o.c2; [[0,-40],[-14,-20],[14,-20],[-7,-8],[8,-8],[0,-26]].forEach(function(q){
    PP.circ(g,q[0],q[1],3); g.fill(); });
  PP.circ(g,-4,-29,2); PP.circ(g,5,-29,2); PP.fillStroke(g,'#7a3a1a');
  if(o.detail){ PP.ell(g,20,-4,9,5); PP.fillStroke(g,'#f2a8c0','rgba(40,30,60,.35)'); } },
kelp:function(g,p,o){ g.lineCap='round';
  [-16,0,16].forEach(function(x,i){ g.strokeStyle=i===1?o.c1:PP.shade(o.c1,25); g.lineWidth=8;
    g.beginPath(); g.moveTo(x,0);
    g.bezierCurveTo(x-12,-20,x+12,-36,x+(i-1)*6,-56+Math.abs(i-1)*-6); g.stroke();
    g.fillStyle=o.c2; PP.circ(g,x+(i-1)*6,-58+Math.abs(i-1)*-6,5); g.fill(); });
  PP.ell(g,0,-3,24,6); PP.fillStroke(g,'#8a7a5a','rgba(40,30,60,.4)');
  if(o.detail){ PP.circ(g,-24,-30,4); PP.circ(g,24,-42,3.4);
    PP.fillStroke(g,'rgba(255,255,255,.8)'); } },
bottle:function(g,p,o){ PP.poly(g,[-7,-58,7,-58,7,-44,16,-32,16,-4,10,0,-10,0,-16,-4,-16,-32,-7,-44]);
  PP.fillStroke(g,PP.grad(g,0,-58,0,'rgba(189,232,245,.9)',o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-8,-64,16,8,2); PP.fillStroke(g,'#c98a4b','rgba(40,30,60,.45)');
  PP.rr(g,-11,-30,22,18,3); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.4)');
  PP.tri(g,-7,-16,7,-16,0,-26); PP.fillStroke(g,'#e05260');
  if(o.detail){ g.strokeStyle='rgba(255,255,255,.9)'; g.lineWidth=3; g.beginPath();
    g.moveTo(-10,-38); g.lineTo(-10,-14); g.stroke(); } },
submarine:function(g,p,o){ PP.ell(g,0,-22,32,15); PP.fillStroke(g,PP.grad(g,0,-37,-7,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-12,-48,24,14,5); PP.fillStroke(g,PP.shade(o.c1,-15),'rgba(40,30,60,.5)');
  g.strokeStyle=o.c2; g.lineWidth=5; g.beginPath(); g.moveTo(0,-48); g.lineTo(0,-60); g.lineTo(10,-60); g.stroke();
  PP.tri(g,-30,-22,-42,-36,-42,-8); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.45)');
  [-16,0,16].forEach(function(x){ PP.circ(g,x,-22,6);
    PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)'); PP.circ(g,x,-22,3.6); PP.fillStroke(g,'#bde8f5'); });
  if(o.detail){ g.fillStyle='rgba(255,255,255,.8)';
    [[26,-44,4],[34,-54,3]].forEach(function(q){ PP.circ(g,q[0],q[1],q[2]); g.fill(); }); } },
snail:function(g,p,o){ PP.ell(g,4,-10,28,11); PP.fillStroke(g,PP.grad(g,0,-21,0,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.45)');
  PP.circ(g,-12,-30,21); PP.fillStroke(g,PP.grad(g,0,-51,-9,PP.shade(o.c2,25),o.c2),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(255,255,255,.75)'; g.lineWidth=3;
  [14,8].forEach(function(r){ g.beginPath(); g.arc(-12,-30,r,0.4,5.4); g.stroke(); });
  PP.circ(g,30,-20,9); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  g.strokeStyle=o.c1; g.lineWidth=3.4; g.lineCap='round'; g.beginPath();
  g.moveTo(27,-28); g.lineTo(22,-42); g.moveTo(33,-28); g.lineTo(36,-42); g.stroke();
  PP.circ(g,22,-44,3.6); PP.circ(g,36,-44,3.6); PP.fillStroke(g,'#3d3d5c');
  if(o.detail){ PP.circ(g,33,-18,2); PP.fillStroke(g,'#22223a'); } },
pond:function(g,p,o){ PP.ell(g,0,-10,34,13); PP.fillStroke(g,PP.grad(g,0,-23,0,o.c2,o.c1),'rgba(40,30,60,.45)');
  g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=2.6;
  PP.ell(g,-8,-11,16,5.5); g.stroke(); PP.ell(g,12,-8,10,3.6); g.stroke();
  PP.ell(g,-16,-14,11,6); PP.fillStroke(g,'#3e9e5c','rgba(40,30,60,.4)');
  PP.tri(g,-16,-14,-5,-20,-6,-10); PP.fillStroke(g,o.c1);
  if(o.detail){ for(var i=0;i<5;i++){ var a=i*1.256;
      PP.ell(g,14+Math.cos(a)*6,-16+Math.sin(a)*4,5,4); PP.fillStroke(g,'#f27ab0','rgba(40,30,60,.35)'); }
    PP.circ(g,14,-16,3.4); PP.fillStroke(g,'#ffe45e'); } },
butterfly:function(g,p,o){ PP.ell(g,-18,-40,17,13); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.ell(g,18,-40,17,13); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.ell(g,-15,-18,13,10); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.ell(g,15,-18,13,10); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.fillStyle='rgba(255,255,255,.85)';
  [[-20,-42],[20,-42],[-14,-18],[14,-18]].forEach(function(q){ PP.circ(g,q[0],q[1],4); g.fill(); });
  PP.ell(g,0,-28,5.5,19); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.5)');
  PP.circ(g,0,-50,6); PP.fillStroke(g,'#3d3d5c');
  g.strokeStyle='#3d3d5c'; g.lineWidth=2.4; g.beginPath();
  g.moveTo(-3,-55); g.quadraticCurveTo(-14,-66,-20,-62);
  g.moveTo(3,-55); g.quadraticCurveTo(14,-66,20,-62); g.stroke();
  if(o.detail){ PP.circ(g,-20,-62,3); PP.circ(g,20,-62,3); PP.fillStroke(g,'#f2c94c'); } },
balloon:function(g,p,o){ PP.ell(g,0,-44,25,27); PP.fillStroke(g,PP.grad(g,0,-71,-17,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  g.save(); PP.ell(g,0,-44,25,27); g.clip(); g.fillStyle=o.c2;
  PP.ell(g,0,-44,11,27); g.fill(); g.fillStyle='rgba(255,255,255,.5)';
  PP.ell(g,-13,-56,6,13); g.fill(); g.restore();
  g.strokeStyle='rgba(40,30,60,.65)'; g.lineWidth=2; g.beginPath();
  g.moveTo(-14,-22); g.lineTo(-9,-8); g.moveTo(14,-22); g.lineTo(9,-8); g.stroke();
  PP.poly(g,[-11,-9,11,-9,8,3,-8,3]); PP.fillStroke(g,'#a9713f','rgba(40,30,60,.5)');
  g.strokeStyle='rgba(110,69,37,.7)'; g.lineWidth=1.8; g.beginPath();
  g.moveTo(-10,-4); g.lineTo(10,-4); g.stroke();
  if(o.detail){ PP.circ(g,-13,-2,4.5); PP.circ(g,13,-2,4.5);
    PP.fillStroke(g,'#c98a4b','rgba(40,30,60,.4)'); } },
cloud:function(g,p,o){ [[-18,-26,15],[0,-36,20],[19,-27,15],[0,-22,18]].forEach(function(q){
    PP.circ(g,q[0],q[1],q[2]); PP.fillStroke(g,PP.grad(g,0,-56,-8,'#ffffff',o.c2),'rgba(90,120,160,.4)'); });
  PP.rr(g,-30,-30,60,20,10); PP.fillStroke(g,'#ffffff');
  PP.circ(g,-6,-32,2.4); PP.circ(g,7,-32,2.4); PP.fillStroke(g,'#3d5a80');
  g.strokeStyle='#3d5a80'; g.lineWidth=2.2; g.beginPath(); g.arc(0,-29,6,0.2*Math.PI,0.8*Math.PI); g.stroke();
  if(o.detail){ g.fillStyle='rgba(242,168,192,.8)';
    PP.circ(g,-14,-27,4); PP.circ(g,15,-27,4); g.fill(); } },
telescope:function(g,p,o){ g.save(); g.translate(2,-40); g.rotate(-0.62);
  PP.rr(g,-30,-8,52,16,7); PP.fillStroke(g,PP.grad(g,0,-8,8,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,18,-11,13,22,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.circ(g,25,0,6); PP.fillStroke(g,'#bde8f5');
  PP.rr(g,-38,-5,10,10,3); PP.fillStroke(g,'#3d3d5c'); g.restore();
  g.strokeStyle='#6e4525'; g.lineWidth=5; g.lineCap='round'; g.beginPath();
  g.moveTo(0,-32); g.lineTo(-16,0); g.moveTo(0,-32); g.lineTo(16,0); g.moveTo(0,-32); g.lineTo(0,0); g.stroke();
  if(o.detail){ PP.starPath(g,26,-62,7,4,0.35); PP.fillStroke(g,'#ffe45e'); } },
windmill:function(g,p,o){ PP.poly(g,[-16,0,-10,-48,10,-48,16,0]);
  PP.fillStroke(g,PP.grad(g,0,-48,0,o.c1,PP.shade(o.c1,-25)),'rgba(40,30,60,.5)');
  PP.tri(g,-13,-48,13,-48,0,-60); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.rr(g,-6,-18,12,18,6); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.45)');
  PP.rr(g,-5,-40,10,10,2); PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.45)');
  g.save(); g.translate(0,-54);
  for(var i=0;i<4;i++){ g.rotate(Math.PI/2);
    PP.poly(g,[0,0,7,-6,26,-16,20,-2]); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.45)'); }
  g.restore(); PP.circ(g,0,-54,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)'); },
flag:function(g,p,o){ g.fillStyle='#6e4525'; g.fillRect(-3,-66,6,66);
  PP.circ(g,0,-69,5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)');
  g.beginPath(); g.moveTo(3,-64); g.quadraticCurveTo(20,-70,34,-62);
  g.quadraticCurveTo(20,-56,3,-50); g.closePath();
  PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.starPath(g,17,-59,6,5,0.5); PP.fillStroke(g,o.c2);
  PP.ell(g,0,-2,15,5); PP.fillStroke(g,'#8d99ae','rgba(40,30,60,.4)'); },
rocket:function(g,p,o){ PP.poly(g,[0,-72,15,-44,15,-16,-15,-16,-15,-44]);
  PP.fillStroke(g,PP.grad(g,0,-72,-16,'#ffffff',o.c1),'rgba(40,30,60,.5)');
  PP.poly(g,[0,-72,15,-44,-15,-44]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  PP.circ(g,0,-34,8); PP.fillStroke(g,'#bde8f5','rgba(40,30,60,.5)');
  PP.circ(g,-2,-37,2.6); PP.fillStroke(g,'#ffffff');
  PP.tri(g,-15,-28,-28,-6,-14,-6); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.tri(g,15,-28,28,-6,14,-6); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  if(o.detail){ PP.poly(g,[0,8,8,-8,-8,-8]); PP.fillStroke(g,'#f28c3b');
    PP.poly(g,[0,2,4,-8,-4,-8]); PP.fillStroke(g,'#ffe45e'); } },
tower:function(g,p,o){ PP.poly(g,[-15,0,-12,-54,12,-54,15,0]);
  PP.fillStroke(g,PP.grad(g,0,-54,0,o.c1,PP.shade(o.c1,-30)),'rgba(40,30,60,.5)');
  g.fillStyle=PP.shade(o.c1,-25);
  [-18,-6,6].forEach(function(x){ g.fillRect(x-4,-64,8,12); });
  PP.rr(g,-17,-55,34,7,2); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.rr(g,-6,-20,12,20,6); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.45)');
  PP.rr(g,-5,-44,10,12,5); PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.45)');
  if(o.detail){ PP.tri(g,0,-64,15,-59,0,-54); PP.fillStroke(g,'#e05260'); } },
rainbow:function(g,p,o){ var cols=['#e05260','#f28c3b','#ffe45e','#5da24a','#3aa7c9','#7a5af8'];
  cols.forEach(function(c,i){ g.beginPath(); g.arc(0,-6,34-i*5.4,Math.PI,0);
    g.strokeStyle=c; g.lineWidth=5.2; g.stroke(); });
  [[-32,-8],[32,-8]].forEach(function(q){ PP.circ(g,q[0],q[1],11);
    PP.fillStroke(g,'#ffffff','rgba(90,120,160,.4)');
    PP.circ(g,q[0]+(q[0]<0?9:-9),q[1]-4,8); PP.fillStroke(g,'#ffffff'); });
  if(o.detail){ PP.starPath(g,0,-46,7,5,0.5); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.35)'); } },
clock:function(g,p,o){ PP.rr(g,-17,-58,34,58,5); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.5)');
  PP.tri(g,-20,-58,20,-58,0,-72); PP.fillStroke(g,'#4a2f1c','rgba(40,30,60,.5)');
  PP.circ(g,0,-42,14); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  g.strokeStyle=o.c2; g.lineWidth=3; g.lineCap='round'; g.beginPath();
  g.moveTo(0,-42); g.lineTo(0,-52); g.moveTo(0,-42); g.lineTo(8,-38); g.stroke();
  PP.rr(g,-11,-24,22,20,3); PP.fillStroke(g,'rgba(189,232,245,.55)','rgba(40,30,60,.45)');
  g.strokeStyle='#f2c94c'; g.lineWidth=2.4; g.beginPath(); g.moveTo(0,-24); g.lineTo(0,-12); g.stroke();
  PP.circ(g,0,-10,5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)');
  if(o.detail){ PP.circ(g,0,-66,4); PP.fillStroke(g,'#f2c94c'); } },
gear:function(g,p,o){ g.fillStyle=o.c1;
  for(var i=0;i<8;i++){ g.save(); g.translate(0,-32); g.rotate(i*Math.PI/4);
    PP.rr(g,-6,-34,12,14,3); PP.fillStroke(g,o.c1,'rgba(40,30,60,.4)'); g.restore(); }
  PP.circ(g,0,-32,24); PP.fillStroke(g,PP.grad(g,0,-56,-8,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.circ(g,0,-32,10); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.5)');
  PP.circ(g,0,-32,5); PP.fillStroke(g,o.c2);
  if(o.detail){ g.fillStyle='rgba(255,255,255,.75)';
    [[-14,-44],[14,-20]].forEach(function(q){ PP.circ(g,q[0],q[1],3.4); g.fill(); }); } },
lamp:function(g,p,o){ g.fillStyle=o.c1; g.fillRect(-3,-52,6,52);
  PP.ell(g,0,-2,14,5); PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)');
  PP.poly(g,[-13,-52,13,-52,8,-70,-8,-70]); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.5)');
  PP.rr(g,-9,-50,18,20,4); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.circ(g,0,-40,6); PP.fillStroke(g,'#fff3b0');
  if(o.detail){ g.fillStyle='rgba(255,233,184,.35)'; PP.circ(g,0,-40,19); g.fill(); } },
key:function(g,p,o){ g.save(); g.translate(0,-34); g.rotate(0.5);
  PP.circ(g,-16,0,13); g.strokeStyle=o.c1; g.lineWidth=8; g.stroke();
  g.fillStyle=o.c1; g.fillRect(-6,-4,36,8);
  g.fillRect(18,2,7,13); g.fillRect(28,2,7,17);
  PP.circ(g,-16,0,4); PP.fillStroke(g,o.c2); g.restore();
  if(o.detail){ PP.starPath(g,24,-62,7,4,0.35); PP.fillStroke(g,'#ffe45e'); } },
car:function(g,p,o){ PP.rr(g,-30,-24,60,18,7); PP.fillStroke(g,PP.grad(g,0,-24,-6,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.poly(g,[-20,-24,-12,-40,12,-40,22,-24]); PP.fillStroke(g,PP.shade(o.c1,-12),'rgba(40,30,60,.5)');
  PP.poly(g,[-15,-26,-9,-37,-1,-37,-1,-26]); PP.fillStroke(g,o.c2);
  PP.poly(g,[3,-26,3,-37,10,-37,17,-26]); PP.fillStroke(g,o.c2);
  [-18,18].forEach(function(x){ PP.circ(g,x,-6,9); PP.fillStroke(g,'#2a2a44','rgba(40,30,60,.5)');
    PP.circ(g,x,-6,4); PP.fillStroke(g,'#c9d4e4'); });
  PP.circ(g,28,-17,3.6); PP.fillStroke(g,'#ffe45e');
  if(o.detail){ PP.rr(g,-30,-19,60,4,2); PP.fillStroke(g,'rgba(255,255,255,.65)'); } },
book:function(g,p,o){ PP.poly(g,[0,-52,-26,-58,-26,-8,0,-2]); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.5)');
  PP.poly(g,[0,-52,26,-58,26,-8,0,-2]); PP.fillStroke(g,'#f2e3c9','rgba(40,30,60,.5)');
  PP.poly(g,[0,-52,-29,-59,-29,-6,0,0]); g.strokeStyle=o.c1; g.lineWidth=4; g.stroke();
  PP.poly(g,[0,-52,29,-59,29,-6,0,0]); g.stroke();
  g.strokeStyle='rgba(90,70,50,.6)'; g.lineWidth=2;
  [-44,-36,-28,-20].forEach(function(y){ g.beginPath();
    g.moveTo(-21,y); g.lineTo(-5,y+3); g.moveTo(5,y+3); g.lineTo(21,y); g.stroke(); });
  if(o.detail){ PP.starPath(g,13,-44,6,5,0.5); PP.fillStroke(g,'#f2c94c'); } },
drum:function(g,p,o){ PP.poly(g,[-24,-44,24,-44,24,-8,-24,-8]);
  PP.fillStroke(g,PP.grad(g,0,-44,-8,o.c1,PP.shade(o.c1,-30)),'rgba(40,30,60,.5)');
  PP.ell(g,0,-44,24,7); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  g.strokeStyle=o.c2; g.lineWidth=3; g.beginPath();
  for(var x=-24;x<24;x+=12){ g.moveTo(x,-40); g.lineTo(x+6,-14); g.lineTo(x+12,-40); }
  g.stroke();
  g.strokeStyle='#a9713f'; g.lineWidth=4; g.lineCap='round'; g.beginPath();
  g.moveTo(-26,-66); g.lineTo(-8,-48); g.moveTo(26,-66); g.lineTo(8,-48); g.stroke();
  PP.circ(g,-28,-68,5); PP.circ(g,28,-68,5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)');
  if(o.detail){ PP.starPath(g,0,-26,7,5,0.5); PP.fillStroke(g,'#f2c94c'); } },
train:function(g,p,o){ PP.rr(g,-32,-34,46,26,5); PP.fillStroke(g,PP.grad(g,0,-34,-8,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,12,-48,20,40,4); PP.fillStroke(g,PP.shade(o.c1,-18),'rgba(40,30,60,.5)');
  PP.rr(g,16,-44,12,12,2); PP.fillStroke(g,'#bde8f5','rgba(40,30,60,.45)');
  PP.poly(g,[-26,-34,-20,-52,-10,-52,-8,-34]); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.5)');
  PP.tri(g,-32,-8,-44,0,-28,0); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  [-20,2,22].forEach(function(x){ PP.circ(g,x,-5,8); PP.fillStroke(g,'#2a2a44','rgba(40,30,60,.5)');
    PP.circ(g,x,-5,3.4); PP.fillStroke(g,'#c9d4e4'); });
  PP.circ(g,-28,-22,4.5); PP.fillStroke(g,'#ffe45e');
  if(o.detail){ g.fillStyle='rgba(255,255,255,.8)';
    [[-16,-60,6],[-8,-70,8]].forEach(function(q){ PP.circ(g,q[0],q[1],q[2]); g.fill(); }); } },
pagoda:function(g,p,o){ PP.rr(g,-13,-30,26,30,2); PP.fillStroke(g,'#f2e3c9','rgba(40,30,60,.5)');
  PP.rr(g,-10,-48,20,18,2); PP.fillStroke(g,'#f7ead2','rgba(40,30,60,.5)');
  [[-24,-30,24],[-19,-48,19],[-14,-64,14]].forEach(function(t){
    PP.poly(g,[t[0],t[1],t[2],t[1],t[2]-7,t[1]-8,t[0]+7,t[1]-8]);
    PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)'); });
  PP.rr(g,-6,-18,12,18,6); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.rr(g,-5,-44,10,9,4); PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.45)');
  if(o.detail){ g.strokeStyle='#f2c94c'; g.lineWidth=3; g.beginPath();
    g.moveTo(0,-72); g.lineTo(0,-80); g.stroke(); PP.circ(g,0,-83,3.6); PP.fillStroke(g,'#f2c94c'); } },
bridge:function(g,p,o){ g.beginPath(); g.arc(0,6,36,Math.PI*1.12,Math.PI*1.88);
  g.lineTo(30,-6); g.arc(0,10,26,Math.PI*1.86,Math.PI*1.14,true); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-30,0,o.c1,o.c2),'rgba(40,30,60,.5)');
  g.strokeStyle=o.c1; g.lineWidth=4; g.beginPath(); g.arc(0,2,37,Math.PI*1.14,Math.PI*1.86); g.stroke();
  [-24,-12,0,12,24].forEach(function(x){ var y=-Math.sqrt(Math.max(0,37*37-x*x))+4;
    g.fillStyle=o.c2; g.fillRect(x-2.4,y-9,4.8,11);
    PP.circ(g,x,y-11,3.6); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)'); });
  if(o.detail){ g.strokeStyle='rgba(94,200,230,.8)'; g.lineWidth=3; g.beginPath();
    g.moveTo(-30,4); g.quadraticCurveTo(-15,-2,0,4); g.quadraticCurveTo(15,10,30,4); g.stroke(); } },
bamboo:function(g,p,o){ [-18,-6,7,19].forEach(function(x,i){ var h=58-i*5;
    PP.rr(g,x-4.4,-h,8.8,h,4); PP.fillStroke(g,i%2?PP.shade(o.c1,18):o.c1,'rgba(40,30,60,.45)');
    g.strokeStyle='rgba(40,90,50,.65)'; g.lineWidth=2.4;
    for(var y=-14;y>-h;y-=15){ g.beginPath(); g.moveTo(x-4.4,y); g.lineTo(x+4.4,y); g.stroke(); }
    PP.ell(g,x+11,-h+4,11,4.4); PP.fillStroke(g,o.c2,'rgba(40,30,60,.3)');
    PP.ell(g,x-11,-h+12,10,4); PP.fillStroke(g,PP.shade(o.c2,-18),'rgba(40,30,60,.3)'); }); },
fan:function(g,p,o){ for(var i=0;i<7;i++){ var a=Math.PI*(1.08+i*0.14);
    PP.tri(g,0,-8,Math.cos(a)*36,-8+Math.sin(a)*36,Math.cos(a+0.14)*36,-8+Math.sin(a+0.14)*36);
    PP.fillStroke(g,i%2?o.c2:o.c1,'rgba(40,30,60,.4)'); }
  g.strokeStyle='#a9713f'; g.lineWidth=2.6;
  for(var k=0;k<=7;k++){ var b=Math.PI*(1.08+k*0.14); g.beginPath();
    g.moveTo(0,-8); g.lineTo(Math.cos(b)*36,-8+Math.sin(b)*36); g.stroke(); }
  PP.circ(g,0,-8,5); PP.fillStroke(g,'#c98a2e','rgba(40,30,60,.45)');
  if(o.detail){ PP.circ(g,0,-34,6); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.35)'); } },
fountain:function(g,p,o){ PP.ell(g,0,-8,32,10); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.ell(g,0,-11,27,7.5); PP.fillStroke(g,o.c2);
  g.fillStyle=o.c1; g.fillRect(-4,-34,8,24);
  PP.ell(g,0,-36,17,6); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.ell(g,0,-38,13,4.4); PP.fillStroke(g,o.c2);
  g.strokeStyle='rgba(94,200,230,.9)'; g.lineWidth=3; g.lineCap='round';
  [-1,0,1].forEach(function(s){ g.beginPath(); g.moveTo(0,-48);
    g.quadraticCurveTo(s*16,-52,s*22,-14); g.stroke(); });
  PP.circ(g,0,-50,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  if(o.detail){ g.fillStyle='rgba(255,255,255,.9)';
    [[-22,-16],[22,-16],[0,-44]].forEach(function(q){ PP.circ(g,q[0],q[1],2.6); g.fill(); }); } },
volcano:function(g,p,o){ PP.poly(g,[-34,0,-12,-48,12,-48,34,0]);
  PP.fillStroke(g,PP.grad(g,0,-48,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  PP.ell(g,0,-48,13,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.strokeStyle=o.c2; g.lineWidth=6; g.lineCap='round'; g.beginPath();
  g.moveTo(-4,-46); g.quadraticCurveTo(-10,-28,-6,-8); g.stroke();
  g.lineWidth=4; g.beginPath(); g.moveTo(7,-46); g.quadraticCurveTo(13,-30,10,-14); g.stroke();
  if(o.detail){ g.fillStyle='rgba(200,200,210,.75)';
    [[-6,-60,7],[4,-70,9],[14,-60,6]].forEach(function(q){ PP.circ(g,q[0],q[1],q[2]); g.fill(); }); } },
anvil:function(g,p,o){ PP.poly(g,[-30,-38,14,-38,32,-30,14,-24,8,-18,8,-8,16,-8,16,0,-16,0,-16,-8,-8,-8,-8,-24,-22,-30]);
  PP.fillStroke(g,PP.grad(g,0,-38,0,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.55)');
  PP.rr(g,-20,-6,40,6,2); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.45)');
  if(o.detail){ PP.starPath(g,20,-46,7,4,0.35); PP.fillStroke(g,'#ffe45e'); } },
hammer:function(g,p,o){ g.save(); g.translate(0,-30); g.rotate(0.55);
  g.fillStyle=o.c2; PP.rr(g,-4,-6,8,42,3); g.fill();
  PP.rr(g,-24,-26,48,20,5); PP.fillStroke(g,PP.grad(g,0,-26,-6,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.55)');
  PP.rr(g,-24,-26,10,20,4); PP.fillStroke(g,PP.shade(o.c1,-25));
  g.restore();
  if(o.detail){ PP.starPath(g,-24,-58,7,4,0.35); PP.fillStroke(g,'#ffe45e'); } },
crystal:function(g,p,o){ [[0,-62,15],[-18,-42,11],[18,-46,12]].forEach(function(q){
    PP.poly(g,[q[0]-q[2],0,q[0]-q[2]*0.6,q[1]+16,q[0],q[1],q[0]+q[2]*0.6,q[1]+16,q[0]+q[2],0]);
    PP.fillStroke(g,PP.grad(g,0,q[1],0,o.c2,o.c1),'rgba(40,30,60,.45)');
    PP.poly(g,[q[0],q[1],q[0]+q[2]*0.6,q[1]+16,q[0]+q[2],0,q[0],0]);
    PP.fillStroke(g,PP.shade(o.c1,-22)); });
  PP.ell(g,0,-2,28,6); PP.fillStroke(g,'#5d4a7a','rgba(40,30,60,.4)');
  if(o.detail){ PP.starPath(g,14,-58,7,4,0.35); PP.fillStroke(g,'#ffffff'); } },
gate:function(g,p,o){ g.fillStyle=o.c1; g.fillRect(-26,-52,9,52); g.fillRect(17,-52,9,52);
  PP.rr(g,-34,-64,68,11,4); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,-28,-44,56,8,3); PP.fillStroke(g,PP.shade(o.c1,-18),'rgba(40,30,60,.45)');
  PP.rr(g,-7,-62,14,20,3); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.fillStyle='#7a2a20'; g.font='bold 12px sans-serif'; g.textAlign='center';
  g.fillText('P',0,-47);
  if(o.detail){ PP.circ(g,-21,-58,4); PP.circ(g,21,-58,4);
    PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)'); } },
moon:function(g,p,o){ g.beginPath(); g.arc(0,-36,27,Math.PI*0.32,Math.PI*1.68);
  g.quadraticCurveTo(16,-36,14,-14); g.closePath();
  PP.fillStroke(g,PP.grad(g,0,-63,-9,'#fffbe8',o.c1),'rgba(90,80,40,.45)');
  g.fillStyle='rgba(217,201,138,.8)';
  [[-12,-48,5],[-16,-30,4],[-6,-18,3.4]].forEach(function(q){ PP.circ(g,q[0],q[1],q[2]); g.fill(); });
  PP.circ(g,16,-40,2.2); PP.fillStroke(g,'#7a6a3a');
  if(o.detail){ PP.starPath(g,24,-58,8,5,0.5); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.35)'); } },
globe:function(g,p,o){ PP.circ(g,0,-38,25); PP.fillStroke(g,PP.grad(g,0,-63,-13,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  g.fillStyle=o.c2;
  PP.ell(g,-10,-46,11,8); PP.ell(g,10,-30,12,9); PP.ell(g,-4,-24,7,5); g.fill();
  g.strokeStyle='rgba(255,255,255,.55)'; g.lineWidth=2;
  PP.ell(g,0,-38,12,25); g.stroke();
  g.strokeStyle='#c98a2e'; g.lineWidth=4; g.beginPath(); g.arc(0,-38,29,-0.4,2.2); g.stroke();
  g.fillStyle='#6e4525'; g.fillRect(-3,-13,6,9);
  PP.ell(g,0,-3,17,5); PP.fillStroke(g,'#6e4525','rgba(40,30,60,.45)');
  if(o.detail){ PP.circ(g,-9,-50,4); PP.fillStroke(g,'rgba(255,255,255,.8)'); } },
castle:function(g,p,o){ PP.rr(g,-26,-40,52,40,3); PP.fillStroke(g,PP.grad(g,0,-40,0,o.c1,PP.shade(o.c1,-25)),'rgba(40,30,60,.5)');
  [-26,14].forEach(function(x){ PP.rr(g,x,-56,13,56,3);
    PP.fillStroke(g,PP.shade(o.c1,-8),'rgba(40,30,60,.5)');
    PP.tri(g,x-2,-56,x+15,-56,x+6,-72); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)'); });
  PP.rr(g,-8,-62,16,62,3); PP.fillStroke(g,PP.shade(o.c1,12),'rgba(40,30,60,.5)');
  PP.tri(g,-11,-62,11,-62,0,-80); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.rr(g,-7,-20,14,20,7); PP.fillStroke(g,'#3d3d5c','rgba(40,30,60,.45)');
  [-19,19,0].forEach(function(x){ PP.rr(g,x-4,-50+(x?6:0),8,11,4);
    PP.fillStroke(g,'#ffe9b8','rgba(40,30,60,.45)'); });
  if(o.detail){ PP.tri(g,0,-80,14,-76,0,-72); PP.fillStroke(g,'#e05260'); } },
cupcake:function(g,p,o){ PP.poly(g,[-20,-26,20,-26,14,0,-14,0]);
  PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.5)');
  g.strokeStyle='rgba(160,110,30,.7)'; g.lineWidth=2.6;
  [-12,-4,4,12].forEach(function(x){ g.beginPath(); g.moveTo(x,-25); g.lineTo(x*0.7,-2); g.stroke(); });
  [[-14,-30,12],[14,-30,12],[0,-40,15],[0,-52,10]].forEach(function(q){
    PP.circ(g,q[0],q[1],q[2]); PP.fillStroke(g,PP.grad(g,0,q[1]-q[2],q[1]+q[2],o.c2,o.c1),'rgba(40,30,60,.4)'); });
  if(o.detail){ PP.circ(g,0,-64,7); PP.fillStroke(g,'#e05260','rgba(40,30,60,.45)');
    g.strokeStyle='#3e7d4c'; g.lineWidth=2.6; g.beginPath();
    g.moveTo(0,-70); g.quadraticCurveTo(5,-77,10,-76); g.stroke(); } },
lollipop:function(g,p,o){ g.fillStyle='#ffffff'; g.fillRect(-3,-34,6,34);
  PP.circ(g,0,-50,24); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.strokeStyle=o.c1; g.lineWidth=7; g.lineCap='round';
  [19,12,5].forEach(function(r,i){ g.beginPath();
    g.arc(0,-50,r,i*1.2,i*1.2+4.2); g.stroke(); });
  PP.circ(g,0,-50,4); PP.fillStroke(g,o.c1);
  if(o.detail){ PP.tri(g,0,-26,-14,-16,-3,-14); PP.fillStroke(g,'#3aa7c9','rgba(40,30,60,.4)');
    PP.tri(g,0,-26,14,-16,3,-14); PP.fillStroke(g,'#3aa7c9','rgba(40,30,60,.4)'); } },
ferris:function(g,p,o){ g.strokeStyle='#8d99ae'; g.lineWidth=5; g.lineCap='round'; g.beginPath();
  g.moveTo(0,-40); g.lineTo(-24,0); g.moveTo(0,-40); g.lineTo(24,0); g.stroke();
  PP.circ(g,0,-40,31); g.strokeStyle=o.c1; g.lineWidth=4; g.stroke();
  PP.circ(g,0,-40,21); g.strokeStyle=PP.shade(o.c1,-15); g.lineWidth=2.6; g.stroke();
  var cols=['#e05260','#f2c94c','#3aa7c9','#5da24a','#7a5af8','#f27ab0','#f28c3b','#3ad9c9'];
  for(var i=0;i<8;i++){ var a=i*Math.PI/4;
    var x=Math.cos(a)*31, y=-40+Math.sin(a)*31;
    g.strokeStyle='rgba(40,30,60,.5)'; g.lineWidth=2; g.beginPath();
    g.moveTo(0,-40); g.lineTo(x,y); g.stroke();
    PP.rr(g,x-7,y-2,14,11,4); PP.fillStroke(g,cols[i],'rgba(40,30,60,.45)'); }
  PP.circ(g,0,-40,6); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)'); },
crown:function(g,p,o){ PP.poly(g,[-28,-8,-28,-40,-13,-24,0,-48,13,-24,28,-40,28,-8]);
  PP.fillStroke(g,PP.grad(g,0,-48,-8,PP.shade(o.c1,35),o.c1),'rgba(40,30,60,.5)');
  PP.rr(g,-28,-12,56,12,4); PP.fillStroke(g,PP.shade(o.c1,-18),'rgba(40,30,60,.5)');
  [[-28,-44],[0,-52],[28,-44]].forEach(function(q){ PP.circ(g,q[0],q[1],6);
    PP.fillStroke(g,o.c1,'rgba(40,30,60,.45)'); });
  PP.circ(g,0,-24,7); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.circ(g,-16,-20,4.6); PP.fillStroke(g,'#3aa7c9');
  PP.circ(g,16,-20,4.6); PP.fillStroke(g,'#5da24a');
  if(o.detail){ PP.starPath(g,0,-24,3.6,5,0.5); PP.fillStroke(g,'#ffffff'); } },
hat:function(g,p,o){ PP.ell(g,0,-8,32,9); PP.fillStroke(g,o.c1,'rgba(40,30,60,.55)');
  PP.poly(g,[-19,-10,-16,-56,16,-56,19,-10]);
  PP.fillStroke(g,PP.grad(g,0,-56,-10,PP.shade(o.c1,28),o.c1),'rgba(40,30,60,.55)');
  PP.rr(g,-18,-24,36,13,3); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  PP.rr(g,-6,-22,12,9,2); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.45)');
  if(o.detail){ PP.circ(g,0,-18,2.6); PP.fillStroke(g,'#7a5a1a'); } },
well:function(g,p,o){ PP.rr(g,-24,-26,48,26,4); PP.fillStroke(g,PP.grad(g,0,-26,0,o.c1,PP.shade(o.c1,-25)),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(40,30,60,.4)'; g.lineWidth=2.2;
  g.beginPath(); g.moveTo(-24,-14); g.lineTo(24,-14);
  g.moveTo(-8,-26); g.lineTo(-8,-14); g.moveTo(9,-14); g.lineTo(9,0); g.stroke();
  PP.ell(g,0,-26,24,6); PP.fillStroke(g,'#3d5a80','rgba(40,30,60,.45)');
  g.fillStyle=o.c2; g.fillRect(-27,-56,6,32); g.fillRect(21,-56,6,32);
  PP.tri(g,-32,-54,32,-54,0,-72); PP.fillStroke(g,'#c0392b','rgba(40,30,60,.5)');
  g.strokeStyle='#6e4525'; g.lineWidth=3; g.beginPath(); g.moveTo(0,-54); g.lineTo(0,-38); g.stroke();
  if(o.detail){ PP.poly(g,[-8,-38,8,-38,6,-27,-6,-27]);
    PP.fillStroke(g,'#a9713f','rgba(40,30,60,.45)'); } },
gem:function(g,p,o){ PP.poly(g,[-26,-38,-10,-56,12,-56,27,-38,0,-2]);
  PP.fillStroke(g,PP.grad(g,0,-56,-2,o.c2,o.c1),'rgba(40,30,60,.45)');
  PP.poly(g,[-26,-38,27,-38,12,-56,-10,-56]); PP.fillStroke(g,PP.shade(o.c1,25));
  PP.poly(g,[0,-2,-13,-38,13,-38]); PP.fillStroke(g,PP.shade(o.c1,-18));
  g.strokeStyle='rgba(255,255,255,.85)'; g.lineWidth=2.2; g.beginPath();
  g.moveTo(-26,-38); g.lineTo(27,-38); g.moveTo(-10,-56); g.lineTo(-13,-38);
  g.moveTo(12,-56); g.lineTo(13,-38); g.stroke();
  if(o.detail){ PP.starPath(g,20,-58,8,4,0.35); PP.fillStroke(g,'#ffffff'); } },
cave:function(g,p,o){ PP.poly(g,[-34,0,-28,-34,-10,-52,12,-50,30,-30,34,0]);
  PP.fillStroke(g,PP.grad(g,0,-52,0,PP.shade(o.c1,22),o.c1),'rgba(40,30,60,.55)');
  g.beginPath(); g.arc(0,0,19,Math.PI,0); g.closePath(); PP.fillStroke(g,o.c2);
  g.fillStyle='rgba(255,255,255,.28)';
  PP.poly(g,[-28,-34,-10,-52,-14,-30]); PP.poly(g,[12,-50,30,-30,14,-28]); g.fill();
  if(o.detail){ PP.circ(g,-6,-12,2.6); PP.circ(g,7,-12,2.6);
    PP.fillStroke(g,'#ffe45e'); } },
pumpkin:function(g,p,o){ [-16,0,16].forEach(function(x,i){
    PP.ell(g,x,-22,i===1?19:15,20);
    PP.fillStroke(g,PP.grad(g,0,-42,-2,PP.shade(o.c1,i===1?28:8),o.c1),'rgba(40,30,60,.45)'); });
  g.strokeStyle=o.c2; g.lineWidth=7; g.lineCap='round'; g.beginPath();
  g.moveTo(0,-40); g.quadraticCurveTo(3,-50,11,-52); g.stroke();
  PP.ell(g,15,-48,10,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.35)');
  if(o.detail){ PP.tri(g,-11,-28,-4,-28,-7,-20); PP.fillStroke(g,'#5d3418');
    PP.tri(g,11,-28,4,-28,7,-20); PP.fillStroke(g,'#5d3418');
    g.strokeStyle='#5d3418'; g.lineWidth=3; g.beginPath();
    g.arc(0,-18,10,0.15*Math.PI,0.85*Math.PI); g.stroke(); } },
scarecrow:function(g,p,o){ g.fillStyle='#6e4525'; g.fillRect(-3,-46,6,46);
  g.save(); g.translate(0,-40); g.rotate(0.08); g.fillRect(-30,-3,60,6); g.restore();
  PP.poly(g,[-15,-46,15,-46,19,-14,-19,-14]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(255,255,255,.7)'; g.lineWidth=3;
  [-8,0,8].forEach(function(x){ g.beginPath(); g.moveTo(x,-45); g.lineTo(x*1.2,-15); g.stroke(); });
  PP.circ(g,0,-56,13); PP.fillStroke(g,'#f2d492','rgba(40,30,60,.5)');
  PP.ell(g,0,-64,24,6); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.rr(g,-12,-78,24,15,4); PP.fillStroke(g,PP.shade(o.c1,-15),'rgba(40,30,60,.5)');
  PP.circ(g,-4,-57,2); PP.circ(g,5,-57,2); PP.fillStroke(g,'#3d3d5c');
  g.strokeStyle='#f2c94c'; g.lineWidth=3; g.lineCap='round';
  [-30,30].forEach(function(x){ g.beginPath(); g.moveTo(x,-40); g.lineTo(x+6,-30);
    g.moveTo(x,-40); g.lineTo(x-4,-29); g.stroke(); });
  if(o.detail){ PP.circ(g,17,-66,5); PP.fillStroke(g,'#3d3d5c');
    PP.tri(g,21,-66,28,-63,21,-61); PP.fillStroke(g,'#f28c3b'); } },
cart:function(g,p,o){ PP.poly(g,[-28,-40,28,-40,22,-14,-22,-14]);
  PP.fillStroke(g,PP.grad(g,0,-40,-14,o.c1,PP.shade(o.c1,-28)),'rgba(40,30,60,.5)');
  g.strokeStyle='rgba(110,69,37,.75)'; g.lineWidth=3;
  [-16,0,16].forEach(function(x){ g.beginPath(); g.moveTo(x,-39); g.lineTo(x*0.8,-15); g.stroke(); });
  [[-16,-34],[2,-40],[17,-33]].forEach(function(q){ PP.circ(g,q[0],q[1],10);
    PP.fillStroke(g,'#f28c3b','rgba(40,30,60,.4)'); });
  [-18,18].forEach(function(x){ PP.circ(g,x,-8,10); g.strokeStyle='#6e4525';
    g.lineWidth=4.4; g.stroke(); PP.circ(g,x,-8,3.4); PP.fillStroke(g,o.c2); });
  g.strokeStyle='#6e4525'; g.lineWidth=4; g.beginPath();
  g.moveTo(26,-30); g.lineTo(38,-18); g.stroke(); },
guitar:function(g,p,o){ g.save(); g.translate(0,-28); g.rotate(p.v?-0.5:-0.72);
  PP.ell(g,-8,8,19,16); PP.fillStroke(g,PP.grad(g,0,-8,24,PP.shade(o.c1,28),o.c1),'rgba(40,30,60,.5)');
  PP.ell(g,6,-4,14,12); PP.fillStroke(g,PP.shade(o.c1,8),'rgba(40,30,60,.45)');
  PP.circ(g,0,2,7); PP.fillStroke(g,'#3d2415');
  g.fillStyle=o.c2; g.fillRect(12,-6,34,8);
  PP.rr(g,42,-9,12,14,3); PP.fillStroke(g,PP.shade(o.c2,-10),'rgba(40,30,60,.45)');
  g.strokeStyle='rgba(255,255,255,.8)'; g.lineWidth=1.6;
  [-2,1,4].forEach(function(y){ g.beginPath(); g.moveTo(-16,y+4); g.lineTo(50,y); g.stroke(); });
  g.restore();
  if(o.detail && p.v===0){ PP.circ(g,-14,-52,5); PP.fillStroke(g,'#e05260','rgba(40,30,60,.4)'); } },
camera:function(g,p,o){ PP.rr(g,-28,-44,56,40,7); PP.fillStroke(g,PP.grad(g,0,-44,-4,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.55)');
  PP.rr(g,-12,-54,24,12,4); PP.fillStroke(g,PP.shade(o.c1,-12),'rgba(40,30,60,.5)');
  PP.circ(g,0,-24,16); PP.fillStroke(g,'#2a2a44','rgba(40,30,60,.55)');
  PP.circ(g,0,-24,10); PP.fillStroke(g,o.c2);
  PP.circ(g,-3,-28,4); PP.fillStroke(g,'rgba(255,255,255,.9)');
  PP.circ(g,20,-38,3.6); PP.fillStroke(g,'#ffe45e');
  PP.rr(g,-24,-40,11,8,2); PP.fillStroke(g,'#bde8f5','rgba(40,30,60,.4)');
  if(o.detail){ PP.starPath(g,24,-52,7,4,0.35); PP.fillStroke(g,'#ffffff'); } },
statue:function(g,p,o){ PP.rr(g,-18,-14,36,14,3); PP.fillStroke(g,PP.shade(o.c1,-25),'rgba(40,30,60,.5)');
  PP.poly(g,[-10,-14,-7,-44,7,-44,10,-14]); PP.fillStroke(g,PP.grad(g,0,-44,-14,o.c1,o.c2),'rgba(40,30,60,.5)');
  PP.circ(g,0,-54,10); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  PP.ell(g,-17,-36,7,16); PP.fillStroke(g,PP.shade(o.c1,-12),'rgba(40,30,60,.45)');
  PP.ell(g,17,-36,7,16); PP.fillStroke(g,PP.shade(o.c1,-12),'rgba(40,30,60,.45)');
  g.strokeStyle='rgba(40,30,60,.45)'; g.lineWidth=2.4; g.beginPath();
  g.moveTo(-7,-38); g.quadraticCurveTo(0,-30,7,-38); g.stroke();
  if(o.detail){ PP.starPath(g,0,-70,8,5,0.5); PP.fillStroke(g,'#f2c94c','rgba(40,30,60,.4)'); } },
airship:function(g,p,o){ PP.ell(g,0,-44,34,17); PP.fillStroke(g,PP.grad(g,0,-61,-27,PP.shade(o.c1,35),o.c1),'rgba(40,30,60,.5)');
  g.save(); PP.ell(g,0,-44,34,17); g.clip(); g.fillStyle=o.c2; g.fillRect(-34,-50,68,7); g.fillRect(-6,-62,12,36); g.restore();
  PP.poly(g,[-30,-52,-44,-66,-42,-44,-30,-40]); PP.fillStroke(g,o.c2,'rgba(40,30,60,.5)');
  PP.poly(g,[-30,-36,-42,-24,-28,-30]); PP.fillStroke(g,PP.shade(o.c2,-20),'rgba(40,30,60,.5)');
  PP.rr(g,-13,-26,26,11,4); PP.fillStroke(g,'#8a5a2e','rgba(40,30,60,.55)');
  [-8,0,8].forEach(function(x){ PP.circ(g,x,-20.5,3); PP.fillStroke(g,'#bde8f5'); });
  g.strokeStyle='rgba(40,30,60,.6)'; g.lineWidth=2; g.beginPath();
  g.moveTo(-16,-32); g.lineTo(-10,-26); g.moveTo(16,-32); g.lineTo(10,-26); g.stroke();
  PP.circ(g,24,-44,5); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.45)');
  if(o.detail){ PP.starPath(g,24,-44,3.4,5,0.5); PP.fillStroke(g,'#e05260'); } },
peacock:function(g,p,o){ for(var i=0;i<7;i++){ var a=-Math.PI/2+(i-3)*0.34;
    var ex=Math.cos(a)*34, ey=-16+Math.sin(a)*40;
    g.strokeStyle=PP.shade(o.c1,-15); g.lineWidth=4; g.lineCap='round'; g.beginPath();
    g.moveTo(0,-14); g.quadraticCurveTo(ex*0.55,ey+16,ex,ey); g.stroke();
    PP.ell(g,ex,ey,7.5,10); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
    PP.ell(g,ex,ey,4,6); PP.fillStroke(g,'#7a5af8');
    PP.circ(g,ex,ey-1,2.2); PP.fillStroke(g,'#ffe45e'); }
  PP.ell(g,0,-16,12,15); PP.fillStroke(g,PP.grad(g,0,-31,-1,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.circ(g,0,-36,7.5); PP.fillStroke(g,o.c1,'rgba(40,30,60,.5)');
  [-6,0,6].forEach(function(x){ g.strokeStyle=o.c1; g.lineWidth=2.2; g.beginPath();
    g.moveTo(x*0.4,-42); g.lineTo(x,-52); g.stroke();
    PP.circ(g,x,-54,3); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.4)'); });
  PP.tri(g,6,-37,15,-34,6,-31); PP.fillStroke(g,'#f28c3b');
  PP.circ(g,2.5,-38,1.8); PP.fillStroke(g,'#22223a');
  g.strokeStyle='#c98a2e'; g.lineWidth=3; g.beginPath();
  g.moveTo(-5,-3); g.lineTo(-5,0); g.moveTo(5,-3); g.lineTo(5,0); g.stroke(); },
elephant:function(g,p,o){ PP.ell(g,-4,-26,27,19); PP.fillStroke(g,PP.grad(g,0,-45,-7,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.circ(g,20,-36,14); PP.fillStroke(g,PP.shade(o.c1,12),'rgba(40,30,60,.5)');
  PP.ell(g,12,-34,9,13); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.strokeStyle=PP.shade(o.c1,-8); g.lineWidth=9; g.lineCap='round'; g.beginPath();
  g.moveTo(30,-32); g.quadraticCurveTo(42,-22,36,-6); g.stroke();
  PP.poly(g,[24,-24,34,-20,25,-15]); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.4)');
  PP.circ(g,23,-40,2.4); PP.fillStroke(g,'#22223a');
  [-20,8].forEach(function(x){ PP.rr(g,x-6,-16,12,16,4);
    PP.fillStroke(g,PP.shade(o.c1,-14),'rgba(40,30,60,.5)'); });
  g.strokeStyle=PP.shade(o.c1,-25); g.lineWidth=4; g.beginPath();
  g.moveTo(-30,-34); g.quadraticCurveTo(-38,-20,-34,-10); g.stroke();
  if(o.detail){ PP.rr(g,-18,-50,24,12,4); PP.fillStroke(g,'#e05260','rgba(40,30,60,.5)');
    PP.starPath(g,-6,-44,4.6,5,0.5); PP.fillStroke(g,'#ffe45e'); } },
carousel:function(g,p,o){ PP.poly(g,[-32,-48,32,-48,0,-74]); PP.fillStroke(g,PP.grad(g,0,-74,-48,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  g.save(); PP.poly(g,[-32,-48,32,-48,0,-74]); g.clip(); g.fillStyle='#ffffff';
  [-24,-8,8].forEach(function(x){ PP.poly(g,[x,-48,x+9,-48,0,-74]); g.fill(); }); g.restore();
  PP.circ(g,0,-76,5); PP.fillStroke(g,o.c2,'rgba(40,30,60,.45)');
  g.fillStyle='#8a5a2e'; g.fillRect(-3,-48,6,44);
  [-24,0,24].forEach(function(x,i){ g.strokeStyle='#c98a2e'; g.lineWidth=3; g.beginPath();
    g.moveTo(x,-48); g.lineTo(x,-8); g.stroke();
    PP.ell(g,x,-24+(i%2)*7,11,7); PP.fillStroke(g,['#ffffff','#f2a8c0','#bde8f5'][i],'rgba(40,30,60,.5)');
    PP.circ(g,x+10,-30+(i%2)*7,5); PP.fillStroke(g,['#ffffff','#f2a8c0','#bde8f5'][i],'rgba(40,30,60,.5)');
    PP.tri(g,x+13,-34+(i%2)*7,x+19,-31+(i%2)*7,x+13,-28+(i%2)*7); PP.fillStroke(g,'#f28c3b'); });
  PP.ell(g,0,-3,34,6); PP.fillStroke(g,'#7a5af8','rgba(40,30,60,.5)');
  if(o.detail){ [-20,0,20].forEach(function(x){ PP.circ(g,x,-50,3.4); PP.fillStroke(g,'#ffe45e'); }); } },
pyramid:function(g,p,o){ PP.poly(g,[-36,0,0,-58,36,0]); PP.fillStroke(g,PP.grad(g,0,-58,0,PP.shade(o.c1,25),o.c1),'rgba(40,30,60,.5)');
  PP.poly(g,[0,-58,36,0,4,0]); PP.fillStroke(g,PP.shade(o.c1,-38));
  g.strokeStyle='rgba(110,75,30,.55)'; g.lineWidth=2.2;
  [-44,-32,-20,-9].forEach(function(y){ var wdt=36*(1+y/58);
    g.beginPath(); g.moveTo(-wdt,y); g.lineTo(wdt,y); g.stroke(); });
  PP.poly(g,[-7,0,0,-15,7,0]); PP.fillStroke(g,'#5d3418','rgba(40,30,60,.55)');
  PP.circ(g,0,-58,6); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.45)');
  if(o.detail){ PP.starPath(g,0,-58,3.6,5,0.5); PP.fillStroke(g,'#f28c3b'); } },
waterfall:function(g,p,o){ PP.poly(g,[-34,0,-30,-56,-8,-64,14,-58,32,-40,34,0]);
  PP.fillStroke(g,PP.grad(g,0,-64,0,'#8d99ae','#5d6b82'),'rgba(40,30,60,.5)');
  PP.ell(g,0,-58,20,7); PP.fillStroke(g,o.c1,'rgba(40,30,60,.4)');
  var wg=g.createLinearGradient(0,-58,0,-4); wg.addColorStop(0,'#ffffff'); wg.addColorStop(1,o.c1);
  PP.poly(g,[-11,-58,11,-58,15,-6,-15,-6]); PP.fillStroke(g,wg,'rgba(40,30,60,.35)');
  g.strokeStyle='rgba(58,167,201,.75)'; g.lineWidth=2.6; g.lineCap='round';
  [-6,0,6].forEach(function(x){ g.beginPath(); g.moveTo(x,-54);
    g.quadraticCurveTo(x+3,-32,x,-10); g.stroke(); });
  PP.ell(g,0,-3,30,6.5); PP.fillStroke(g,o.c1,'rgba(40,30,60,.4)');
  PP.ell(g,0,-3,18,3.6); PP.fillStroke(g,'rgba(255,255,255,.8)');
  [-24,24].forEach(function(x){ PP.circ(g,x,-52,8); PP.fillStroke(g,'#3e9e5c','rgba(40,30,60,.4)'); });
  if(o.detail){ g.strokeStyle='rgba(242,122,176,.85)'; g.lineWidth=4; g.beginPath();
    g.arc(0,-8,26,Math.PI*1.15,Math.PI*1.85); g.stroke(); } },
greenhouse:function(g,p,o){ PP.poly(g,[-30,0,-30,-26,-16,-48,16,-48,30,-26,30,0]);
  PP.fillStroke(g,'rgba(189,232,216,.75)','rgba(40,80,60,.6)');
  g.strokeStyle='rgba(46,110,80,.8)'; g.lineWidth=3;
  g.beginPath(); g.moveTo(-30,-26); g.lineTo(30,-26); g.moveTo(0,-48); g.lineTo(0,0);
  g.moveTo(-16,-48); g.lineTo(-16,0); g.moveTo(16,-48); g.lineTo(16,0); g.stroke();
  [-18,0,18].forEach(function(x,i){ PP.circ(g,x,-14,9);
    PP.fillStroke(g,['#3e9e5c','#5da24a','#2f7d4c'][i],'rgba(40,30,60,.4)');
    PP.circ(g,x,-24,3.4); PP.fillStroke(g,['#f27ab0','#ffe45e','#f28c3b'][i]); });
  PP.rr(g,-8,-20,16,20,3); PP.fillStroke(g,'rgba(255,248,230,.9)','rgba(46,110,80,.7)');
  PP.circ(g,5,-10,2); PP.fillStroke(g,'#c98a2e');
  if(o.detail){ PP.circ(g,0,-54,5); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.4)'); } },
iceberg:function(g,p,o){ PP.poly(g,[-36,0,-28,-26,-14,-20,-8,-52,6,-64,16,-38,28,-44,36,-18,34,0]);
  PP.fillStroke(g,PP.grad(g,0,-64,0,'#ffffff',o.c2),'rgba(60,90,130,.55)');
  PP.poly(g,[6,-64,16,-38,4,-30,-2,-48]); PP.fillStroke(g,'rgba(122,184,232,.55)');
  PP.poly(g,[-28,-26,-14,-20,-18,-4,-32,-6]); PP.fillStroke(g,'rgba(122,184,232,.45)');
  g.strokeStyle='rgba(90,140,190,.7)'; g.lineWidth=2.2;
  g.beginPath(); g.moveTo(-8,-52); g.lineTo(-2,-30); g.lineTo(8,-18);
  g.moveTo(16,-38); g.lineTo(20,-16); g.stroke();
  PP.ell(g,0,-2,38,5.5); PP.fillStroke(g,'rgba(94,200,230,.75)','rgba(60,90,130,.4)');
  if(o.detail){ PP.circ(g,22,-52,4.6); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.4)');
    PP.tri(g,26,-52,33,-50,26,-48); PP.fillStroke(g,'#f28c3b'); } },
totem:function(g,p,o){ var cols=[o.c1,o.c2,'#f2c94c','#5da24a'];
  for(var i=0;i<4;i++){ var y=-14-i*15, wdt=17-(i%2)*3;
    PP.rr(g,-wdt,y-13,wdt*2,15,5); PP.fillStroke(g,cols[i],'rgba(40,30,60,.55)');
    PP.circ(g,-6,y-6,2.8); PP.circ(g,6,y-6,2.8); PP.fillStroke(g,'#fff8e6');
    PP.circ(g,-6,y-6,1.3); PP.circ(g,6,y-6,1.3); PP.fillStroke(g,'#22223a');
    g.strokeStyle='rgba(40,30,60,.65)'; g.lineWidth=2.2; g.beginPath();
    if(i%2) g.arc(0,y-1,5,Math.PI*1.1,Math.PI*1.9); else g.arc(0,y-6,5,Math.PI*0.15,Math.PI*0.85);
    g.stroke(); }
  [-1,1].forEach(function(sd){ PP.poly(g,[sd*14,-62,sd*34,-74,sd*30,-56,sd*15,-54]);
    PP.fillStroke(g,'#e05260','rgba(40,30,60,.5)'); });
  PP.rr(g,-20,-4,40,5,2); PP.fillStroke(g,'#8a5a2e','rgba(40,30,60,.5)'); },
piano:function(g,p,o){ PP.poly(g,[-32,-34,14,-34,34,-26,34,-14,2,-14,-6,-8,-32,-8]);
  PP.fillStroke(g,PP.grad(g,0,-34,-8,PP.shade(o.c1,35),o.c1),'rgba(20,18,40,.6)');
  PP.poly(g,[-30,-34,8,-62,26,-58,12,-34]); PP.fillStroke(g,PP.shade(o.c1,18),'rgba(20,18,40,.55)');
  g.strokeStyle='#c98a2e'; g.lineWidth=3; g.beginPath(); g.moveTo(20,-56); g.lineTo(28,-34); g.stroke();
  PP.rr(g,-32,-16,44,8,2); PP.fillStroke(g,'#ffffff','rgba(40,30,60,.5)');
  g.fillStyle='#22223a'; for(var i=0;i<9;i++) g.fillRect(-29+i*4.6,-16,2.4,5);
  [-24,26].forEach(function(x){ g.fillStyle=o.c1; g.fillRect(x-2.4,-9,4.8,9); });
  PP.ell(g,-2,-2,7,3); PP.fillStroke(g,'#c98a2e');
  if(o.detail){ PP.circ(g,-18,-44,4); PP.fillStroke(g,'#ffe45e');
    g.strokeStyle='#ffe45e'; g.lineWidth=2.4; g.beginPath();
    g.moveTo(-14,-44); g.lineTo(-14,-56); g.stroke(); } },
flamingo:function(g,p,o){ PP.ell(g,-4,-34,22,13); PP.fillStroke(g,PP.grad(g,0,-47,-21,PP.shade(o.c1,30),o.c1),'rgba(40,30,60,.5)');
  PP.ell(g,-8,-36,13,8); PP.fillStroke(g,o.c2,'rgba(40,30,60,.4)');
  g.strokeStyle=o.c1; g.lineWidth=8; g.lineCap='round'; g.beginPath();
  g.moveTo(14,-40); g.quadraticCurveTo(26,-56,16,-66); g.stroke();
  PP.circ(g,15,-67,7); PP.fillStroke(g,PP.shade(o.c1,18),'rgba(40,30,60,.5)');
  PP.poly(g,[20,-70,34,-64,21,-60]); PP.fillStroke(g,'#fff8e6','rgba(40,30,60,.45)');
  PP.poly(g,[29,-66,34,-64,28,-61]); PP.fillStroke(g,'#22223a');
  PP.circ(g,16,-69,1.9); PP.fillStroke(g,'#22223a');
  g.strokeStyle=PP.shade(o.c1,-25); g.lineWidth=3.4; g.beginPath();
  g.moveTo(-6,-22); g.lineTo(-6,0); g.moveTo(4,-22); g.lineTo(12,-12); g.lineTo(4,-8); g.stroke();
  if(o.detail){ PP.circ(g,-24,-44,4.6); PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.4)'); } },
saxophone:function(g,p,o){ g.strokeStyle=o.c1; g.lineCap='round';
  g.lineWidth=10; g.beginPath(); g.moveTo(8,-62);
  g.quadraticCurveTo(-16,-52,-14,-26); g.quadraticCurveTo(-13,-8,6,-8); g.stroke();
  g.lineWidth=8; g.beginPath(); g.moveTo(6,-8); g.lineTo(20,-20); g.stroke();
  PP.poly(g,[16,-30,34,-38,36,-16,20,-12]); PP.fillStroke(g,PP.grad(g,0,-38,-12,PP.shade(o.c1,35),o.c1),'rgba(90,60,20,.55)');
  PP.ell(g,27,-25,6,11); PP.fillStroke(g,'#8a5a14');
  g.strokeStyle=PP.shade(o.c1,-30); g.lineWidth=5; g.beginPath();
  g.moveTo(8,-62); g.quadraticCurveTo(18,-68,24,-62); g.stroke();
  PP.rr(g,22,-66,12,6,3); PP.fillStroke(g,'#3d3d5c');
  [-48,-38,-28].forEach(function(y){ PP.circ(g,-13,y,3.6);
    PP.fillStroke(g,'#fff3b0','rgba(90,60,20,.6)'); });
  if(o.detail){ PP.starPath(g,30,-52,5.5,4,0.35); PP.fillStroke(g,'#ffffff'); } },
};

// Draw one prop. opts: {flip, pattern, detail, alt (recolour), glyph,
// shadow ('normal'|'off'|'glow'), rotate, scale}
PP.drawProp = function(g, prop, x, y, s, opts){
  opts = opts || {};
  var c1 = opts.alt || prop.c1, c2 = opts.alt ? PP.shade(opts.alt, 55) : prop.c2;
  g.save(); g.translate(x, y);
  if(opts.shadow !== 'off'){
    // Natural footing, NOT a display plinth: a directional cast shadow
    // thrown down-right from the key light, a soft layered contact
    // shadow (wide pool + dark core) + ground tuft, so props stand in
    // the scene with real depth. Only the HERO gets a plinth (gold, in
    // render.js) — a disc under every prop read as a shop-window shelf.
    var seed = Math.abs(Math.round(x*7 + y*13)) % 5;
    g.save(); g.translate(15*s, 5.5*s); g.scale(1, 0.24);
    var cast = g.createRadialGradient(0, 0, 2, 0, 0, 36*s);
    cast.addColorStop(0, opts.shadow === 'glow'
      ? 'rgba(224,82,96,.34)' : 'rgba(28,22,58,.30)');
    cast.addColorStop(0.62, opts.shadow === 'glow'
      ? 'rgba(224,82,96,.16)' : 'rgba(28,22,58,.15)');
    cast.addColorStop(1, 'rgba(28,22,58,0)');
    g.fillStyle = cast; PP.circ(g, 0, 0, 36*s); g.fill(); g.restore();
    // warm bounce light pooling in front of the feet
    g.save(); g.translate(-4*s, 6*s); g.scale(1, 0.26);
    var bounce = g.createRadialGradient(0, 0, 1, 0, 0, 26*s);
    bounce.addColorStop(0, 'rgba(255,242,205,.30)');
    bounce.addColorStop(1, 'rgba(255,242,205,0)');
    g.fillStyle = bounce; PP.circ(g, 0, 0, 26*s); g.fill(); g.restore();
    PP.ell(g, 4*s, 4*s, 29*s, 7*s);
    g.fillStyle = opts.shadow === 'glow' ? 'rgba(224,82,96,.55)' : 'rgba(30,25,55,.26)';
    g.fill();
    PP.ell(g, 2*s, 3*s, 22*s, 5.2*s);
    g.fillStyle = opts.shadow === 'glow' ? 'rgba(224,82,96,.78)' : 'rgba(26,20,50,.46)';
    g.fill();
    g.strokeStyle = 'rgba(46,90,52,.55)'; g.lineWidth = 2*s; g.lineCap='round';
    for(var tu=0;tu<5;tu++){ var tx2 = (-22+tu*11+seed)*s;
      g.beginPath(); g.moveTo(tx2, 3*s);
      g.quadraticCurveTo(tx2-2*s, -3*s, tx2-(3+seed)*s, -(6+((tu+seed)%3)*2.4)*s);
      g.stroke(); }
    g.fillStyle = 'rgba(255,250,235,.5)';
    PP.ell(g, -16*s, 3.4*s, 5*s, 2*s); g.fill();
    PP.ell(g, 17*s, 3.8*s, 4*s, 1.7*s); g.fill();
  }
  g.scale((opts.flip ? -1 : 1) * s, s);
  if(opts.rotate) g.rotate(opts.rotate);
  var painter = PP.PAINTERS[prop.kind];
  if(painter){
    // depth comes from the layered contact shadow + sheen (shadowBlur
    // per prop would halve the frame rate — measured, not guessed)
    painter(g, prop, {c1:c1, c2:c2, detail: opts.detail !== false});
    // form shading, same key light for every prop (upper left): a
    // bright sheen kiss on the lit side and a soft indigo shade mass
    // low-right, so flat vector fills read as rounded, lit objects
    // even at thumbnail size. Deterministic, identical in both panels.
    if(opts.shadow !== 'off'){
      var sheen = g.createRadialGradient(-12,-47,1,-12,-47,27);
      sheen.addColorStop(0,'rgba(255,255,255,.34)');
      sheen.addColorStop(0.55,'rgba(255,255,255,.13)');
      sheen.addColorStop(1,'rgba(255,255,255,0)');
      g.fillStyle = sheen; PP.ell(g,-12,-41,17,22); g.fill();
      var formShade = g.createRadialGradient(13,-13,1,13,-13,24);
      formShade.addColorStop(0,'rgba(24,18,54,.20)');
      formShade.addColorStop(0.6,'rgba(24,18,54,.09)');
      formShade.addColorStop(1,'rgba(24,18,54,0)');
      g.fillStyle = formShade; PP.ell(g,13,-15,16,18); g.fill();
      // crisp rim sparkle where the key light catches the top edge
      PP.starPath(g,-15,-56,4.6,4,0.34);
      g.fillStyle = 'rgba(255,255,255,.75)'; g.fill();
    }
  }
  if(opts.pattern){
    // big two-tone polka dots: unmistakable at thumbnail size
    [[-16,-18],[0,-30],[16,-18],[-8,-44],[10,-46],[0,-10]].forEach(function(q,i){
      PP.circ(g, q[0], q[1], 5.8);
      PP.fillStroke(g, i%2 ? '#ffe45e' : 'rgba(255,255,255,.95)',
        'rgba(40,30,60,.55)', 1.6); });
  }
  g.restore();
  // glyph lives inside the label pill (render.js), not as a floating badge
};

// Alpha-channel hash of a prop rendered alone: proves silhouette uniqueness.
PP.propSignature = function(prop){
  var c = document.createElement('canvas'); c.width = 96; c.height = 96;
  var g = c.getContext('2d');
  PP.drawProp(g, prop, 48, 88, 1.05, {shadow:'off', detail:true});
  var d = g.getImageData(0, 0, 96, 96).data, h = 2166136261;
  for(var i = 3; i < d.length; i += 4){
    h ^= d[i] > 40 ? 1 : 0; h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16);
};
