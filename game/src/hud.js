// PARALLAX POST — HUD: counting-board banner, centre LEFT counter,
// bottom strip (mascot, ink meter, timer, postcards), mode overlays,
// album / pause / help / clear screens. Every number derives from state.
'use strict';
var PP = window.PP;
PP.LAYOUT = {bannerH:56, panelY:64, leftX:10, rightX:670, stripY:416};
PP.MASCOT_STRIP_SCALE = 0.96; // big in the strip, silhouette readable
PP.HUD_MIN_FONT = 12; // no HUD text below this: readable at 400px wide

PP.text = function(g, str, x, y, size, colour, align, weight){
  g.save(); g.font = (weight||'bold') + ' ' + size + 'px "Trebuchet MS",Verdana,sans-serif';
  g.fillStyle = colour; g.textAlign = align || 'left'; g.textBaseline = 'middle';
  g.fillText(str, x, y); g.restore();
};
PP.pill = function(g, x, y, w, h, fill, stroke){
  PP.rr(g, x, y, w, h, h/2); g.fillStyle = fill; g.fill();
  if(stroke){ g.strokeStyle = stroke; g.lineWidth = 1.6; g.stroke(); }
};
PP.fmtTime = function(sec){ sec = Math.max(0, Math.ceil(sec));
  return Math.floor(sec/60) + ':' + ('0' + (sec%60)).slice(-2); };
PP.fmtScore = function(n){ return Math.round(n).toLocaleString('en-US'); };

PP.drawBanner = function(g, G){
  var gr = g.createLinearGradient(0,0,0,PP.LAYOUT.bannerH);
  gr.addColorStop(0,'#2e2560'); gr.addColorStop(1,'#1c1745');
  g.fillStyle = gr; g.fillRect(0,0,1280,PP.LAYOUT.bannerH);
  g.fillStyle = '#f2c94c'; g.fillRect(0,PP.LAYOUT.bannerH-3,1280,3);
  // stamp perforation dots along the banner edge
  g.fillStyle = 'rgba(255,248,230,.5)';
  for(var x=8;x<1280;x+=22){ PP.circ(g,x,7,2.4); g.fill(); }
  PP.text(g,'✉ PARALLAX POST',12,22,25,'#fff8e6');
  PP.text(g,'finds ink the postmark · misses blot it',14,45,12.5,'#e0d6ff','left','normal');
  PP.pill(g,302,5,676,46,'rgba(255,248,230,.12)','rgba(242,201,76,.65)');
  PP.text(g,PP.countBoard(),640,20,15.5,'#f2c94c','center');
  var cc = PP.counts();
  PP.text(g,cc.mutations+' MUTATIONS · '+cc.stamps+' STAMPS · '+cc.mascots+
    ' MASCOTS · '+cc.achievements+' ACHIEVEMENTS · '+cc.layouts+' LAYOUTS',
    640,40,12.5,'#e0d6ff','center');
  PP.text(g,'SCORE ' + PP.fmtScore(G.score),1266,20,24,'#ffffff','right');
  PP.text(g,'BEST ' + PP.fmtScore(G.best) + '  ·  SCENE ' + G.level + '/' + PP.TOTAL_SCENES,
    1266,42,13.5,'#e0d6ff','right');
};

