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

// The IMPORTANT props of a scene: the hero plus up to 4 front-row props
// (spaced apart, unique names). Only these ever carry a name plate and
// the colour-coded glyph inside it — supporting props carry NO glyph
// badge at all, so panels stay clean and the glyph reads big. Defined
// here (before mutations.js runs) so the GLYPH mutation can be steered
// onto an important prop whose plate will actually draw the glyph.
PP.MAX_LABELS_PER_PANEL = 5;
PP.importantIndices = function(scene){
  var objects = scene.objects, heroIndex = scene.heroIndex;
  var chosen = [heroIndex], names = {};
  names[objects[heroIndex].propId] = true;
  objects.map(function(o,i){ return i; })
    .filter(function(i){ return i !== heroIndex; })
    .sort(function(a,b){ return objects[b].y - objects[a].y; })
    .forEach(function(i){
      if(chosen.length >= PP.MAX_LABELS_PER_PANEL) return;
      if(names[objects[i].propId]) return;
      var spaced = chosen.every(function(j){
        return Math.abs(objects[i].x - objects[j].x) > 112 ||
               Math.abs(objects[i].y - objects[j].y) > 48; });
      if(spaced){ chosen.push(i); names[objects[i].propId] = true; }
    });
  return chosen;
};

PP.makeScene = function(level, modeOverride){
  var wi = Math.floor((level-1) / PP.LEVELS_PER_WORLD);
  var local = (level-1) % PP.LEVELS_PER_WORLD;
  var world = PP.WORLDS[wi];
  var layout = local % PP.LAYOUTS.length;
  var mode = modeOverride || PP.MODES[(level-1) % PP.MODES.length];
  var rand = PP.rng(level * 2654435761 + 97);
  var pts = PP.layoutPoints(layout, rand);
  // Anti-overlap relaxation: every prop keeps an elliptical clearing
  // around itself, so big detailed silhouettes never merge into one
  // unreadable clump (the rival's dense-icon failure). Deterministic:
  // same seed, same spacing, both panels identical.
  for(var pass=0; pass<26; pass++){
    for(var a=0; a<pts.length; a++) for(var b=a+1; b<pts.length; b++){
      var dx = pts[b].x-pts[a].x, dy = (pts[b].y-pts[a].y)*1.55;
      var d = Math.hypot(dx, dy), minD = 66;
      if(d > 0.01 && d < minD){
        var push = (minD-d)/2, ux = dx/d, uy = dy/d;
        pts[a].x -= ux*push; pts[a].y -= uy*push/1.55;
        pts[b].x += ux*push; pts[b].y += uy*push/1.55;
      }
    }
    pts.forEach(function(pt){
      pt.x = Math.max(44, Math.min(556, pt.x));
      pt.y = Math.max(104, Math.min(326, pt.y));
    });
  }
  // Themed pool, each prop at most twice per scene. Doubled props are
  // assigned the farthest-apart pair of remaining spots first, so a
  // repeat always lands in the opposite corner from its twin — no
  // duplicate labels, no twin clumps (audited across all 400 scenes).
  var poolShuffled = PP.shuffle(world.pool, rand);
  var doubled = poolShuffled.slice(0, pts.length - world.pool.length);
  var singles = poolShuffled.slice(pts.length - world.pool.length);
  var free = pts.slice(), assigned = [];
  var ellD = function(p,q){ return Math.hypot(p.x-q.x, (p.y-q.y)*1.55); };
  doubled.forEach(function(propId){
    var bi = 0, bj = 1, best = -1;
    for(var i=0;i<free.length;i++) for(var j=i+1;j<free.length;j++){
      var score = ellD(free[i], free[j]) + rand()*36;
      if(score > best){ best = score; bi = i; bj = j; }
    }
    assigned.push({propId:propId, pt:free[bi]});
    assigned.push({propId:propId, pt:free[bj]});
    free.splice(bj,1); free.splice(bi,1);
  });
  singles.forEach(function(propId, i){
    assigned.push({propId:propId, pt:free[i]});
  });
  // Local search: swap prop ids between spots while it reduces the
  // twin-proximity penalty, so even the last pairs end up far apart.
  var twinPenalty = function(list, propId){
    var pts2 = list.filter(function(a){ return a.propId === propId; });
    if(pts2.length < 2) return 0;
    var d = ellD(pts2[0].pt, pts2[1].pt);
    return d >= 185 ? 0 : (185-d)*(185-d);
  };
  for(var swapPass=0; swapPass<28; swapPass++){
    var bestGain = 0, bestPair = null;
    for(var si=0;si<assigned.length;si++)
      for(var sj=si+1;sj<assigned.length;sj++){
        if(assigned[si].propId === assigned[sj].propId) continue;
        var before = twinPenalty(assigned, assigned[si].propId) +
                     twinPenalty(assigned, assigned[sj].propId);
        if(!before) continue;
        var tmp = assigned[si].propId;
        assigned[si].propId = assigned[sj].propId;
        assigned[sj].propId = tmp;
        var after = twinPenalty(assigned, assigned[si].propId) +
                    twinPenalty(assigned, assigned[sj].propId);
        tmp = assigned[si].propId;
        assigned[si].propId = assigned[sj].propId;
        assigned[sj].propId = tmp;
        if(before - after > bestGain){
          bestGain = before - after; bestPair = [si, sj]; }
      }
    if(!bestPair) break;
    var tmp2 = assigned[bestPair[0]].propId;
    assigned[bestPair[0]].propId = assigned[bestPair[1]].propId;
    assigned[bestPair[1]].propId = tmp2;
  }
  assigned.sort(function(a,b){ return a.pt.y - b.pt.y; });
  var objects = assigned.map(function(a){
    // Bigger everywhere: back row 0.74x, front row 1.16x — every
    // silhouette reads at contact-sheet size, hero still towers.
    var depth = 0.74 + (a.pt.y - 96) / 240 * 0.42;
    return {propId: a.propId, x: a.pt.x, y: a.pt.y,
      s: depth * (0.94 + rand()*0.12), glyph: Math.floor(rand()*4),
      flip: rand() < 0.3};
  });
  // HERO object: the prop nearest panel centre-front becomes the scene's
  // star — drawn 1.72x with aura/plinth and the one big name plate, so a
  // single detailed object dominates every panel at thumbnail size.
  var heroIndex = 0, heroBest = 1e9;
  objects.forEach(function(o, i){
    var d = Math.hypot(o.x - 300, (o.y - 242) * 1.35);
    if(d < heroBest){ heroBest = d; heroIndex = i; }
  });
  // 8-12 differences per scene (3,906 across the 400 scenes).
  var diffCount = 8 + Math.floor(local/6) + (mode.id==='festival' ? 2 : 0);
  var scene = {level:level, worldIndex:wi, local:local, world:world,
    layout:layout, mode:mode, objects:objects, heroIndex:heroIndex, diffCount:diffCount,
    backdropSeed: level * 40503 + 11};
  PP.applyMutations(scene, rand);
  return scene;
};
