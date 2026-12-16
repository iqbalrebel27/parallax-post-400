// PARALLAX POST — the 15 rule-changing modes. Each one changes how you
// play AND shows a tell in the frame (curtain, frost, sonar ring, loupe…).
'use strict';
var PP = window.PP;

PP.modeSetup = function(G){
  var m = G.scene.mode.id;
  G.timeTotal = m==='rush' ? 55 : m==='sepia' ? 150 : m==='twin' ? 150
    : m==='swap' ? 135 : 120;
  G.time = G.timeTotal;
  G.strikesMax = m==='fragile' ? 2 : 3;
  G.scoreMult = m==='rush' ? 2 : m==='echo' ? 0.5 : m==='golden' ? 1.5
    : m==='twin' ? 1.25 : 1;
  G.swapped = false; G.swapCycle = 0;      // panel swap state
  G.curtain = 0; G.curtainCycle = 0;      // curtain: 0 open, >0 covered
  G.wanderCycle = 0;                       // drifting diffs timer
  G.frost = 0; G.frostCycle = 0;           // flash memory frost
  G.sonar = 0; G.sonarCycle = 0; G.sonarQuad = null;
  G.flashFx = 0;
  G.nightT = 0;                            // wandering lantern clock
};

// Advance mode timers; returns events the game loop reacts to.
PP.modeTick = function(G, dt){
  var m = G.scene.mode.id, events = [];
  if(m === 'night') G.nightT = (G.nightT || 0) + dt;
  if(m === 'swap'){                        // panels trade sides every 12s
    G.swapCycle += dt;
    if(G.swapCycle >= 12){ G.swapCycle = 0; G.swapped = !G.swapped;
      events.push('swap'); }
  }
  if(m === 'golden')                       // ink drains; finds refill it
    G.ink = Math.max(0, G.ink - dt * 1.1);
  if(m === 'curtain'){
    G.curtainCycle += dt;
    var phase = G.curtainCycle % 6;
    var covered = phase > 4.8;             // covered 1.2s of every 6s
    if(covered && !G.curtain) events.push('curtain-down');
    G.curtain = covered ? Math.min(1, G.curtain + dt*6) : Math.max(0, G.curtain - dt*6);
  }
  if(m === 'wander'){
    G.wanderCycle += dt;
    if(G.wanderCycle >= 8){ G.wanderCycle = 0;
      if(PP.wanderOneDiff(G)) events.push('wander'); }
  }
  if(m === 'flash'){
    G.frostCycle += dt;
    if(G.frostCycle > 4 && !G.frost){ G.frost = 1; G.flashFx = 0.35; events.push('frost'); }
  }
  if(m === 'echo'){
    G.sonarCycle += dt;
    if(G.sonarCycle >= 6){ G.sonarCycle = 0; G.sonar = 1;
      var open = G.scene.diffs.filter(function(d){ return !d.found; });
      if(open.length){ var d = open[Math.floor(Math.random()*open.length)];
        G.sonarQuad = {x: d.x < 300 ? 150 : 450, y: d.y < 172 ? 92 : 258}; }
      events.push('sonar'); }
    G.sonar = Math.max(0, G.sonar - dt*0.5);
  }
  G.flashFx = Math.max(0, G.flashFx - dt);
  return events;
};

// Drifting Post: move one unfound difference onto a fresh object.
// The old target is restored to an exact copy, so the key stays honest.
PP.wanderOneDiff = function(G){
  var scene = G.scene;
  var open = scene.diffs.filter(function(d){ return !d.found && !d.extra; });
  if(!open.length) return false;
  var used = scene.diffs.map(function(d){ return d.index; });
  // the hero is never mutated, even by drift; a GLYPH diff may only
  // drift between IMPORTANT props (only they draw the glyph, inside
  // their name pill), and other diffs never drift onto a labelled
  // important prop, so the plates stay stable and fair
  var important = PP.importantIndices(scene);
  var candidatesFor = function(diff){
    return scene.objects.map(function(_,i){return i;})
      .filter(function(i){
        if(used.indexOf(i) >= 0 || i === scene.heroIndex) return false;
        return diff.kind === 'glyph'
          ? important.indexOf(i) >= 0
          : important.indexOf(i) < 0;
      });
  };
  // pick a random open diff that actually has a legal new home
  var diff = null, candidates = [];
  var order = PP.shuffle(open, Math.random);
  for(var oi=0; oi<order.length; oi++){
    candidates = candidatesFor(order[oi]);
    if(candidates.length){ diff = order[oi]; break; }
  }
  if(!diff) return false;
  // restore old target
  scene.rightObjects[diff.index] = Object.assign({}, scene.objects[diff.index]);
  diff.index = candidates[Math.floor(Math.random()*candidates.length)];
  var rand = PP.rng(Date.now() % 100000 + diff.index * 131);
  PP.applyOneMutation(scene, scene.rightObjects, diff, rand);
  G.wanderFlash = {x: diff.x, y: diff.y, t: 0.8};
  return true;
};

PP.modeBanner = function(mode){ return mode.name + ' — ' + mode.rule; };
