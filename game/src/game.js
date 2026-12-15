// PARALLAX POST — game state, input (mouse + full keyboard), loop,
// scoring (ink multiplier), achievements and localStorage progress.
'use strict';
var PP = window.PP;
var canvas = document.getElementById('game');
var g = canvas.getContext('2d');
var params = new URLSearchParams(location.search);

var G = {
  level: 1, score: 0, best: 0, combo: 1, ink: 55, strikes: 0, strikesMax: 3,
  hints: 3, time: 120, timeTotal: 120, scoreMult: 1, pose: 'search',
  state: 'play', scene: null, totalFound: 0, shotMode: false,
  postcardsOwned: new Set(), stampsOwned: new Set(), achievementsOwned: new Set(),
  modeClears: new Set(), swapped: false, swapCycle: 0,
  particles: [], floaters: [], wrongMarks: [], hintMark: null, toast: null,
  mouse: {x:640, y:240, panelX:null, panelY:null, side:0},
  cursor: {x:300, y:190, side:0, active:false},
  curtain:0, curtainCycle:0, wanderCycle:0, frost:0, frostCycle:0,
  sonar:0, sonarCycle:0, sonarQuad:null, flashFx:0, wanderFlash:null, nightT:0,
  clearTimer: 0, poseTimer: 0, lastTickSec: -1,
};

function saveProgress(){
  if(G.shotMode) return;
  try{ localStorage.setItem('parallax-post-v1', JSON.stringify({
    level:G.level, score:G.score, best:G.best, totalFound:G.totalFound,
    postcards:[...G.postcardsOwned], stamps:[...G.stampsOwned],
    achievements:[...G.achievementsOwned],
    modeClears:[...G.modeClears]})); }catch(e){}
}
function loadProgress(){
  try{ var raw = localStorage.getItem('parallax-post-v1');
    if(!raw) return; var d = JSON.parse(raw);
    G.level = Math.min(PP.TOTAL_SCENES, Math.max(1, d.level||1));
    G.score = d.score||0; G.best = d.best||0; G.totalFound = d.totalFound||0;
    G.postcardsOwned = new Set(d.postcards||[]);
    G.stampsOwned = new Set(d.stamps||[]);
    G.achievementsOwned = new Set(d.achievements||[]);
    G.modeClears = new Set(d.modeClears||[]);
  }catch(e){}
}

PP.startLevel = function(state, modeOverride){
  state.scene = PP.makeScene(state.level, modeOverride);
  state.combo = 1; state.strikes = 0; state.hints = 3;
  state.pose = 'search'; state.state = 'play';
  state.particles = []; state.floaters = []; state.wrongMarks = [];
  state.hintMark = null; state.wanderFlash = null;
  PP.modeSetup(state);
  checkAchievements();
};

function unlock(id){
  if(G.achievementsOwned.has(id)) return;
  G.achievementsOwned.add(id);
  var a = PP.ACHIEVEMENTS.filter(function(x){return x.id===id;})[0];
  if(a && !G.shotMode) G.toast = {text:'★ ACHIEVEMENT: '+a.name, t:3.2};
  saveProgress();
}
function checkAchievements(){
  if(!G.scene) return;
  if(G.totalFound >= 1) unlock('first');
  if(G.totalFound >= 10) unlock('ten');
  if(G.totalFound >= 50) unlock('fifty');
  if(G.combo >= 5) unlock('combo5');
  if(G.combo >= 9) unlock('combo9');
  if(G.ink >= 100) unlock('inkfull');
  if(G.scene.worldIndex >= 1) unlock('world1');
  if(G.scene.worldIndex >= 7) unlock('world8');
  if(G.scene.worldIndex >= 15) unlock('world16');
  if(G.scene.worldIndex >= 17) unlock('world18');
  // mode achievements come from actually clearing that mode (persisted
  // modeClears), never from collection counts
  if(G.modeClears.has('swap')) unlock('swapace');
  if(G.modeClears.has('twin')) unlock('twinace');
  if(G.modeClears.has('golden')) unlock('goldace');
  if(G.postcardsOwned.size >= 12) unlock('cards12');
  if(G.postcardsOwned.size >= 48) unlock('cards48');
  if(G.stampsOwned.size >= 100) unlock('stamps100');
}

function burst(x, y, colour){
  for(var i=0;i<22;i++){ var a = Math.random()*6.283, sp = 40+Math.random()*130;
    G.particles.push({x:x,y:y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp-50,
      t:0.7+Math.random()*0.4, colour:colour, r:2+Math.random()*3}); }
}

