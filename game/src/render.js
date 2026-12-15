// PARALLAX POST — scene rendering: layered backdrop (identical in both
// panels so it never fakes a difference), themed props with locked labels,
// found rings on BOTH panels that never cover a label.
'use strict';
var PP = window.PP;

PP.drawBackdrop = function(g, scene, ox, oy){
  var w = scene.world, rand = PP.rng(scene.backdropSeed);
  g.save(); g.beginPath(); g.rect(ox, oy, PP.PANEL_W, PP.PANEL_H); g.clip();
  var sky = g.createLinearGradient(0, oy, 0, oy + PP.PANEL_H);
  sky.addColorStop(0, w.sky[0]); sky.addColorStop(1, w.sky[1]);
  g.fillStyle = sky; g.fillRect(ox, oy, PP.PANEL_W, PP.PANEL_H);
  // sun / moon with glow
  var sx = ox + 70 + rand()*120, sy = oy + 52 + rand()*26;
  var glow = g.createRadialGradient(sx, sy, 6, sx, sy, 74);
  glow.addColorStop(0, 'rgba(255,244,190,.85)'); glow.addColorStop(1, 'rgba(255,244,190,0)');
  g.fillStyle = glow; g.fillRect(sx-80, sy-80, 160, 160);
  PP.circ(g, sx, sy, 26); PP.fillStroke(g, w.sun, 'rgba(90,70,30,.35)');
  // drifting cloud bands + birds / stars
  g.fillStyle = 'rgba(255,255,255,.82)';
  for(var c=0;c<6;c++){ var cx = ox + rand()*PP.PANEL_W, cy = oy + 24 + rand()*74;
    PP.ell(g, cx, cy, 34+rand()*26, 10+rand()*6); g.fill();
    PP.ell(g, cx+22, cy-7, 22, 9); g.fill(); }
  g.strokeStyle = 'rgba(40,40,80,.55)'; g.lineWidth = 2.2; g.lineCap='round';
  for(var b=0;b<7;b++){ var bx = ox + 40 + rand()*520, by = oy + 30 + rand()*80, bs = 5+rand()*5;
    g.beginPath(); g.arc(bx-bs, by, bs, Math.PI*1.15, Math.PI*1.85);
    g.arc(bx+bs, by, bs, Math.PI*1.15, Math.PI*1.85); g.stroke(); }
  // far silhouette ridge
  g.fillStyle = w.far; g.beginPath(); g.moveTo(ox, oy+196);
  for(var x=0;x<=PP.PANEL_W;x+=40)
    g.lineTo(ox+x, oy+150 + Math.sin(x*0.021+scene.backdropSeed)*26 + rand()*14);
  g.lineTo(ox+PP.PANEL_W, oy+PP.PANEL_H); g.lineTo(ox, oy+PP.PANEL_H); g.closePath(); g.fill();
  g.fillStyle = 'rgba(255,255,255,.38)';
  for(var s2=0;s2<5;s2++){ var px = ox+40+rand()*520;
    PP.tri(g, px-10, oy+162+rand()*10, px+10, oy+162+rand()*10, px, oy+144+rand()*8); g.fill(); }
  // mid hills + distant tree line + tiny lit houses
  g.fillStyle = w.mid; g.beginPath(); g.moveTo(ox, oy+252);
  for(var x2=0;x2<=PP.PANEL_W;x2+=50)
    g.lineTo(ox+x2, oy+222 + Math.cos(x2*0.017+scene.backdropSeed*2)*17 + rand()*8);
  g.lineTo(ox+PP.PANEL_W, oy+PP.PANEL_H); g.lineTo(ox, oy+PP.PANEL_H); g.closePath(); g.fill();
  for(var t=0;t<26;t++){ var tx = ox+14+rand()*572, ty = oy+216+rand()*34, ts = 7+rand()*9;
    g.fillStyle = PP.shade(w.mid,-34);
    PP.tri(g, tx-ts, ty, tx+ts, ty, tx, ty-ts*2.1); g.fill(); }
  for(var h=0;h<5;h++){ var hx = ox+40+rand()*520, hy = oy+228+rand()*22;
    g.fillStyle = 'rgba(255,248,230,.92)'; g.fillRect(hx, hy, 17, 12);
    PP.tri(g, hx-2, hy, hx+19, hy, hx+8, hy-9); PP.fillStroke(g, 'rgba(120,60,50,.9)');
    g.fillStyle = '#ffe9b8'; g.fillRect(hx+6, hy+4, 5, 5); }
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
  for(var d=0;d<150;d++){ var dx = ox+rand()*PP.PANEL_W, dy = oy+244+rand()*96;
    g.fillStyle = rand()<0.5 ? 'rgba(255,255,255,.35)' : 'rgba(60,50,30,.22)';
    PP.circ(g, dx, dy, 1.4+rand()*2); g.fill(); }
  // foreground grass + flowers framing the bottom edge
  for(var f=0;f<44;f++){ var fx = ox+8+rand()*584, fy = oy+PP.PANEL_H-2-rand()*12;
    g.strokeStyle = PP.shade(w.mid,-16); g.lineWidth = 2.4; g.beginPath();
    g.moveTo(fx, fy+8); g.quadraticCurveTo(fx-3, fy-4, fx-6, fy-9-rand()*6);
    g.moveTo(fx, fy+8); g.quadraticCurveTo(fx+3, fy-5, fx+6, fy-10-rand()*6); g.stroke();
    if(rand()<0.4){ g.fillStyle = ['#f27ab0','#ffe45e','#ffffff'][Math.floor(rand()*3)];
      PP.circ(g, fx, fy-11, 3); g.fill(); } }
  // soft vignette so panels read as printed postcards
  var vg = g.createRadialGradient(ox+300, oy+172, 240, ox+300, oy+172, 430);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(24,18,48,.20)');
  g.fillStyle = vg; g.fillRect(ox, oy, PP.PANEL_W, PP.PANEL_H);
  g.restore();
};

