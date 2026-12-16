// PARALLAX POST — scene rendering: layered backdrop (identical in both
// panels so it never fakes a difference), themed props with locked labels,
// found rings on BOTH panels that never cover a label.
'use strict';
var PP = window.PP;

PP.drawBackdropRaw = function(g, scene, ox, oy){
  var w = scene.world, rand = PP.rng(scene.backdropSeed);
  g.save(); g.beginPath(); g.rect(ox, oy, PP.PANEL_W, PP.PANEL_H); g.clip();
  var sky = g.createLinearGradient(0, oy, 0, oy + PP.PANEL_H);
  sky.addColorStop(0, w.sky[0]); sky.addColorStop(0.55, w.sky[1]);
  sky.addColorStop(1, PP.shade(w.sky[1].charAt(0)==='#' ? w.sky[1] : '#7ec8e3', -18));
  g.fillStyle = sky; g.fillRect(ox, oy, PP.PANEL_W, PP.PANEL_H);
  // sparkle field so no sky corner ever reads as flat empty colour
  for(var st=0;st<20;st++){ var stx = ox+8+rand()*584, sty = oy+8+rand()*150;
    g.fillStyle = 'rgba(255,255,255,'+(0.16+rand()*0.4)+')';
    PP.circ(g, stx, sty, 0.9+rand()*1.7); g.fill();
    if(rand()<0.22){ g.strokeStyle='rgba(255,255,255,.45)'; g.lineWidth=1.1;
      g.beginPath(); g.moveTo(stx-5,sty); g.lineTo(stx+5,sty);
      g.moveTo(stx,sty-5); g.lineTo(stx,sty+5); g.stroke(); } }
  // sun / moon with glow, rays and a shaded limb (never a flat disc)
  var sx = ox + 70 + rand()*120, sy = oy + 52 + rand()*26;
  var glow = g.createRadialGradient(sx, sy, 6, sx, sy, 92);
  glow.addColorStop(0, 'rgba(255,244,190,.9)'); glow.addColorStop(1, 'rgba(255,244,190,0)');
  g.fillStyle = glow; g.fillRect(sx-96, sy-96, 192, 192);
  g.strokeStyle = 'rgba(255,236,160,.5)'; g.lineWidth = 4; g.lineCap='round';
  for(var ry2=0;ry2<12;ry2++){ var ra = ry2*Math.PI/6 + scene.backdropSeed%1;
    g.beginPath(); g.moveTo(sx+Math.cos(ra)*32, sy+Math.sin(ra)*32);
    g.lineTo(sx+Math.cos(ra)*44, sy+Math.sin(ra)*44); g.stroke(); }
  var sunGr = g.createRadialGradient(sx-9, sy-10, 4, sx, sy, 28);
  sunGr.addColorStop(0,'#ffffff'); sunGr.addColorStop(0.45,w.sun);
  sunGr.addColorStop(1, PP.shade(w.sun,-42));
  PP.circ(g, sx, sy, 26); PP.fillStroke(g, sunGr, 'rgba(90,70,30,.45)', 2);
  PP.circ(g, sx-8, sy-9, 6); g.fillStyle='rgba(255,255,255,.75)'; g.fill();
  // directional god rays fanning down-right from the sun: one clear
  // key-light direction for the whole panel (props shade to match),
  // identical in both panels so it can never fake a difference
  g.save(); g.translate(sx, sy);
  for(var gr2=0;gr2<5;gr2++){ var ga = 0.32 + gr2*0.21;
    var rayGr = g.createLinearGradient(0,0,Math.cos(ga)*430,Math.sin(ga)*430);
    rayGr.addColorStop(0,'rgba(255,246,200,.20)');
    rayGr.addColorStop(1,'rgba(255,246,200,0)');
    g.fillStyle = rayGr;
    PP.tri(g, 0, 0, Math.cos(ga)*430, Math.sin(ga)*430,
           Math.cos(ga+0.085)*430, Math.sin(ga+0.085)*430); g.fill(); }
  g.restore();
  // layered clouds: shaded belly, lit top, three puffs each — 10 bands
  // seeded across the full width incl. both top corners
  for(var c=0;c<6;c++){ var cx = ox + 30 + (c/5)*540 + (rand()-0.5)*36,
        cy = oy + 22 + rand()*92, cw2 = 30+rand()*30;
    g.fillStyle = 'rgba(90,90,150,.20)';
    PP.ell(g, cx, cy+6, cw2, 10+rand()*5); g.fill();
    PP.ell(g, cx+24, cy-1, 22, 9); g.fill();
    g.fillStyle = 'rgba(255,255,255,.88)';
    PP.ell(g, cx, cy, cw2, 10+rand()*6); g.fill();
    PP.ell(g, cx+22, cy-8, 22, 9); g.fill();
    PP.ell(g, cx-24, cy-5, 17, 8); g.fill();
    g.fillStyle = 'rgba(255,255,255,.95)';
    PP.ell(g, cx-6, cy-6, cw2*0.45, 5); g.fill(); }
  // flying post: stamped envelopes drifting through the upper corners
  // (identical in both panels — backdrop, never a fake difference)
  for(var ev=0;ev<3;ev++){ var ex = ox + 70 + (ev/2)*460 + (rand()-0.5)*30,
        ey = oy + 30 + rand()*88, er = (rand()-0.5)*0.55, es = 0.8+rand()*0.55;
    g.save(); g.translate(ex, ey); g.rotate(er); g.scale(es, es);
    g.shadowColor='rgba(30,22,60,.35)'; g.shadowBlur=5; g.shadowOffsetY=3;
    PP.rr(g,-17,-11,34,22,3); PP.fillStroke(g,'#fff8e6','rgba(90,70,40,.55)',1.6);
    g.shadowBlur=0; g.shadowOffsetY=0;
    PP.poly(g,[-17,-11,17,-11,0,3]); PP.fillStroke(g,'#f2e3c9','rgba(90,70,40,.4)',1.2);
    PP.rr(g,7,-9,8,9,1.5); PP.fillStroke(g,['#e05260','#3aa7c9','#5da24a'][ev%3]);
    PP.starPath(g,11,-4.5,2.8,5,0.5); PP.fillStroke(g,'#ffffff');
    g.strokeStyle='rgba(90,70,40,.5)'; g.lineWidth=1.4; g.beginPath();
    g.moveTo(-13,5); g.lineTo(2,5); g.moveTo(-13,8.5); g.lineTo(-2,8.5); g.stroke();
    g.restore(); }
  g.strokeStyle = 'rgba(40,40,80,.6)'; g.lineWidth = 2.4; g.lineCap='round';
  for(var b=0;b<6;b++){ var bx = ox + 26 + rand()*548, by = oy + 24 + rand()*96, bs = 5+rand()*5;
    g.beginPath(); g.arc(bx-bs, by, bs, Math.PI*1.15, Math.PI*1.85);
    g.arc(bx+bs, by, bs, Math.PI*1.15, Math.PI*1.85); g.stroke(); }
  // poster colour arcs: three clean concentric bands in world hues —
  // the panel reads as a designed postcard, not scattered clutter
  [[268,'rgba(255,255,255,.20)'],[232,'rgba(242,201,76,.20)'],[196,'rgba(255,255,255,.14)']]
  .forEach(function(arc){
    g.strokeStyle = arc[1]; g.lineWidth = 17;
    g.beginPath(); g.arc(ox+300, oy+330, arc[0], Math.PI*1.08, Math.PI*1.92); g.stroke(); });
  // far ridge: peak height, jaggedness and crest colour all vary by
  // world + scene seed, so no two worlds share the same mountain line
  var peakAmp = 18 + (scene.worldIndex % 5) * 7;
  var peakFreq = 0.014 + (scene.worldIndex % 4) * 0.004;
  var farGr = g.createLinearGradient(0, oy+118, 0, oy+252);
  farGr.addColorStop(0, PP.shade(w.far, 38)); farGr.addColorStop(1, PP.shade(w.far,-22));
  g.fillStyle = farGr; g.beginPath(); g.moveTo(ox, oy+196);
  var crest = [];
  for(var x=0;x<=PP.PANEL_W;x+=24){
    var cyy = oy+150 + Math.sin(x*peakFreq+scene.backdropSeed)*peakAmp
      + Math.sin(x*0.047+scene.backdropSeed*3)*7 + rand()*10;
    crest.push([ox+x, cyy]); g.lineTo(ox+x, cyy); }
  g.lineTo(ox+PP.PANEL_W, oy+PP.PANEL_H); g.lineTo(ox, oy+PP.PANEL_H); g.closePath(); g.fill();
  g.strokeStyle='rgba(255,255,255,.5)'; g.lineWidth=2.4; g.beginPath();
  crest.forEach(function(p,i){ i ? g.lineTo(p[0],p[1]) : g.moveTo(p[0],p[1]); }); g.stroke();
  g.strokeStyle='rgba(20,20,50,.20)'; g.lineWidth=2;
  for(var sl=0;sl<10;sl++){ var slx = ox+16+rand()*568, sly = oy+166+rand()*56;
    g.beginPath(); g.moveTo(slx, sly); g.lineTo(slx+12+rand()*16, sly+9+rand()*8); g.stroke(); }
  g.fillStyle = 'rgba(255,255,255,.55)';
  for(var s2=0;s2<8;s2++){ var px = ox+30+rand()*540;
    PP.tri(g, px-11, oy+160+rand()*10, px+11, oy+160+rand()*10, px, oy+140+rand()*8); g.fill(); }
  // aerial perspective: a haze veil over the far ridge so it sits
  // BEHIND the mid hills instead of on the same flat plane
  var haze = g.createLinearGradient(0, oy+112, 0, oy+238);
  haze.addColorStop(0,'rgba(240,248,255,.34)');
  haze.addColorStop(0.65,'rgba(240,248,255,.13)');
  haze.addColorStop(1,'rgba(240,248,255,0)');
  g.fillStyle = haze; g.fillRect(ox, oy+112, PP.PANEL_W, 126);
  // mid hills: gradient + contour bands + two-tone tree line + lit houses
  var midGr = g.createLinearGradient(0, oy+200, 0, oy+300);
  midGr.addColorStop(0, PP.shade(w.mid, 26)); midGr.addColorStop(1, PP.shade(w.mid,-30));
  g.fillStyle = midGr; g.beginPath(); g.moveTo(ox, oy+252);
  for(var x2=0;x2<=PP.PANEL_W;x2+=40)
    g.lineTo(ox+x2, oy+218 + Math.cos(x2*0.017+scene.backdropSeed*2)*17 + rand()*8);
  g.lineTo(ox+PP.PANEL_W, oy+PP.PANEL_H); g.lineTo(ox, oy+PP.PANEL_H); g.closePath(); g.fill();
  g.strokeStyle='rgba(255,255,255,.22)'; g.lineWidth=2;
  [0,1,2].forEach(function(band){ g.beginPath();
    for(var bx2=0;bx2<=PP.PANEL_W;bx2+=40){
      var byy = oy+234+band*17 + Math.cos(bx2*0.017+scene.backdropSeed*2)*15;
      bx2 ? g.lineTo(ox+bx2,byy) : g.moveTo(ox+bx2,byy); } g.stroke(); });
  for(var t=0;t<30;t++){ var tx = ox+10+rand()*580, ty = oy+212+rand()*40, ts = 7+rand()*10;
    // three tree silhouettes rotate through the tree line: pine,
    // round canopy and palm-fan — varied, never one repeated triangle
    var treeKind = (t + scene.worldIndex) % 3;
    if(treeKind === 0){
      g.fillStyle = PP.shade(w.mid,-42);
      PP.tri(g, tx-ts, ty, tx+ts, ty, tx, ty-ts*2.1); g.fill();
      g.fillStyle = PP.shade(w.mid, 14);
      PP.tri(g, tx-ts*0.55, ty-ts*0.5, tx+ts*0.2, ty-ts*0.5, tx, ty-ts*1.65); g.fill();
    } else if(treeKind === 1){
      g.fillStyle = PP.shade(w.mid,-30);
      PP.circ(g, tx, ty-ts*1.15, ts*0.95); g.fill();
      g.fillStyle = PP.shade(w.mid, 22);
      PP.circ(g, tx-ts*0.35, ty-ts*1.45, ts*0.55); g.fill();
      PP.circ(g, tx+ts*0.4, ty-ts*0.9, ts*0.5); g.fill();
    } else {
      g.strokeStyle = PP.shade(w.mid,-36); g.lineWidth = 3; g.lineCap='round';
      for(var fr=0;fr<5;fr++){ var fa = -Math.PI*0.85 + fr*Math.PI*0.18;
        g.beginPath(); g.moveTo(tx, ty-ts*1.5);
        g.quadraticCurveTo(tx+Math.cos(fa)*ts*1.2, ty-ts*1.5+Math.sin(fa)*ts*0.9,
          tx+Math.cos(fa)*ts*1.7, ty-ts*1.5+Math.sin(fa)*ts*0.9+ts*0.55); g.stroke(); }
    }
    g.fillStyle = 'rgba(70,45,25,.8)'; g.fillRect(tx-1.4, ty, 2.8, 4); }
  for(var h=0;h<6;h++){ var hx = ox+26+rand()*540, hy = oy+224+rand()*26;
    g.fillStyle='rgba(30,25,55,.25)'; g.fillRect(hx+2, hy+11, 19, 3);
    var hw = g.createLinearGradient(hx,hy,hx,hy+13);
    hw.addColorStop(0,'#fff8e6'); hw.addColorStop(1,'#e8d5ae');
    g.fillStyle = hw; g.fillRect(hx, hy, 19, 13);
    PP.tri(g, hx-3, hy, hx+22, hy, hx+9, hy-10);
    PP.fillStroke(g, 'rgba(150,62,52,.95)','rgba(70,35,30,.6)',1.2);
    g.fillStyle = '#ffe45e'; g.fillRect(hx+3, hy+4, 5, 6); g.fillRect(hx+11, hy+4, 5, 6);
    g.strokeStyle='rgba(90,60,30,.7)'; g.lineWidth=1;
    g.strokeRect(hx+3, hy+4, 5, 6); g.strokeRect(hx+11, hy+4, 5, 6); }
  // ground with texture, winding path, river sheen on diagonal layout
  var gr = g.createLinearGradient(0, oy+236, 0, oy+PP.PANEL_H);
  gr.addColorStop(0, w.ground[0]); gr.addColorStop(1, w.ground[1]);
  g.fillStyle = gr; g.fillRect(ox, oy+238, PP.PANEL_W, PP.PANEL_H-238);
  g.strokeStyle = 'rgba(255,250,235,.5)'; g.lineWidth = 17; g.lineCap='round';
  g.beginPath(); g.moveTo(ox-10, oy+330);
  g.bezierCurveTo(ox+170, oy+288, ox+330, oy+336, ox+470, oy+292);
  g.bezierCurveTo(ox+540, oy+272, ox+580, oy+300, ox+612, oy+288); g.stroke();
  if(scene.layout === 2){ // the river the banks flank
    g.strokeStyle = 'rgba(94,200,230,.55)'; g.lineWidth = 19;
    g.beginPath(); g.moveTo(ox+16, oy+336); g.lineTo(ox+584, oy+96); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.65)'; g.lineWidth = 3;
    for(var r2=0;r2<9;r2++){ var rt = r2/8;
      g.beginPath(); g.moveTo(ox+30+rt*520, oy+322-rt*216);
      g.lineTo(ox+58+rt*520, oy+310-rt*216); g.stroke(); } }
  if(scene.layout === 1){ // arc plaza paving: concentric rings, radial
    // spokes and a postmark medallion fill the plaza floor (identical in
    // both panels, drawn under the props, so it fakes no difference)
    // dark under-stroke + cream top-stroke: readable on snow and on night
    // grounds alike
    [86,146,208,272].forEach(function(rad){
      g.strokeStyle = 'rgba(70,54,110,.34)'; g.lineWidth = 5;
      g.beginPath(); g.ellipse(ox+300, oy+332, rad, rad*0.40, 0, Math.PI, 2*Math.PI);
      g.stroke();
      g.strokeStyle = 'rgba(255,250,235,.50)'; g.lineWidth = 2.4;
      g.beginPath(); g.ellipse(ox+300, oy+332, rad, rad*0.40, 0, Math.PI, 2*Math.PI);
      g.stroke(); });
    for(var sp=0;sp<9;sp++){ var sa = Math.PI + sp*Math.PI/8;
      g.strokeStyle = 'rgba(70,54,110,.28)'; g.lineWidth = 4.4;
      g.beginPath();
      g.moveTo(ox+300+Math.cos(sa)*40, oy+332+Math.sin(sa)*16);
      g.lineTo(ox+300+Math.cos(sa)*272, oy+332+Math.sin(sa)*109);
      g.stroke();
      g.strokeStyle = 'rgba(255,250,235,.38)'; g.lineWidth = 2;
      g.beginPath();
      g.moveTo(ox+300+Math.cos(sa)*40, oy+332+Math.sin(sa)*16);
      g.lineTo(ox+300+Math.cos(sa)*272, oy+332+Math.sin(sa)*109);
      g.stroke(); }
    PP.circ(g, ox+300, oy+322, 27);
    PP.fillStroke(g, 'rgba(255,248,230,.30)', 'rgba(255,250,235,.55)', 2.6);
    PP.starPath(g, ox+300, oy+322, 15, 5, 0.5);
    PP.fillStroke(g, 'rgba(242,201,76,.55)');
    // planter dots along the inner ring
    for(var pl=0;pl<12;pl++){ var pa = Math.PI + pl*Math.PI/11;
      var px2 = ox+300+Math.cos(pa)*118, py2 = oy+332+Math.sin(pa)*47;
      g.fillStyle = PP.shade(w.mid,-18); PP.circ(g, px2, py2, 6); g.fill();
      g.fillStyle = ['#f27ab0','#ffe45e','#ffffff'][pl%3];
      PP.circ(g, px2, py2-3, 3.2); g.fill(); }
  }
  // ground texture: mown diagonal bands, stepping stones on the path,
  // dense speckle — the floor is printed, never flat
  g.save(); g.beginPath(); g.rect(ox, oy+238, PP.PANEL_W, PP.PANEL_H-238); g.clip();
  g.fillStyle='rgba(255,255,255,.07)';
  for(var mb=-4;mb<16;mb++){ g.save(); g.translate(ox+mb*52, oy+238); g.rotate(0.5);
    g.fillRect(0, -40, 26, 220); g.restore(); }
  g.restore();
  for(var ps=0;ps<13;ps++){ var pst = ps/12;
    var psx = ox+36+pst*528, psy = oy+324-Math.sin(pst*Math.PI)*30+(rand()-0.5)*8;
    PP.ell(g, psx, psy, 13+rand()*5, 5+rand()*2);
    PP.fillStroke(g,'rgba(255,250,235,.55)','rgba(90,70,40,.28)',1.2); }
  for(var d=0;d<110;d++){ var dx = ox+rand()*PP.PANEL_W, dy = oy+242+rand()*100;
    g.fillStyle = rand()<0.55 ? 'rgba(255,255,255,.45)' : 'rgba(60,50,30,.20)';
    PP.circ(g, dx, dy, 1.4+rand()*2.4); g.fill(); }
  // coloured flower patches scattered over the floor (identical both
  // panels): the ground is a printed meadow, never a dark flat band
  for(var fp=0;fp<26;fp++){ var fpx = ox+14+rand()*572, fpy = oy+252+rand()*84;
    g.fillStyle = ['#f27ab0','#ffe45e','#ffffff','#f28c3b','#a88fe8'][fp%5];
    for(var pp2=0;pp2<5;pp2++){ var pa3 = pp2*Math.PI*2/5;
      PP.circ(g, fpx+Math.cos(pa3)*3.6, fpy+Math.sin(pa3)*3.6, 2.9); g.fill(); }
    PP.circ(g, fpx, fpy, 2.3); g.fillStyle='#fff3b0'; g.fill(); }
  // corner framing: hanging lantern strings in both top corners, so the
  // arc-plaza sky corners are dressed in every layout and world
  [-1,1].forEach(function(sd){
    var cx0 = sd<0 ? ox+4 : ox+PP.PANEL_W-4;
    g.strokeStyle='rgba(40,30,60,.55)'; g.lineWidth=2; g.beginPath();
    g.moveTo(cx0, oy+2);
    g.quadraticCurveTo(cx0-sd*74, oy+34, cx0-sd*148, oy+8); g.stroke();
    for(var li=0;li<5;li++){ var lt = li/4;
      var lx2 = cx0 - sd*(14+lt*124), ly2 = oy+10+Math.sin(lt*Math.PI)*20;
      g.strokeStyle='rgba(40,30,60,.55)'; g.lineWidth=1.6; g.beginPath();
      g.moveTo(lx2, ly2-6); g.lineTo(lx2, ly2+2); g.stroke();
      var lg2 = g.createRadialGradient(lx2-2,ly2+7,1,lx2,ly2+9,11);
      lg2.addColorStop(0,'#fff6c9');
      lg2.addColorStop(1,['#e05260','#f2a65a','#3aa7c9','#5da24a','#f27ab0'][li%5]);
      PP.ell(g, lx2, ly2+10, 7.5, 9);
      PP.fillStroke(g, lg2, 'rgba(40,30,60,.5)', 1.4);
      PP.starPath(g, lx2, ly2+10, 3.4, 5, 0.5); PP.fillStroke(g,'rgba(255,255,255,.85)'); }
  });
  // foreground grass + flowers framing the bottom edge (two layers)
  for(var f=0;f<48;f++){ var fx = ox+6+rand()*588, fy = oy+PP.PANEL_H-2-rand()*14;
    g.strokeStyle = PP.shade(w.mid, f%2 ? -26 : -8); g.lineWidth = 2.6; g.beginPath();
    g.moveTo(fx, fy+8); g.quadraticCurveTo(fx-3, fy-4, fx-7, fy-10-rand()*7);
    g.moveTo(fx, fy+8); g.quadraticCurveTo(fx+1, fy-6, fx+1, fy-13-rand()*6);
    g.moveTo(fx, fy+8); g.quadraticCurveTo(fx+3, fy-5, fx+7, fy-11-rand()*6); g.stroke();
    if(rand()<0.45){ var fc=['#f27ab0','#ffe45e','#ffffff','#f28c3b'][Math.floor(rand()*4)];
      for(var pt2=0;pt2<5;pt2++){ var pa2=pt2*Math.PI*2/5;
        PP.circ(g, fx+Math.cos(pa2)*3.4, fy-13+Math.sin(pa2)*3.4, 2.7);
        g.fillStyle=fc; g.fill(); }
      PP.circ(g, fx, fy-13, 2.2); g.fillStyle='#fff3b0'; g.fill(); } }
  // warm light pool where the sun lands + a soft foreground shade
  // band: the floor gains a lit centre and a near edge, never flat
  var pool = g.createRadialGradient(ox+310, oy+292, 30, ox+310, oy+292, 330);
  pool.addColorStop(0,'rgba(255,244,200,.22)');
  pool.addColorStop(0.6,'rgba(255,244,200,.08)');
  pool.addColorStop(1,'rgba(255,244,200,0)');
  g.fillStyle = pool; g.fillRect(ox, oy+180, PP.PANEL_W, PP.PANEL_H-180);
  var fgShade = g.createLinearGradient(0, oy+286, 0, oy+PP.PANEL_H);
  fgShade.addColorStop(0,'rgba(30,24,60,0)');
  fgShade.addColorStop(1,'rgba(30,24,60,.13)');
  g.fillStyle = fgShade; g.fillRect(ox, oy+286, PP.PANEL_W, PP.PANEL_H-286);
  // barely-there vignette: bright clean panels, no dark corners
  var vg = g.createRadialGradient(ox+300, oy+172, 260, ox+300, oy+172, 440);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(24,18,48,.10)');
  g.fillStyle = vg; g.fillRect(ox, oy, PP.PANEL_W, PP.PANEL_H);
  g.restore();
};

