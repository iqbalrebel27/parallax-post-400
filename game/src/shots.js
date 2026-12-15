// PARALLAX POST — staged screenshot frames (?shot=1..4). Each frame is a
// real render of the game at a different world, mode, mascot pose and
// state numbers, with 30–50% of differences ringed and several unfound.
'use strict';
var PP = window.PP;
PP.SHOTS = [
 {level:1,   mode:'festival', pose:'celebrate', found:4, score:9240,  combo:3,
  time:74, ink:68, strikes:0, hints:3, best:18450, cards:9,  stamps:37},
 {level:89,  mode:'mirror',   pose:'search',    found:4, score:21375, combo:7,
  time:52, ink:84, strikes:1, hints:2, best:26000, cards:31, stamps:121},
 {level:265, mode:'night',    pose:'hint',      found:3, score:5120,  combo:2,
  time:97, ink:41, strikes:1, hints:1, best:19800, cards:57, stamps:244},
 {level:391, mode:'chain',    pose:'hurt',      found:4, score:33780, combo:9,
  time:38, ink:92, strikes:2, hints:2, best:41000, cards:83, stamps:362},
];
PP.applyShot = function(G, n){
  var s = PP.SHOTS[(n-1) % PP.SHOTS.length];
  var mode = PP.MODES.filter(function(m){ return m.id === s.mode; })[0];
  G.shotMode = true; G.toast = null;
  G.level = s.level; G.score = s.score; G.best = s.best;
  G.combo = s.combo; G.ink = s.ink; G.strikes = s.strikes; G.hints = s.hints;
  G.pose = s.pose; G.state = 'play';
  G.postcardsOwned = new Set(); G.stampsOwned = new Set();
  var wi = Math.floor((s.level-1)/PP.LEVELS_PER_WORLD);
  for(var c2=0;c2<4;c2++) G.postcardsOwned.add(wi*6+c2); // current world cards lit
  for(var i=0;G.postcardsOwned.size<s.cards && i<PP.POSTCARDS.length;i++)
    if(Math.floor(i/6) !== wi) G.postcardsOwned.add(i);
  for(var j=1;j<=s.stamps;j++) G.stampsOwned.add(j);
  PP.startLevel(G, mode);
  G.time = s.time; G.pose = s.pose; G.combo = s.combo; G.ink = s.ink;
  G.strikes = s.strikes; G.hints = s.hints; G.score = s.score;
  // ring the first N differences (spread by position for a natural look)
  var order = G.scene.diffs.map(function(d,i){return i;})
    .sort(function(a,b){ return G.scene.diffs[a].x - G.scene.diffs[b].x; });
  for(var k=0;k<s.found && k<order.length;k++)
    G.scene.diffs[order[Math.floor(k*order.length/s.found)]].found = true;
  if(s.mode === 'night'){ // lantern caught mid-drift, upper-right of centre
    G.mouse.panelX = 358; G.mouse.panelY = 128; G.nightT = 0.9; }
  if(s.pose === 'hurt') G.wrongMarks = [{x:180, y:150, t:9}];
  if(s.pose === 'hint'){
    var open = G.scene.diffs.filter(function(d){ return !d.found; })[0];
    if(open) G.hintMark = {x:open.x, y:open.y, t:9};
  }
  G.toast = null;
};