// Each glyph owns a colour as well as a shape, so a GLYPH difference reads
// at a glance: gold star / pink heart / cyan diamond / green disc.
PP.GLYPH_COLOURS = ['#f2c94c', '#f27ab0', '#4ad2e8', '#5fe08a'];

PP.drawPropLabel = function(g, prop, x, y, s, glyph, originX){
  originX = originX || 0;
  g.save();
  g.font = 'bold ' + Math.max(7.5, 8.8*s) + 'px "Trebuchet MS",sans-serif';
  var tw = g.measureText(prop.name).width + 27;
  var lx = Math.max(originX + 3, Math.min(originX + PP.PANEL_W - tw - 3, x - tw/2));
  PP.rr(g, lx, y + 3.5, tw, 14, 7);
  g.fillStyle = 'rgba(28,22,52,.84)'; g.fill();
  g.strokeStyle = 'rgba(255,248,230,.28)'; g.lineWidth = 1; g.stroke();
  // locked glyph badge inside the pill — the GLYPH mutation flips this to
  // the opposite shape+colour, big enough to spot while comparing panels
  var gx = lx + 11, gy = y + 10.5;
  PP.circ(g, gx, gy, 6.2);
  g.fillStyle = 'rgba(255,248,230,.16)'; g.fill();
  g.fillStyle = PP.GLYPH_COLOURS[glyph] || '#f2c94c';
  if(glyph === 0){ PP.starPath(g, gx, gy, 5.6, 5, 0.5); g.fill(); }
  else if(glyph === 1){ PP.heartPath(g, gx, gy + 1.2, 4.4); g.fill(); }
  else if(glyph === 2){ PP.poly(g,[gx,gy-5.6,gx+4.8,gy,gx,gy+5.6,gx-4.8,gy]); g.fill(); }
  else { PP.circ(g, gx, gy, 4.4); g.fill();
    g.fillStyle = 'rgba(28,22,52,.85)'; PP.circ(g, gx, gy, 1.9); g.fill(); }
  g.fillStyle = '#fff8e6'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(prop.name, lx + tw/2 + 8, y + 10.8);
  g.restore();
};

PP.drawPanelObjects = function(g, scene, objects, ox, oy, mirror){
  g.save(); g.beginPath(); g.rect(ox, oy, PP.PANEL_W, PP.PANEL_H); g.clip();
  if(mirror){ g.translate(ox + PP.PANEL_W, 0); g.scale(-1, 1); g.translate(-ox, 0); }
  objects.forEach(function(o){
    if(o.hidden) return;
    var prop = PP.PROP_BY_ID[o.propId];
    PP.drawProp(g, prop, ox + o.x, oy + o.y, o.s, {
      flip: o.flip, pattern: o.pattern, detail: !o.detailOff,
      alt: o.alt, glyph: o.glyph, rotate: o.rotate || 0,
      shadow: o.shadowGlow ? 'glow' : 'normal'});
    if(o.countMini){ // DOUBLED mutation: a mini twin beside the original
      PP.drawProp(g, prop, ox + o.x + 30*o.s, oy + o.y + 2, o.s*0.52,
        {flip:o.flip, glyph:null, shadow:'normal'}); }
  });
  // labels in a second pass, always on top, never under a prop
  objects.forEach(function(o){
    if(o.hidden) return;
    if(mirror){ // labels stay readable on the flipped panel: draw unflipped
      g.save(); g.setTransform(1,0,0,1,0,0);
      PP.drawPropLabel(g, PP.PROP_BY_ID[o.propId],
        ox + (PP.PANEL_W - o.x), oy + o.y, o.s, o.glyph, ox);
      g.restore();
    } else {
      PP.drawPropLabel(g, PP.PROP_BY_ID[o.propId], ox + o.x, oy + o.y, o.s, o.glyph, ox);
    }
  });
  g.restore();
};

// Found ring: drawn around the prop body, label sits below the ring.
PP.drawFoundRing = function(g, x, y, r, t, chain){
  g.save();
  g.strokeStyle = 'rgba(46,204,113,.95)'; g.lineWidth = 4.5;
  g.beginPath(); g.ellipse(x, y, r, r*0.92, 0, 0, 6.2832); g.stroke();
  g.strokeStyle = 'rgba(255,255,255,.9)'; g.lineWidth = 1.8;
  g.beginPath(); g.ellipse(x, y, r+4.5, (r+4.5)*0.92, 0, 0, 6.2832); g.stroke();
  // postmark stamp tick at the ring's top-right
  PP.circ(g, x + r*0.78, y - r*0.72, 11);
  PP.fillStroke(g, '#2ecc71', 'rgba(255,255,255,.95)', 2.4);
  g.strokeStyle = '#ffffff'; g.lineWidth = 3.4; g.lineCap='round'; g.beginPath();
  g.moveTo(x + r*0.78 - 5, y - r*0.72); g.lineTo(x + r*0.78 - 1.4, y - r*0.72 + 4.4);
  g.lineTo(x + r*0.78 + 5.6, y - r*0.72 - 4.6); g.stroke();
  if(chain){ PP.starPath(g, x, y - r - 9, 7, 5, 0.5);
    PP.fillStroke(g, '#f2a65a', 'rgba(255,255,255,.9)', 1.6); }
  g.restore();
};
