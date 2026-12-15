// PARALLAX POST — seeded scene generation. 4 sub-layouts rotate between
// levels inside a world; placement is organic (jittered bands, arcs,
// diagonals, clusters), never a shelf grid. Panel space: 600 x 344.
'use strict';
var PP = window.PP;
PP.PANEL_W = 600; PP.PANEL_H = 344;

PP.rng = function(seed){ var a = seed >>> 0;
  return function(){ a |= 0; a = a + 0x6D2B79F5 | 0;
    var t = Math.imul(a ^ a >>> 15, 1 | a);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
PP.shuffle = function(arr, rand){ var a = arr.slice();
  for(var i=a.length-1;i>0;i--){ var j = Math.floor(rand()*(i+1));
    var t=a[i]; a[i]=a[j]; a[j]=t; } return a; };

PP.layoutPoints = function(layout, rand){
  var pts = [], i, x, y;
  if(layout === 0){ // terraced bands: 4 ground terraces, organic x spacing
    var rows = [118, 178, 242, 316], counts = [6, 8, 8, 8];
    rows.forEach(function(ry, r){
      var xs = [];
      for(i=0;i<counts[r];i++) xs.push(44 + (PP.PANEL_W-88)*(i+0.5)/counts[r] + (rand()-0.5)*34);
      xs.sort(function(a,b){return a-b;});
      xs.forEach(function(px){ pts.push({x:px, y:ry+(rand()-0.5)*10}); });
    });
  } else if(layout === 1){ // arc plaza: tighter concentric arcs + a full
    // front row, so the plaza floor never reads empty (still 30 props)
    var arcs = [[108,6],[168,8],[232,10]];
    arcs.forEach(function(arc){
      for(i=0;i<arc[1];i++){ var t = i/(arc[1]-1);
        var ang = Math.PI*(0.08 + 0.84*t);
        x = 300 + Math.cos(Math.PI-ang)*arc[0]*1.32 + (rand()-0.5)*16;
        y = 330 - Math.sin(ang)*arc[0] + (rand()-0.5)*10;
        pts.push({x:Math.max(42,Math.min(558,x)), y:Math.max(104,Math.min(326,y))}); }
    });
    for(i=0;i<6;i++) pts.push({x:62+i*95+(rand()-0.5)*22, y:320+(rand()-0.5)*8});
  } else if(layout === 2){ // riverbank diagonal: two banks along a stream
    for(i=0;i<30;i++){ var t2 = i/29;
      var side = i%2 ? 1 : -1;
      var bx = 50 + t2*500, by = 318 - t2*196;
      x = bx + side*(34+rand()*46) + (rand()-0.5)*22;
      y = by + side*(16+rand()*26) + (rand()-0.5)*14;
      pts.push({x:Math.max(40,Math.min(560,x)), y:Math.max(100,Math.min(328,y))}); }
  } else { // cluster hamlets: 6 hamlets of 5 props
    var centers = [[105,150],[300,128],[495,150],[110,282],[300,262],[495,282]];
    centers.forEach(function(c){
      for(i=0;i<5;i++){ var a = rand()*6.283, d = i===0?0:34+rand()*38;
        pts.push({x:Math.max(40,Math.min(560,c[0]+Math.cos(a)*d*1.25)),
                  y:Math.max(100,Math.min(328,c[1]+Math.sin(a)*d*0.72))}); }
    });
  }
  return pts;
};

PP.makeScene = function(level, modeOverride){
  var wi = Math.floor((level-1) / PP.LEVELS_PER_WORLD);
  var local = (level-1) % PP.LEVELS_PER_WORLD;
  var world = PP.WORLDS[wi];
  var layout = local % PP.LAYOUTS.length;
  var mode = modeOverride || PP.MODES[(level-1) % PP.MODES.length];
  var rand = PP.rng(level * 2654435761 + 97);
  var pts = PP.layoutPoints(layout, rand);
  // themed pool, each prop at most twice per scene
  var bag = PP.shuffle(world.pool.concat(world.pool), rand);
  var objects = pts.map(function(pt, i){
    var depth = 0.60 + (pt.y - 96) / 240 * 0.44; // nearer = bigger, back row still readable
    return {propId: bag[i % bag.length], x: pt.x, y: pt.y,
      s: depth * (0.92 + rand()*0.16), glyph: Math.floor(rand()*4),
      flip: rand() < 0.3};
  });
  objects.sort(function(a,b){ return a.y - b.y; });
  // HERO object: the prop nearest panel centre-front becomes the scene's
  // star — drawn 1.58x with aura/plinth and the one big name plate, so a
  // single detailed object dominates every panel at thumbnail size.
  var heroIndex = 0, heroBest = 1e9;
  objects.forEach(function(o, i){
    var d = Math.hypot(o.x - 300, (o.y - 242) * 1.35);
    if(d < heroBest){ heroBest = d; heroIndex = i; }
  });
  var diffCount = 7 + Math.floor(local/6) + (mode.id==='festival' ? 2 : 0);
  var scene = {level:level, worldIndex:wi, local:local, world:world,
    layout:layout, mode:mode, objects:objects, heroIndex:heroIndex, diffCount:diffCount,
    backdropSeed: level * 40503 + 11};
  PP.applyMutations(scene, rand);
  return scene;
};