PP.drawCentreCounter = function(g, G){
  var left = G.scene.diffs.filter(function(d){return !d.found;}).length;
  var found = G.scene.diffs.length - left;
  PP.rr(g,611,146,58,204,14); g.fillStyle='#2e2560'; g.fill();
  g.strokeStyle='rgba(242,201,76,.8)'; g.lineWidth=1.8; g.stroke();
  PP.text(g,'LEFT',640,168,15,'#e0d6ff','center');
  PP.text(g,String(left),640,206,52,left<=2?'#ff8a7a':'#ffffff','center');
  PP.text(g,'of '+G.scene.diffs.length,640,238,13,'#e0d6ff','center');
  PP.text(g,'FOUND '+found,640,260,12,'#2ecc71','center');
  // progress dots, one per difference
  var dotStep = G.scene.diffs.length > 10 ? 11 : 14;
  G.scene.diffs.forEach(function(d,i){
    var dx = 640 + (i%2?12:-12), dy = 280 + Math.floor(i/2)*dotStep;
    PP.circ(g,dx,dy,4.8);
    PP.fillStroke(g, d.found ? '#2ecc71' : 'rgba(255,255,255,.22)',
      'rgba(255,255,255,.55)',1.3); });
  PP.text(g,'◀ ▶',640,102,17,'#b8a8e8','center');
  PP.text(g,'TWIN',640,124,12,'#b8a8e8','center');
  PP.text(g,'PANELS',640,139,12,'#b8a8e8','center');
};

// Postcard thumbnail = the card's REAL scene, miniaturised: same
// backdrop, same props at the same spots, hero enlarged. Cached per
// card+state so the strip/album stay at full frame rate.
PP._thumbCache = {};
PP.drawPostcardThumb = function(g, card, x, y, w, h, owned){
  var key = card.level + ':' + (owned ? 1 : 0) + ':' + Math.round(w) + 'x' + Math.round(h);
  var cv = PP._thumbCache[key];
  if(!cv){
    cv = document.createElement('canvas');
    cv.width = Math.round(w * 2); cv.height = Math.round(h * 2);
    var ctx = cv.getContext('2d'); ctx.scale(2, 2);
    if(!card._scene) card._scene = PP.makeScene(card.level);
    var scene = card._scene;
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, h); ctx.clip();
    ctx.save(); ctx.scale(w / PP.PANEL_W, h / PP.PANEL_H);
    PP.drawBackdropRaw(ctx, scene, 0, 0);
    scene.objects.forEach(function(o, idx){
      if(idx === scene.heroIndex) return;
      PP.drawProp(ctx, PP.PROP_BY_ID[o.propId], o.x, o.y, o.s,
        {flip:o.flip, glyph:null, shadow:'normal'});
    });
    var hero = scene.objects[scene.heroIndex];
    PP.drawProp(ctx, PP.PROP_BY_ID[hero.propId], hero.x, hero.y,
      hero.s * 1.55, {flip:hero.flip, glyph:null, shadow:'normal'});
    ctx.restore();
    if(!owned){
      ctx.fillStyle = 'rgba(24,20,56,.52)'; ctx.fillRect(0, 0, w, h);
      PP.text(ctx, '?', w/2, h/2 - 3, Math.max(11, h*0.42),
        'rgba(255,228,94,.95)', 'center');
    }
    // stamp corner + scene plate: which real scene this card is
    PP.rr(ctx, w-13, 2, 11, 13, 2);
    PP.fillStroke(ctx, 'rgba(255,248,230,.97)', 'rgba(90,70,40,.5)', 1);
    PP.starPath(ctx, w-7.5, 8.5, 4, 5, 0.5); PP.fillStroke(ctx, '#e05260');
    PP.rr(ctx, 2, h-11, w-4, 9.5, 4);
    ctx.fillStyle = 'rgba(24,18,52,.92)'; ctx.fill();
    ctx.strokeStyle = 'rgba(242,201,76,.8)'; ctx.lineWidth = 1; ctx.stroke();
    PP.text(ctx, '✉ #' + card.level, w/2, h-6.2,
      Math.max(7.5, Math.min(9.5, w/4.2)), '#ffffff', 'center');
    ctx.restore();
    PP.rr(ctx, 0.7, 0.7, w-1.4, h-1.4, 4);
    ctx.strokeStyle = owned ? 'rgba(255,248,230,.95)' : 'rgba(255,255,255,.35)';
    ctx.lineWidth = 1.4; ctx.stroke();
    PP._thumbCache[key] = cv;
  }
  g.drawImage(cv, x, y, w, h);
};