// Logical side 0 = original panel, 1 = mutated panel. PANEL SWAP trades
// their physical positions; every mapping goes through physSide().
function physSide(logical){ return G.swapped ? 1 - logical : logical; }
function panelLocal(cx, cy){
  var L = PP.LAYOUT;
  if(cy < L.panelY || cy > L.panelY + PP.PANEL_H) return null;
  var phys = null, x = null;
  if(cx >= L.leftX && cx < L.leftX + PP.PANEL_W){ phys = 0; x = cx - L.leftX; }
  else if(cx >= L.rightX && cx < L.rightX + PP.PANEL_W){ phys = 1; x = cx - L.rightX; }
  if(phys === null) return null;
  var side = physSide(phys);
  if(side === 1 && G.scene.mode.id === 'mirror') x = PP.PANEL_W - x;
  return {side:side, x:x, y:cy - L.panelY};
}
function diffScreenPos(diff, side){
  var L = PP.LAYOUT;
  var x = diff.x;
  if(side === 1 && G.scene.mode.id === 'mirror') x = PP.PANEL_W - x;
  return {x:(physSide(side) ? L.rightX : L.leftX) + x, y:L.panelY + diff.y};
}
function sideScreenX(side, x){
  var L = PP.LAYOUT;
  var xx = (side === 1 && G.scene.mode.id === 'mirror') ? PP.PANEL_W - x : x;
  return (physSide(side) ? L.rightX : L.leftX) + xx;
}

function stampAt(local){
  if(G.state !== 'play' || !local) return;
  PP.Audio.ensure();
  if(G.scene.mode.id === 'curtain' && local.side === 1 && G.curtain > 0.4){
    G.floaters.push({x:PP.LAYOUT.rightX+300,y:PP.LAYOUT.panelY+120,
      text:'CURTAINED!',colour:'#ffe45e',t:1}); return;
  }
  var best = null, bestDist = 1e9;
  G.scene.diffs.forEach(function(d){
    if(d.found) return;
    var dist = Math.hypot(d.x - local.x, d.y - local.y);
    if(dist < bestDist){ bestDist = dist; best = d; }
  });
  var sx = sideScreenX(local.side, local.x);
  var sy = PP.LAYOUT.panelY + local.y;
  if(best && bestDist <= 46 && G.scene.mode.id === 'twin' &&
     best.halfSide === undefined){
    // DOUBLE STAMP: first panel only half-claims; stamp the twin panel
    // within 6s to complete the find
    best.halfSide = local.side; best.halfT = 6;
    G.pose = 'celebrate'; G.poseTimer = 0.7;
    burst(sx, sy, '#f2c94c');
    G.floaters.push({x:sx, y:sy-44, text:'HALF! STAMP THE TWIN!',
      colour:'#ffe45e', t:1.3});
    PP.Audio.hint();
    return;
  }
  if(best && bestDist <= 46 && G.scene.mode.id === 'twin' &&
     best.halfSide === local.side){
    G.floaters.push({x:sx, y:sy-44, text:'OTHER PANEL!',
      colour:'#ffe45e', t:1.1});
    return;
  }
  if(best && bestDist <= 46){
    best.found = true; best.halfSide = undefined; G.totalFound++;
    var pts = Math.round(250 * G.combo * (0.5 + G.ink/100) * G.scoreMult);
    G.score += pts; G.best = Math.max(G.best, G.score);
    G.combo = Math.min(9, G.combo + (G.scene.mode.id==='chain' ? 2 : 1));
    G.ink = Math.min(100, G.ink + (G.scene.mode.id==='golden' ? 22 : 12));
    G.pose = 'celebrate'; G.poseTimer = 1.1;
    G.hintMark = null;
    if(G.scene.mode.id === 'flash'){ G.frost = 0; G.frostCycle = 0; }
    burst(sx, sy, '#2ecc71');
    G.floaters.push({x:sx, y:sy-44, text:'+'+pts+' '+best.label,
      colour:'#2ecc71', t:1.4});
    PP.Audio.stamp(G.combo);
    checkAchievements(); saveProgress();
    if(G.scene.diffs.every(function(d){ return d.found; })) levelClear();
  } else {
    G.strikes++; G.combo = 1; G.ink = Math.max(0, G.ink - 18);
    G.time = Math.max(0, G.time - 3);
    G.pose = 'hurt'; G.poseTimer = 1.1;
    G.wrongMarks.push({x:local.x, y:local.y, side:local.side, t:1.2});
    G.floaters.push({x:sx, y:sy-40, text:'BLOT! −3s', colour:'#ff8a7a', t:1.2});
    burst(sx, sy, '#e05260');
    PP.Audio.blot();
    if(G.scene.mode.id === 'flash'){ G.frost = 0; G.frostCycle = 0; }
    if(G.strikes >= G.strikesMax) levelFail('Too many blots — parcel returned!');
  }
}