// Backdrop is identical in both panels and static per scene: render it
// once to an offscreen canvas and blit it (keeps the game at full fps
// despite the layered gradients/textures).
PP._backdropCache = {key:null, canvas:null};
PP.drawBackdrop = function(g, scene, ox, oy){
  var key = scene.level + ':' + scene.layout;
  if(PP._backdropCache.key !== key){
    var cv = document.createElement('canvas');
    cv.width = PP.PANEL_W; cv.height = PP.PANEL_H;
    PP.drawBackdropRaw(cv.getContext('2d'), scene, 0, 0);
    PP._backdropCache = {key:key, canvas:cv};
  }
  g.drawImage(PP._backdropCache.canvas, ox, oy);
};

// Each glyph owns a colour as well as a shape, so a GLYPH difference reads
// at a glance: gold star / pink heart / cyan diamond / green disc.
PP.GLYPH_COLOURS = ['#f2c94c', '#f27ab0', '#4ad2e8', '#5fe08a'];

// FEW, BIG labels: only the HERO and 4 front-row IMPORTANT props carry
// a name plate (13px, hero 15px — readable when the sheet shrinks to
// 400px), and the colour-coded glyph lives ONLY inside those plates.
// Supporting props carry no glyph badge at all — no floating discs
// cluttering the panel. The SAME indices are labelled on both panels
// and the name is locked to the left panel's prop, so a label can
// never leak a difference (no CRATE-vs-FISH giveaway) or point at the
// wrong object. Non-glyph difference targets are never labelled; the
// GLYPH target always is (mutations.js steers it onto an important
// prop), so its flipped glyph is always drawn, big, inside the pill.
// Pills never stack or truncate.
PP.LABEL_FONT_MIN = 13;
PP.HERO_SCALE = 1.72;
PP.GLYPH_BADGE_R = 7.6; // glyph disc radius inside the name pill
PP.labelRect = function(g, prop, x, y, s, originX, hero){
  var font = hero ? 15 : PP.LABEL_FONT_MIN;
  g.save();
  g.font = 'bold ' + font + 'px "Trebuchet MS",sans-serif';
  var tw = g.measureText((hero ? '★ ' : '') + prop.name).width + 42;
  g.restore();
  var lx = Math.max(originX + 3, Math.min(originX + PP.PANEL_W - tw - 3, x - tw/2));
  return {x:lx, y:y + 6, w:tw, h:hero ? 24 : 21, cx:x, baseY:y, s:s,
          font:font, hero:!!hero};
};
PP.labeledIndices = function(scene){
  var objects = scene.objects, heroIndex = scene.heroIndex;
  var diffIdx = {}, glyphIdx = -1;
  (scene.diffs || []).forEach(function(d){
    if(d.extra) return;
    if(d.kind === 'glyph') glyphIdx = d.index; else diffIdx[d.index] = true;
  });
  var chosen = [heroIndex], names = {};
  names[objects[heroIndex].propId] = true;
  // the GLYPH target is an important prop by construction and always
  // keeps its plate — that plate's glyph is the difference
  if(glyphIdx >= 0 && glyphIdx !== heroIndex &&
     !names[objects[glyphIdx].propId]){
    chosen.push(glyphIdx); names[objects[glyphIdx].propId] = true;
  }
  objects.map(function(o,i){ return i; })
    .filter(function(i){ return i !== heroIndex && !diffIdx[i] &&
                                 i !== glyphIdx; })
    .sort(function(a,b){ return objects[b].y - objects[a].y; })
    .forEach(function(i){
      if(chosen.length >= PP.MAX_LABELS_PER_PANEL) return;
      if(names[objects[i].propId]) return; // never two identical plates
      var spaced = chosen.every(function(j){
        return Math.abs(objects[i].x - objects[j].x) > 112 ||
               Math.abs(objects[i].y - objects[j].y) > 48; });
      if(spaced){ chosen.push(i); names[objects[i].propId] = true; }
    });
  return chosen;
};
PP.layoutLabels = function(g, scene, objects, ox, oy, mirror){
  var placed = [], out = [];
  PP.labeledIndices(scene).forEach(function(idx){
    var o = objects[idx], base = scene.objects[idx];
    if(!o || !base) return;
    // plate anchored to the LEFT panel's position on both panels
    // (mirrored on the right), name locked to the left prop; only the
    // glyph inside the pill follows this panel, so a GLYPH difference
    // on the hero still flips visibly.
    var px = mirror ? ox + (PP.PANEL_W - base.x) : ox + base.x;
    var r = PP.labelRect(g, PP.PROP_BY_ID[base.propId], px, oy + base.y,
                         base.s, ox, idx === scene.heroIndex);
    r.prop = PP.PROP_BY_ID[base.propId]; r.glyph = o.glyph;
    // try offsets around the feet until the pill clears every placed
    // pill and stays in-panel; a stem keeps it locked to its object
    var baseY = r.y, bestY = null, bestScore = 1e9;
    [0,20,-20,40,-40,60,-60,80,-80].forEach(function(off){
      var cy = baseY + off;
      if(cy < oy + 2 || cy + r.h > oy + PP.PANEL_H - 2) return;
      var score = Math.abs(off);
      placed.forEach(function(p){
        var ox2 = Math.min(r.x+r.w, p.x+p.w) - Math.max(r.x, p.x);
        var oy2 = Math.min(cy+r.h, p.y+p.h) - Math.max(cy, p.y);
        if(ox2 > -2 && oy2 > -1.5) score += 10000 + ox2*oy2;
      });
      if(score < bestScore){ bestScore = score; bestY = cy; }
    });
    r.y = bestY === null
      ? Math.max(oy + 2, Math.min(oy + PP.PANEL_H - r.h - 2, baseY)) : bestY;
    placed.push(r); out.push(r);
  });
  return out;
};
PP.drawPropLabel = function(g, r){
  g.save();
  if(Math.abs(r.y - (r.baseY + 5)) > 2){ // stem back to the object's feet
    g.strokeStyle='rgba(28,22,52,.75)'; g.lineWidth=2; g.beginPath();
    g.moveTo(r.cx, r.baseY + 2);
    g.lineTo(Math.max(r.x+8, Math.min(r.x+r.w-8, r.cx)),
             r.y > r.baseY ? r.y : r.y + r.h); g.stroke();
    PP.circ(g, r.cx, r.baseY + 2, 2.6); g.fillStyle='#f2c94c'; g.fill(); }
  PP.rr(g, r.x, r.y+2.5, r.w, r.h, 8.5);
  g.fillStyle='rgba(16,11,38,.45)'; g.fill();
  PP.rr(g, r.x, r.y, r.w, r.h, 8.5);
  var pg = g.createLinearGradient(0, r.y, 0, r.y + r.h);
  pg.addColorStop(0,'rgba(52,42,96,.96)'); pg.addColorStop(1,'rgba(24,18,52,.96)');
  g.fillStyle = pg; g.fill();
  g.strokeStyle = 'rgba(242,201,76,.85)'; g.lineWidth = 1.5; g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 1; g.beginPath();
  g.moveTo(r.x+9, r.y+2.2); g.lineTo(r.x+r.w-9, r.y+2.2); g.stroke();
  // locked glyph badge inside the pill — the GLYPH mutation flips this to
  // the opposite shape+colour, big enough to spot while comparing panels
  var gx = r.x + 12.5, gy = r.y + r.h/2, glyph = r.glyph;
  PP.circ(g, gx, gy, 7.6);
  PP.fillStroke(g,'rgba(255,248,230,.18)','rgba(255,248,230,.45)',1.1);
  g.fillStyle = PP.GLYPH_COLOURS[glyph] || '#f2c94c';
  if(glyph === 0){ PP.starPath(g, gx, gy, 6.6, 5, 0.5); g.fill(); }
  else if(glyph === 1){ PP.heartPath(g, gx, gy + 1.4, 5.2); g.fill(); }
  else if(glyph === 2){ PP.poly(g,[gx,gy-6.6,gx+5.7,gy,gx,gy+6.6,gx-5.7,gy]); g.fill(); }
  else { PP.circ(g, gx, gy, 5.2); g.fill();
    g.fillStyle = 'rgba(28,22,52,.9)'; PP.circ(g, gx, gy, 2.3); g.fill(); }
  g.font = 'bold ' + r.font + 'px "Trebuchet MS",sans-serif';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillStyle = 'rgba(0,0,0,.55)';
  g.fillText((r.hero?'★ ':'')+r.prop.name, r.x + r.w/2 + 9.5, gy + 1.1);
  g.fillStyle = '#ffffff';
  g.fillText((r.hero?'★ ':'')+r.prop.name, r.x + r.w/2 + 9.5, gy);
  g.restore();
};
// Glyph carriers: ONLY the hero + important props, via the glyph disc
// inside their name pill (drawPropLabel). There is deliberately no
// floating badge painter any more — supporting props (and the EXTRA
// prop) carry nothing, so the panel reads clean at thumbnail size.
// GLYPH mutations are steered onto important props in mutations.js,
// and Drifting Post only relocates a glyph diff between important
// props (modes.js), so the flipped glyph is always drawn.
PP.badgeIndices = function(scene){
  return PP.labeledIndices(scene);
};
// Carrier anchor positions (the labelled props' feet): audited across
// all 450 scenes in verify.mjs — carriers are spaced, never stacked.
PP.badgePositions = function(scene, objects){
  var pos = {};
  PP.badgeIndices(scene).forEach(function(idx){
    var o = scene.objects[idx];
    pos[idx] = {x: o.x, y: o.y};
  });
  return pos;
};
PP.drawPanelLabels = function(g, scene, objects, ox, oy, mirror){
  g.save(); g.beginPath(); g.rect(ox, oy, PP.PANEL_W, PP.PANEL_H); g.clip();
  PP.layoutLabels(g, scene, objects, ox, oy, mirror)
    .forEach(function(r){ PP.drawPropLabel(g, r); });
  g.restore();
};