PP.drawStrip = function(g, G){
  var y = PP.LAYOUT.stripY;
  var gr = g.createLinearGradient(0,y,0,480);
  gr.addColorStop(0,'#2e2560'); gr.addColorStop(1,'#1c1745');
  g.fillStyle = gr; g.fillRect(0,y,1280,480-y);
  g.fillStyle = '#f2c94c'; g.fillRect(0,y,1280,3);
  var mascot = PP.MASCOT_BY_ID[G.scene.world.mascot];
  // mascot on a gold postmark badge, big enough to read its silhouette
  PP.circ(g,56,y+30,31); PP.fillStroke(g,'rgba(255,248,230,.14)',
    'rgba(242,201,76,.75)',2.2);
  PP.circ(g,56,y+30,26.5); g.strokeStyle='rgba(242,201,76,.35)';
  g.lineWidth=1.4; g.setLineDash([4,4]); g.stroke(); g.setLineDash([]);
  PP.drawMascot(g, mascot, 56, 476, PP.MASCOT_STRIP_SCALE, G.pose);
  PP.pill(g,4,y+47,104,17,'rgba(28,22,52,.95)','rgba(242,201,76,.65)');
  PP.text(g,mascot.name,56,y+55.8,12,'#fff8e6','center');
  // world / level / mode — the full rule on its own line, never truncated
  PP.text(g,G.scene.world.name.toUpperCase()+' · SCENE '+G.level+'/'+PP.TOTAL_SCENES,116,y+12,17,'#ffffff');
  var chipW = Math.min(216,24+G.scene.mode.name.length*9.4);
  PP.pill(g,116,y+20,chipW,21,G.scene.mode.chip);
  PP.text(g,G.scene.mode.name,128,y+31,13.5,'#ffffff');
  PP.text(g,'· '+PP.LAYOUTS[G.scene.layout].toUpperCase(),
    126+chipW,y+31,12,'#e0d6ff','left');
  PP.text(g,'▸ '+G.scene.mode.rule,116,y+54,14,'#f0eaff','left');
  // ink meter (the unique mechanic) + timer bar
  PP.text(g,'INK ×'+(0.5+G.ink/100).toFixed(1),462,y+14,16,'#f2c94c');
  PP.rr(g,462,y+23,180,14,7); g.fillStyle='rgba(255,255,255,.16)'; g.fill();
  PP.rr(g,462,y+23,180*G.ink/100,14,7);
  var inkGr = g.createLinearGradient(462,0,642,0);
  inkGr.addColorStop(0,'#7a5af8'); inkGr.addColorStop(1,'#f27ab0');
  g.fillStyle = inkGr; g.fill();
  PP.text(g,'TIME '+PP.fmtTime(G.time),656,y+14,18,G.time<15?'#ff8a7a':'#ffffff');
  PP.rr(g,656,y+23,116,14,7); g.fillStyle='rgba(255,255,255,.16)'; g.fill();
  PP.rr(g,656,y+23,116*Math.max(0,G.time/G.timeTotal),14,7);
  g.fillStyle = G.time<15 ? '#e05260' : '#2ecc71'; g.fill();
  // combo, strikes, hints — key numbers big
  PP.text(g,'COMBO ×'+G.combo,462,y+52,18,G.combo>=5?'#f2a65a':'#ffffff');
  var hearts = '';
  for(var i=0;i<G.strikesMax;i++) hearts += i<G.strikes ? '🖤' : '❤️';
  PP.text(g,hearts,578,y+52,17,'#ffffff');
  PP.text(g,'HINTS '+'✦'.repeat(G.hints)+'·'.repeat(Math.max(0,3-G.hints)),656,y+52,16,'#ffe45e');
  // this world's 10 postcards (real scene thumbnails) + album progress
  var owned = G.postcardsOwned, pw = PP.POSTCARDS_PER_WORLD;
  for(var k=0;k<pw;k++){
    var card = PP.POSTCARDS[G.scene.worldIndex*pw+k];
    PP.drawPostcardThumb(g, card, 788+k*28.4, y+4, 26, 34,
      owned.has(G.scene.worldIndex*pw+k));
  }
  PP.text(g,'POSTCARDS '+owned.size+'/'+PP.POSTCARDS.length+
    ' · STAMPS '+G.stampsOwned.size+'/'+PP.TOTAL_SCENES,790,y+55,13.5,'#e0d6ff');
  // quest gate + achievements, derived from state
  var gate = Math.min(PP.TOTAL_SCENES, (G.scene.worldIndex+1)*PP.LEVELS_PER_WORLD);
  PP.text(g,G.level>=gate ? 'QUEST: clear scene '+gate+'!'
    : 'QUEST: reach scene '+gate,1082,y+13,14,'#ffe45e','left');
  PP.text(g,'★ ACHIEVEMENTS '+G.achievementsOwned.size+'/'+PP.ACHIEVEMENTS.length,
    1082,y+32,13,'#f2c94c','left');
  PP.text(g,'Click · H hint · P pause',1082,y+47,13,'#e0d6ff','left');
  PP.text(g,'Arrows+Enter · A album',1082,y+59,12.5,'#e0d6ff','left');
};