function levelClear(){
  G.state = 'clear'; G.clearTimer = 2.0; G.pose = 'celebrate';
  var bonus = Math.round(G.time * 10 * G.scoreMult);
  G.score += bonus; G.best = Math.max(G.best, G.score);
  G.stampsOwned.add(G.level);
  var cardIdx = G.scene.worldIndex*PP.POSTCARDS_PER_WORLD +
    (G.scene.local % PP.POSTCARDS_PER_WORLD);
  G.modeClears.add(G.scene.mode.id);
  var newCard = !G.postcardsOwned.has(cardIdx);
  G.postcardsOwned.add(cardIdx);
  if(G.strikes === 0) unlock('flawless');
  if(G.time >= 60) unlock('swift');
  if(G.scene.mode.id === 'night') unlock('nightowl');
  if(G.scene.mode.id === 'mirror') unlock('mirrorace');
  G.clearInfo = {bonus:bonus, newCard:newCard,
    cardTitle:PP.POSTCARDS[cardIdx].title};
  PP.Audio.clear(); checkAchievements(); saveProgress();
}
function levelFail(reason){
  G.state = 'failed'; G.failReason = reason; G.pose = 'hurt';
  saveProgress();
}
function useHint(){
  if(G.state !== 'play' || G.hints <= 0) return;
  var open = G.scene.diffs.filter(function(d){ return !d.found; });
  if(!open.length) return;
  var d = open[Math.floor(Math.random()*open.length)];
  G.hints--; G.pose = 'hint'; G.poseTimer = 1.4;
  G.hintMark = {x:d.x, y:d.y, t:2.6};
  PP.Audio.hint();
}

function toCanvas(evt){
  var rect = canvas.getBoundingClientRect();
  return {x:(evt.clientX-rect.left) * 1280/rect.width,
          y:(evt.clientY-rect.top) * 480/rect.height};
}
canvas.addEventListener('mousemove', function(evt){
  var p = toCanvas(evt); G.mouse.x = p.x; G.mouse.y = p.y;
  var local = panelLocal(p.x, p.y);
  if(local){ G.mouse.panelX = local.x; G.mouse.panelY = local.y; G.mouse.side = local.side; }
});
canvas.addEventListener('click', function(evt){
  PP.Audio.ensure();
  if(G.state === 'album'){ G.state = 'play'; return; }
  if(G.state === 'failed'){ PP.startLevel(G); return; }
  if(G.state === 'paused'){ G.state = 'play'; return; }
  var p = toCanvas(evt);
  stampAt(panelLocal(p.x, p.y));
});
window.addEventListener('keydown', function(evt){
  var k = evt.key;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' ','Tab'].indexOf(k) >= 0)
    evt.preventDefault();
  PP.Audio.ensure();
  if(k === 'h' || k === 'H') useHint();
  else if(k === 'p' || k === 'P' || k === 'Escape')
    G.state = G.state === 'paused' ? 'play' : (G.state==='play' ? 'paused' : G.state);
  else if(k === 'm' || k === 'M') PP.Audio.muted = !PP.Audio.muted;
  else if(k === 'r' || k === 'R'){ if(G.state!=='album') PP.startLevel(G); }
  else if(k === 'a' || k === 'A')
    G.state = G.state === 'album' ? 'play' : 'album';
  else if(k === 'Tab'){ G.cursor.active = true; G.cursor.side = 1 - G.cursor.side; }
  else if(k.indexOf('Arrow') === 0){
    G.cursor.active = true;
    if(k === 'ArrowLeft') G.cursor.x = Math.max(16, G.cursor.x - 20);
    if(k === 'ArrowRight') G.cursor.x = Math.min(584, G.cursor.x + 20);
    if(k === 'ArrowUp') G.cursor.y = Math.max(16, G.cursor.y - 20);
    if(k === 'ArrowDown') G.cursor.y = Math.min(328, G.cursor.y + 20);
  }
  else if(k === 'Enter' || k === ' '){
    if(G.state === 'failed') PP.startLevel(G);
    else stampAt({side:G.cursor.side, x:G.cursor.x, y:G.cursor.y});
  }
});