PP.drawPanelObjects = function(g, scene, objects, ox, oy, mirror){
  g.save(); g.beginPath(); g.rect(ox, oy, PP.PANEL_W, PP.PANEL_H); g.clip();
  if(mirror){ g.translate(ox + PP.PANEL_W, 0); g.scale(-1, 1); g.translate(-ox, 0); }
  var drawOne = function(o, idx){
    if(o.hidden) return;
    var prop = PP.PROP_BY_ID[o.propId];
    var hero = idx === scene.heroIndex;
    var sc = o.s * (hero ? PP.HERO_SCALE : 1);
    if(hero){ // HERO staging: gold aura, sunburst rays, plinth, sparkles —
      // one big detailed object dominates the panel (same staging both
      // panels, so it never fakes a difference)
      var hx = ox + o.x, hy = oy + o.y;
      var aura = g.createRadialGradient(hx, hy-52*sc, 8, hx, hy-52*sc, 104*sc);
      aura.addColorStop(0,'rgba(255,232,150,.55)');
      aura.addColorStop(0.6,'rgba(255,205,90,.22)');
      aura.addColorStop(1,'rgba(255,205,90,0)');
      g.fillStyle = aura; PP.circ(g, hx, hy-52*sc, 104*sc); g.fill();
      g.fillStyle = 'rgba(255,220,120,.20)';
      for(var ray=0;ray<12;ray++){ var ra2 = ray*Math.PI/6 + 0.26;
        PP.tri(g, hx+Math.cos(ra2)*40*sc, hy-52*sc+Math.sin(ra2)*40*sc,
               hx+Math.cos(ra2+0.16)*40*sc, hy-52*sc+Math.sin(ra2+0.16)*40*sc,
               hx+Math.cos(ra2+0.08)*88*sc, hy-52*sc+Math.sin(ra2+0.08)*88*sc);
        g.fill(); }
      // cast shadow under the plinth, thrown with the key light
      g.save(); g.translate(hx+16*sc, hy+9*sc); g.scale(1, 0.24);
      var plinthShadow = g.createRadialGradient(0,0,2,0,0,58*sc);
      plinthShadow.addColorStop(0,'rgba(28,22,58,.34)');
      plinthShadow.addColorStop(1,'rgba(28,22,58,0)');
      g.fillStyle = plinthShadow; PP.circ(g,0,0,58*sc); g.fill(); g.restore();
      PP.ell(g, hx, hy+4, 52*sc, 11*sc);
      var plinth = g.createLinearGradient(hx-52*sc, hy-7*sc, hx+52*sc, hy+15*sc);
      plinth.addColorStop(0,'#fff3c4'); plinth.addColorStop(0.45,'#ffe9a8');
      plinth.addColorStop(1,'#c98f2b');
      PP.fillStroke(g, plinth, 'rgba(110,75,20,.65)', 2);
      PP.ell(g, hx, hy+3, 40*sc, 7.5*sc);
      g.strokeStyle='rgba(255,255,255,.65)'; g.lineWidth=1.8; g.stroke();
      // bevel: lit top rim, shaded front lip — a turned-gold disc
      g.beginPath(); g.ellipse(hx, hy+2, 50*sc, 10*sc, 0, Math.PI*1.05, Math.PI*1.95);
      g.strokeStyle='rgba(255,255,240,.9)'; g.lineWidth=2.2; g.stroke();
      g.beginPath(); g.ellipse(hx, hy+5, 50*sc, 10*sc, 0, Math.PI*0.08, Math.PI*0.92);
      g.strokeStyle='rgba(120,80,20,.55)'; g.lineWidth=2.4; g.stroke();
    }
    PP.drawProp(g, prop, ox + o.x, oy + o.y, sc, {
      flip: o.flip, pattern: o.pattern, detail: !o.detailOff,
      alt: o.alt, glyph: o.glyph, rotate: o.rotate || 0,
      shadow: o.shadowGlow ? 'glow' : 'normal'});
    if(hero){
      g.fillStyle='#ffe45e';
      [[-46,-96],[44,-104],[-58,-52],[56,-44],[0,-122]].forEach(function(q){
        PP.starPath(g, ox+o.x+q[0]*sc, oy+o.y+q[1]*sc, 6.5, 4, 0.32); g.fill(); });
    }
    if(o.halo){ // HALOED mutation: a gold halo ring over the prop
      PP.ell(g, ox + o.x, oy + o.y - 74*sc, 17*sc, 6*sc);
      g.strokeStyle = 'rgba(242,201,76,.95)'; g.lineWidth = 4.4*sc; g.stroke();
      PP.ell(g, ox + o.x, oy + o.y - 74*sc, 17*sc, 6*sc);
      g.strokeStyle = 'rgba(255,248,230,.8)'; g.lineWidth = 1.6*sc; g.stroke();
    }
    if(o.countMini){ // DOUBLED mutation: a mini twin beside the original
      PP.drawProp(g, prop, ox + o.x + 30*sc, oy + o.y + 2, sc*0.52,
        {flip:o.flip, glyph:null, shadow:'normal'}); }
  };
  objects.forEach(function(o, idx){ if(idx !== scene.heroIndex) drawOne(o, idx); });
  if(objects[scene.heroIndex]) drawOne(objects[scene.heroIndex], scene.heroIndex);
  g.restore();
  // few big name plates (glyph inside) on top, readable mirrored
  PP.drawPanelLabels(g, scene, objects, ox, oy, mirror);
};