// Mode overlays drawn over a panel (identical on both, mirror excepted).
PP.drawModeOverlay = function(g, G, ox, oy, isRight){
  var m = G.scene.mode.id;
  g.save(); g.beginPath(); g.rect(ox,oy,PP.PANEL_W,PP.PANEL_H); g.clip();
  if(m === 'festival'){
    for(var i=0;i<14;i++){ var bx = ox+16+i*43, by = oy+10+Math.sin(i*1.1)*5;
      PP.tri(g,bx,by,bx+26,by,bx+13,by+19);
      PP.fillStroke(g,['#e05260','#f2c94c','#3aa7c9','#5da24a','#f27ab0'][i%5],
        'rgba(40,30,60,.35)'); }
    g.strokeStyle='rgba(40,30,60,.55)'; g.lineWidth=2; g.beginPath();
    g.moveTo(ox,oy+12); g.quadraticCurveTo(ox+300,oy+40,ox+600,oy+12); g.stroke();
  }
  if(m === 'rush'){
    g.strokeStyle='rgba(224,82,96,.5)'; g.lineWidth=3; g.lineCap='round';
    for(var r=0;r<8;r++){ var ry = oy+30+r*42;
      g.beginPath(); g.moveTo(ox+8,ry); g.lineTo(ox+58,ry);
      g.moveTo(ox+542,ry); g.lineTo(ox+592,ry); g.stroke(); }
    PP.pill(g,ox+228,oy+8,144,22,'rgba(224,82,96,.92)');
    PP.text(g,'★ EXPRESS ×2 PTS',ox+300,oy+20,14,'#ffffff','center');
  }
  if(m === 'sepia'){ g.fillStyle='rgba(160,110,50,.20)';
    g.fillRect(ox,oy,PP.PANEL_W,PP.PANEL_H);
    PP.pill(g,ox+232,oy+8,136,22,'rgba(120,82,40,.92)');
    PP.text(g,'SEPIA POST +30s',ox+300,oy+20,14,'#fff8e6','center'); }
  if(m === 'mirror' && isRight){
    PP.pill(g,ox+212,oy+8,176,22,'rgba(58,167,201,.94)');
    PP.text(g,'⇋ MIRRORED TRUTH',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'fragile'){
    PP.pill(g,ox+216,oy+8,168,22,'rgba(201,93,138,.94)');
    PP.text(g,'FRAGILE — 2 STRIKES',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'chain'){
    PP.pill(g,ox+222,oy+8,156,22,'rgba(242,166,90,.94)');
    PP.text(g,'★ CHAIN POSTAGE',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'wander'){
    PP.pill(g,ox+214,oy+8,172,22,'rgba(122,90,248,.94)');
    PP.text(g,'DRIFTING POST '+Math.max(0,Math.ceil(8-G.wanderCycle))+'s',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'echo' && G.sonarQuad){
    g.strokeStyle='rgba(122,160,255,'+(0.85*G.sonar)+')'; g.lineWidth=4;
    [26,52,78].forEach(function(rad){
      PP.circ(g,ox+G.sonarQuad.x,oy+G.sonarQuad.y,rad*(1.6-G.sonar*0.6)); g.stroke(); });
    PP.pill(g,ox+230,oy+8,140,22,'rgba(86,86,168,.94)');
    PP.text(g,'ECHO SONAR',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'flash' && G.frost){
    g.fillStyle='rgba(216,236,255,.60)'; g.fillRect(ox,oy,PP.PANEL_W,PP.PANEL_H);
    g.strokeStyle='rgba(255,255,255,.9)'; g.lineWidth=2;
    for(var f2=0;f2<26;f2++){ var fx2=ox+((f2*173)%580)+10, fy2=oy+((f2*97)%320)+10;
      g.beginPath(); g.moveTo(fx2-8,fy2); g.lineTo(fx2+8,fy2);
      g.moveTo(fx2,fy2-8); g.lineTo(fx2,fy2+8); g.stroke(); }
    PP.pill(g,ox+196,oy+150,208,30,'rgba(58,110,160,.94)');
    PP.text(g,'FROSTED — STAMP FROM MEMORY',ox+300,oy+166,13,'#ffffff','center'); }
  if(m === 'swap'){
    PP.pill(g,ox+206,oy+8,188,22,'rgba(224,82,96,.94)');
    PP.text(g, G.swapped ? '⇋ PANELS SWAPPED!' :
      '⇋ SWAP IN '+Math.max(0,Math.ceil(12-G.swapCycle))+'s',
      ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'twin'){
    PP.pill(g,ox+174,oy+8,252,22,'rgba(61,139,122,.94)');
    PP.text(g,'✦ DOUBLE STAMP — BOTH PANELS',ox+300,oy+20,13,'#ffffff','center'); }
  if(m === 'golden'){
    g.fillStyle='rgba(242,180,60,.14)'; g.fillRect(ox,oy,PP.PANEL_W,PP.PANEL_H);
    PP.pill(g,ox+206,oy+8,188,22,'rgba(185,130,30,.95)');
    PP.text(g,'☀ GOLDEN HOUR ×1.5',ox+300,oy+20,14,'#ffffff','center'); }
  if(m === 'curtain' && isRight && G.curtain > 0){
    var cw = PP.PANEL_W * G.curtain;
    var cg = g.createLinearGradient(ox,0,ox+cw,0);
    cg.addColorStop(0,'#8a2a3a'); cg.addColorStop(0.5,'#c0394f'); cg.addColorStop(1,'#8a2a3a');
    g.fillStyle = cg; g.fillRect(ox,oy,cw,PP.PANEL_H);
    g.fillStyle='rgba(0,0,0,.22)';
    for(var fx3=0;fx3<cw;fx3+=34) g.fillRect(ox+fx3,oy,13,PP.PANEL_H);
    g.fillStyle='#f2c94c'; g.fillRect(ox,oy,cw,10); g.fillRect(ox,oy+PP.PANEL_H-12,cw,12);
    if(G.curtain>0.6){ PP.pill(g,ox+196,oy+150,208,30,'rgba(40,22,52,.9)');
      PP.text(g,'CURTAIN CALL — MEMORISE!',ox+300,oy+166,13,'#ffe45e','center'); } }
  if(m === 'curtain' && isRight && !G.curtain){
    var left2 = 4.8 - (G.curtainCycle % 6);
    if(left2 < 1.6){ PP.pill(g,ox+224,oy+8,152,22,'rgba(192,57,79,.94)');
      PP.text(g,'CURTAIN IN '+left2.toFixed(1)+'s',ox+300,oy+20,14,'#ffffff','center'); } }
  g.restore();
};

// The lantern never sits still: it drifts on a slow Lissajous path around
// the player's anchor (mouse, else keyboard cursor, else panel centre), so
// the lit pool keeps sweeping new props into view. Identical on both
// panels, so it can never fake a difference.
PP.nightSpot = function(G){
  var ax = 300, ay = 180;
  if(G.mouse.panelX !== null && G.mouse.panelX !== undefined){
    ax = G.mouse.panelX; ay = G.mouse.panelY;
  } else if(G.cursor && G.cursor.active){ ax = G.cursor.x; ay = G.cursor.y; }
  var t = G.nightT || 0;
  return {x: Math.max(56, Math.min(PP.PANEL_W-56, ax + Math.sin(t*0.7)*72)),
          y: Math.max(52, Math.min(PP.PANEL_H-52, ay + Math.cos(t*0.53)*44))};
};

PP.drawNightOverlay = function(g, G, ox, oy){
  g.save(); g.beginPath(); g.rect(ox,oy,PP.PANEL_W,PP.PANEL_H); g.clip();
  var spot = PP.nightSpot(G), mx = spot.x, my = spot.y;
  // Twilight, not darkness: a gentle indigo falloff to .38 at the far
  // corners over a bright colourful world, so every prop stays visible
  // and comparable in both panels. Labels are redrawn over this
  // (game.js) so names/glyphs stay fair. No dark frame, ever.
  g.fillStyle = 'rgba(38,42,110,.11)'; g.fillRect(ox,oy,PP.PANEL_W,PP.PANEL_H);
  var gr = g.createRadialGradient(ox+mx,oy+my,70,ox+mx,oy+my,340);
  gr.addColorStop(0,'rgba(20,22,70,0)'); gr.addColorStop(0.45,'rgba(20,22,70,.14)');
  gr.addColorStop(0.78,'rgba(18,20,64,.26)'); gr.addColorStop(1,'rgba(16,18,58,.38)');
  g.fillStyle = gr; g.fillRect(ox,oy,PP.PANEL_W,PP.PANEL_H);
  var nrand = PP.rng(G.scene.backdropSeed * 3 + 7);
  for(var ns=0;ns<54;ns++){ var nsx=ox+6+nrand()*588, nsy=oy+6+nrand()*190;
    var nd = Math.hypot(nsx-(ox+mx), nsy-(oy+my));
    g.fillStyle='rgba(255,255,240,'+Math.min(0.9, 0.25+nd/420)+')';
    PP.circ(g, nsx, nsy, 1+nrand()*1.7); g.fill(); }
  // big crescent moon pinned to the top-right corner of both panels
  PP.circ(g, ox+550, oy+44, 24); PP.fillStroke(g,'#fff6c9','rgba(180,160,90,.65)',1.8);
  PP.circ(g, ox+561, oy+36, 20); g.fillStyle='rgba(120,140,220,.88)'; g.fill();
  for(var ff=0;ff<16;ff++){ var ffx=ox+20+nrand()*560, ffy=oy+150+nrand()*170;
    var fglow=g.createRadialGradient(ffx,ffy,0,ffx,ffy,9);
    fglow.addColorStop(0,'rgba(255,240,150,.95)'); fglow.addColorStop(1,'rgba(255,240,150,0)');
    g.fillStyle=fglow; PP.circ(g,ffx,ffy,9); g.fill(); }
  // big warm pool of lantern light + double ring: the moving spot
  // reads instantly, comet-bright, without darkening the scene
  var warm = g.createRadialGradient(ox+mx,oy+my,6,ox+mx,oy+my,156);
  warm.addColorStop(0,'rgba(255,220,140,.72)');
  warm.addColorStop(0.45,'rgba(255,214,120,.42)');
  warm.addColorStop(1,'rgba(255,214,120,0)');
  g.fillStyle = warm; PP.circ(g,ox+mx,oy+my,146); g.fill();
  PP.circ(g,ox+mx,oy+my,62); g.strokeStyle='rgba(255,228,94,.95)'; g.lineWidth=3.6; g.stroke();
  PP.circ(g,ox+mx,oy+my,74); g.strokeStyle='rgba(255,228,94,.5)'; g.lineWidth=2.2;
  g.setLineDash([7,7]); g.stroke(); g.setLineDash([]);
  // little lantern riding the top of the ring
  PP.rr(g,ox+mx-8,oy+my-72,16,20,5);
  PP.fillStroke(g,'#ffe45e','rgba(40,30,60,.75)',2);
  g.strokeStyle='rgba(40,30,60,.75)'; g.lineWidth=2.4; g.beginPath();
  g.arc(ox+mx,oy+my-72,6,Math.PI,0); g.stroke();
  PP.starPath(g,ox+mx,oy+my-62,5,5,0.5); PP.fillStroke(g,'#e08a2e');
  PP.pill(g,ox+222,oy+8,156,22,'rgba(42,42,110,.94)');
  PP.text(g,'★ LANTERN NIGHT',ox+300,oy+20,14,'#ffe45e','center');
  g.restore();
};

PP.drawAlbum = function(g, G){
  g.fillStyle='rgba(18,14,42,.96)'; g.fillRect(0,0,1280,480);
  PP.text(g,'✉ PARALLAX POST ALBUM',640,34,27,'#fff8e6','center');
  PP.text(g,'POSTCARDS '+G.postcardsOwned.size+'/'+PP.POSTCARDS.length+
    ' · SCENE STAMPS '+G.stampsOwned.size+'/'+PP.TOTAL_SCENES+
    ' · ACHIEVEMENTS '+G.achievementsOwned.size+'/'+PP.ACHIEVEMENTS.length,
    640,60,14,'#f2c94c','center');
  for(var wi=0;wi<PP.WORLDS.length;wi++){
    var col = wi%6, row = Math.floor(wi/6);
    var x = 16+col*210, y = 76+row*90;
    PP.text(g,PP.WORLDS[wi].name.toUpperCase(),x+100,y,11.5,'#c9bfe8','center');
    for(var k=0;k<PP.POSTCARDS_PER_WORLD;k++){
      PP.drawPostcardThumb(g, PP.POSTCARDS[wi*PP.POSTCARDS_PER_WORLD+k],
        x+2+(k%5)*41, y+7+Math.floor(k/5)*35, 38, 32,
        G.postcardsOwned.has(wi*PP.POSTCARDS_PER_WORLD+k));
    }
  }
  // stamp strip: one mini stamp per scene, lit when collected
  PP.text(g,'SCENE STAMPS (1 PER SCENE)',640,352,12,'#c9bfe8','center');
  for(var s=0;s<PP.TOTAL_SCENES;s++){
    var sx = 72 + (s%90)*12.6, sy = 366 + Math.floor(s/90)*16;
    PP.rr(g,sx,sy,10,13,2);
    g.fillStyle = G.stampsOwned.has(s+1)
      ? 'hsl('+((s*37)%360)+',70%,62%)' : 'rgba(255,255,255,.13)';
    g.fill();
  }
  PP.text(g,'Press A or click to return to the hunt',640,466,14,'#8a7fc9','center','normal');
};

PP.drawOverlayCard = function(g, title, lines, accent){
  g.fillStyle='rgba(18,14,42,.62)'; g.fillRect(0,0,1280,480);
  PP.rr(g,390,128,500,224,18); g.fillStyle='#fff8e6'; g.fill();
  g.strokeStyle=accent||'#f2c94c'; g.lineWidth=4; g.stroke();
  PP.text(g,title,640,172,30,'#2e2560','center');
  lines.forEach(function(line,i){
    PP.text(g,line,640,212+i*27,15,'#4a4270','center','normal'); });
};