function update(dt){
  if(G.state === 'play' && !G.shotMode){
    G.time -= dt;
    var sec = Math.ceil(G.time);
    if(sec !== G.lastTickSec){ G.lastTickSec = sec;
      if(sec <= 10 && sec > 0) PP.Audio.tick(); }
    if(G.time <= 0){ G.time = 0; levelFail('Out of time — the post office closed!'); }
    PP.modeTick(G, dt).forEach(function(ev){
      if(ev === 'curtain-down') PP.Audio.curtain();
      if(ev === 'sonar') PP.Audio.sonar();
      if(ev === 'wander') G.floaters.push({x:640,y:120,
        text:'A DIFFERENCE DRIFTED!',colour:'#c9b8ff',t:1.4});
      if(ev === 'swap'){ PP.Audio.curtain();
        G.floaters.push({x:640,y:120,text:'⇋ PANELS SWAPPED!',
          colour:'#ff8a7a',t:1.4}); }
    });
  }
  if(G.state === 'clear' && !G.shotMode){
    G.clearTimer -= dt;
    if(G.clearTimer <= 0){
      G.level = G.level >= PP.TOTAL_SCENES ? 1 : G.level + 1;
      PP.startLevel(G); saveProgress();
    }
  }
  if(G.poseTimer > 0){ G.poseTimer -= dt;
    if(G.poseTimer <= 0 && G.state === 'play') G.pose = 'search'; }
  G.particles = G.particles.filter(function(p){ p.t -= dt;
    p.x += p.vx*dt; p.y += p.vy*dt; p.vy += 260*dt; return p.t > 0; });
  G.floaters = G.floaters.filter(function(f){ f.t -= dt; f.y -= 26*dt; return f.t > 0; });
  G.wrongMarks = G.wrongMarks.filter(function(m){ m.t -= dt; return m.t > 0; });
  if(G.hintMark){ G.hintMark.t -= dt; if(G.hintMark.t <= 0) G.hintMark = null; }
  if(G.wanderFlash){ G.wanderFlash.t -= dt;
    if(G.wanderFlash.t <= 0) G.wanderFlash = null; }
  if(G.toast){ G.toast.t -= dt; if(G.toast.t <= 0) G.toast = null; }
  if(G.scene) G.scene.diffs.forEach(function(d){
    if(d.halfSide !== undefined && !G.shotMode){
      d.halfT -= dt;
      if(d.halfT <= 0) d.halfSide = undefined; } });
}

var loupeCanvas = document.createElement('canvas');
loupeCanvas.width = 1280; loupeCanvas.height = 480;
function drawLoupe(){
  var lg = loupeCanvas.getContext('2d');
  lg.clearRect(0,0,1280,480); lg.drawImage(canvas,0,0);
  var mx = G.mouse.x, my = G.mouse.y, R = 74;
  g.save(); PP.circ(g,mx,my,R); g.clip();
  g.drawImage(loupeCanvas, mx-R/1.8, my-R/1.8, R*2/1.8, R*2/1.8, mx-R, my-R, R*2, R*2);
  g.restore();
  PP.circ(g,mx,my,R); g.strokeStyle='#c98a2e'; g.lineWidth=6; g.stroke();
  PP.circ(g,mx,my,R+4); g.strokeStyle='rgba(40,30,60,.6)'; g.lineWidth=2; g.stroke();
  g.strokeStyle='#6e4525'; g.lineWidth=11; g.lineCap='round'; g.beginPath();
  g.moveTo(mx+R*0.7,my+R*0.7); g.lineTo(mx+R*1.25,my+R*1.25); g.stroke();
  PP.pill(g,mx-52,my-R-30,104,21,'rgba(61,139,122,.94)');
  PP.text(g,'LOUPE ×1.8',mx,my-R-19,12,'#ffffff','center');
}