// Found ring: drawn around the prop body, label sits below the ring.
PP.drawFoundRing = function(g, x, y, r, t, chain){
  g.save();
  g.strokeStyle = 'rgba(46,204,113,.95)'; g.lineWidth = 3.6;
  g.beginPath(); g.ellipse(x, y, r, r*0.92, 0, 0, 6.2832); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.5;
  g.beginPath(); g.ellipse(x, y, r+3.6, (r+3.6)*0.92, 0, 0, 6.2832); g.stroke();
  // postmark stamp tick at the ring's top-right
  PP.circ(g, x + r*0.78, y - r*0.72, 9.5);
  PP.fillStroke(g, '#2ecc71', 'rgba(255,255,255,.95)', 2.4);
  g.strokeStyle = '#ffffff'; g.lineWidth = 3.4; g.lineCap='round'; g.beginPath();
  g.moveTo(x + r*0.78 - 5, y - r*0.72); g.lineTo(x + r*0.78 - 1.4, y - r*0.72 + 4.4);
  g.lineTo(x + r*0.78 + 5.6, y - r*0.72 - 4.6); g.stroke();
  if(chain){ PP.starPath(g, x, y - r - 9, 7, 5, 0.5);
    PP.fillStroke(g, '#f2a65a', 'rgba(255,255,255,.9)', 1.6); }
  g.restore();
};