function render(now){
  var L = PP.LAYOUT, scene = G.scene;
  g.fillStyle = '#171233'; g.fillRect(0,0,1280,480);
  PP.drawBanner(g, G);
  // panel frames
  [L.leftX, L.rightX].forEach(function(px){
    PP.rr(g, px-4, L.panelY-4, PP.PANEL_W+8, PP.PANEL_H+8, 12);
    g.fillStyle = '#fff8e6'; g.fill();
    g.strokeStyle = 'rgba(242,201,76,.8)'; g.lineWidth = 2; g.stroke(); });
  var mirror = scene.mode.id === 'mirror';
  var leftObjs = G.swapped ? scene.rightObjects : scene.objects;
  var rightObjs = G.swapped ? scene.objects : scene.rightObjects;
  PP.drawBackdrop(g, scene, L.leftX, L.panelY);
  PP.drawPanelObjects(g, scene, leftObjs, L.leftX, L.panelY, false);
  PP.drawBackdrop(g, scene, L.rightX, L.panelY);
  PP.drawPanelObjects(g, scene, rightObjs, L.rightX, L.panelY,
    mirror && !G.swapped);
  // found rings + hint + wrong marks on BOTH panels
  scene.diffs.forEach(function(d){
    if(!d.found) return;
    [0,1].forEach(function(side){
      var p = diffScreenPos(d, side);
      // diff.y is already the prop body centre; hero gets a bigger ring.
      // The few name plates sit at the feet, below the ring — never covered.
      PP.drawFoundRing(g, p.x, p.y, d.index === scene.heroIndex ? 46 : 31,
        now, scene.mode.id==='chain');
    });
  });
  if(scene.mode.id === 'chain'){
    var foundPts = scene.diffs.filter(function(d){return d.found;});
    g.strokeStyle='rgba(242,140,40,.8)'; g.lineWidth=2.8; g.setLineDash([7,7]);
    [0,1].forEach(function(side){ g.beginPath();
      foundPts.forEach(function(d,i){ var p = diffScreenPos(d,side);
        i ? g.lineTo(p.x,p.y) : g.moveTo(p.x,p.y); }); g.stroke(); });
    g.setLineDash([]);
  }
  if(G.hintMark){
    [0,1].forEach(function(side){
      var px = sideScreenX(side, G.hintMark.x), py = L.panelY+G.hintMark.y;
      var pulse = 40 + Math.sin(now*0.008)*7;
      g.strokeStyle='rgba(255,228,94,.95)'; g.lineWidth=4.5; g.setLineDash([10,7]);
      PP.circ(g,px,py,pulse); g.stroke(); g.setLineDash([]);
      PP.pill(g,px-34,Math.max(L.panelY+4,py-pulse-26),68,22,'rgba(28,22,52,.92)','rgba(255,228,94,.8)');
      PP.text(g,'✦ HINT',px,Math.max(L.panelY+15,py-pulse-15),14,'#ffe45e','center');
    });
  }
  G.wrongMarks.forEach(function(m){
    var px = sideScreenX(m.side, m.x), py = L.panelY+m.y;
    g.strokeStyle='rgba(224,82,96,.95)'; g.lineWidth=5; g.lineCap='round';
    g.beginPath(); g.moveTo(px-11,py-11); g.lineTo(px+11,py+11);
    g.moveTo(px+11,py-11); g.lineTo(px-11,py+11); g.stroke();
  });
  if(G.wanderFlash){
    [0,1].forEach(function(side){
      PP.circ(g,sideScreenX(side,G.wanderFlash.x),L.panelY+G.wanderFlash.y,48);
      g.strokeStyle='rgba(180,160,255,.9)'; g.lineWidth=4; g.stroke(); });
  }
  // half-stamped DOUBLE STAMP finds: amber dashed ring, one panel only
  scene.diffs.forEach(function(d){
    if(d.found || d.halfSide === undefined) return;
    var p = diffScreenPos(d, d.halfSide);
    g.strokeStyle='rgba(242,201,76,.95)'; g.lineWidth=4; g.setLineDash([9,7]);
    g.beginPath(); g.ellipse(p.x,p.y,34,31,0,0,6.2832); g.stroke();
    g.setLineDash([]);
    PP.pill(g,p.x-40,Math.max(L.panelY+4,p.y-62),80,22,'rgba(28,22,52,.92)',
      'rgba(242,201,76,.85)');
    PP.text(g,'HALF ✦',p.x,Math.max(L.panelY+15,p.y-51),13,'#ffe45e','center');
  });
  // name plates + glyph badges redrawn over rings: a ring never covers a label
  PP.drawPanelLabels(g, scene, leftObjs, L.leftX, L.panelY, false);
  PP.drawPanelLabels(g, scene, rightObjs, L.rightX, L.panelY, mirror && !G.swapped);
  PP.drawModeOverlay(g, G, L.leftX, L.panelY, physSide(0) === 1);
  PP.drawModeOverlay(g, G, L.rightX, L.panelY, physSide(1) === 1);
  if(scene.mode.id === 'night'){
    PP.drawNightOverlay(g, G, L.leftX, L.panelY);
    PP.drawNightOverlay(g, G, L.rightX, L.panelY);
    // labels glow back over the dark: dramatic scene, fair comparison
    PP.drawPanelLabels(g, scene, leftObjs, L.leftX, L.panelY, false);
    PP.drawPanelLabels(g, scene, rightObjs, L.rightX, L.panelY, mirror && !G.swapped);
  }
  if(G.flashFx > 0){ g.fillStyle='rgba(255,255,255,'+(G.flashFx*1.6)+')';
    g.fillRect(0,0,1280,480); }
  PP.drawCentreCounter(g, G);
  PP.drawStrip(g, G);
  if(scene.mode.id === 'loupe' && G.state === 'play') drawLoupe();
  // keyboard cursor crosshair
  if(G.cursor.active && G.state === 'play'){
    var px2 = sideScreenX(G.cursor.side, G.cursor.x), py2 = L.panelY+G.cursor.y;
    g.strokeStyle='#ffe45e'; g.lineWidth=3;
    PP.circ(g,px2,py2,17); g.stroke();
    g.beginPath(); g.moveTo(px2-24,py2); g.lineTo(px2-8,py2);
    g.moveTo(px2+8,py2); g.lineTo(px2+24,py2);
    g.moveTo(px2,py2-24); g.lineTo(px2,py2-8);
    g.moveTo(px2,py2+8); g.lineTo(px2,py2+24); g.stroke();
  }
  G.particles.forEach(function(p){ PP.circ(g,p.x,p.y,p.r);
    g.fillStyle=p.colour; g.globalAlpha=Math.min(1,p.t*1.6); g.fill();
    g.globalAlpha=1; });
  G.floaters.forEach(function(f){
    PP.text(g,f.text,f.x,f.y,18,f.colour,'center'); });
  if(G.toast){ PP.pill(g,440,428,400,30,'rgba(46,37,96,.95)','rgba(242,201,76,.8)');
    PP.text(g,G.toast.text,640,444,14,'#ffe45e','center'); }
  if(G.state === 'album') PP.drawAlbum(g, G);
  if(G.state === 'paused')
    PP.drawOverlayCard(g,'⏸ PAUSED',['The post office holds your parcel.',
      'Press P or click to keep hunting.','H hint · R restart · A album · M mute']);
  if(G.state === 'clear' && G.clearInfo)
    PP.drawOverlayCard(g,'✉ SCENE STAMPED!',[
      'Time bonus +'+G.clearInfo.bonus+' · Score '+PP.fmtScore(G.score),
      (G.clearInfo.newCard?'New postcard: ':'Postcard: ')+G.clearInfo.cardTitle,
      'Stamp '+G.level+'/'+PP.TOTAL_SCENES+' collected — next scene…'],'#2ecc71');
  if(G.state === 'failed')
    PP.drawOverlayCard(g,'📦 PARCEL RETURNED',[G.failReason||'',
      'Score '+PP.fmtScore(G.score)+' · Best '+PP.fmtScore(G.best),
      'Press Enter or click to retry this scene.'],'#e05260');
}

loadProgress();
if(params.get('level')) G.level = Math.max(1, Math.min(PP.TOTAL_SCENES,
  parseInt(params.get('level'),10) || 1));
var modeParam = params.get('mode');
var modeOverride = modeParam
  ? PP.MODES.filter(function(m){return m.id===modeParam;})[0] : null;
PP.startLevel(G, modeOverride);
if(params.get('shot')) PP.applyShot(G, parseInt(params.get('shot'),10) || 1);

var last = performance.now();
function frame(now){
  var dt = Math.min(0.05, (now-last)/1000); last = now;
  update(dt); render(now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Verification / debugging surface (also handy for curious players).
window.__game = {
  G: G, PP: PP, counts: PP.counts,
  diffScreen: function(i, side){ return diffScreenPos(G.scene.diffs[i], side||0); },
  propSignature: function(id){ return PP.propSignature(PP.PROP_BY_ID[id]); },
  setLevel: function(level, modeId){ G.level = level;
    PP.startLevel(G, modeId ? PP.MODES.filter(function(m){return m.id===modeId;})[0] : null); },
  forceWander: function(){ return PP.wanderOneDiff(G); },
  forceCurtain: function(){ G.curtainCycle = 5.4; PP.modeTick(G, 0.4); return G.curtain; },
  forceSwap: function(){ G.swapCycle = 11.9; PP.modeTick(G, 0.2); return G.swapped; },
};
