// PARALLAX POST — the 14 mutations. Panel B starts as an exact copy of
// panel A; each difference mutates a different object, so the answer key
// can never be wrong. Every mutation is big enough to spot fairly.
'use strict';
var PP = window.PP;
PP.ALT_COLOURS = ['#e05260','#3aa7c9','#f2c94c','#7a5af8','#3e9e5c','#f28c3b','#f27ab0'];

PP.cloneObjects = function(objects){
  return objects.map(function(o){ return Object.assign({}, o); });
};

PP.applyOneMutation = function(scene, right, diff, rand){
  var obj = right[diff.index], base = scene.objects[diff.index];
  if(!obj) return;
  var pool = scene.world.pool;
  switch(diff.kind){
    case 'missing': obj.hidden = true; break;
    case 'added': obj.addedExtra = true; break; // handled as extra object below
    case 'recolor':
      var cur = PP.PROP_BY_ID[base.propId].c1;
      var alts = PP.ALT_COLOURS.filter(function(c){ return c !== cur; });
      obj.alt = alts[Math.floor(rand()*alts.length)]; break;
    case 'resize': obj.s = Math.min(base.s * 1.68, 1.42);
      obj.x = Math.max(52, Math.min(548, base.x)); break;
    case 'flip': obj.flip = !base.flip; break;
    case 'move': obj.x = Math.max(46, Math.min(554,
      base.x + (base.x < 300 ? 46 : -46))); obj.y = base.y - 8; break;
    case 'pattern': obj.pattern = true; break;
    case 'detail': obj.detailOff = true; break;
    case 'rotate': obj.rotate = 0.68; break;
    case 'swap':
      // swap to a prop that is NOT already in the scene, so the new
      // silhouette can never be mistaken for its existing twin
      var present = {};
      scene.objects.forEach(function(o){ present[o.propId] = true; });
      var others = pool.filter(function(id){
        return id !== base.propId && !present[id]; });
      if(!others.length) others = pool.filter(function(id){
        return id !== base.propId; });
      obj.propId = others[Math.floor(rand()*others.length)]; break;
    case 'count': obj.countMini = true; break;
    case 'shadow': obj.shadowGlow = true; break;
    case 'glyph': // flip to the opposite shape+colour (star<->diamond,
      // heart<->disc): the most readable glyph change, never a near-miss
      obj.glyph = (base.glyph + 2) % 4; break;
    case 'halo': obj.halo = true; break; // gold halo appears over the prop
  }
  diff.x = obj.x; diff.y = obj.y - 30*obj.s; diff.r = 42;
};

PP.applyMutations = function(scene, rand){
  var right = PP.cloneObjects(scene.objects);
  var kinds = PP.shuffle(PP.MUTATIONS.map(function(m){return m.id;}), rand);
  // pick spread-out target objects (not the very back row only)
  // the HERO is never mutated: it stages identically on both panels
  var order = PP.shuffle(scene.objects.map(function(_,i){return i;})
    .filter(function(i){ return i !== scene.heroIndex; }), rand);
  var picked = [];
  for(var i=0;i<order.length && picked.length<scene.diffCount;i++){
    var idx = order[i], o = scene.objects[idx];
    var far = picked.every(function(j){
      var q = scene.objects[j];
      return Math.hypot(o.x-q.x, o.y-q.y) > 74; });
    if(far) picked.push(idx);
  }
  for(var k=0; picked.length<scene.diffCount && k<order.length; k++)
    if(picked.indexOf(order[k])<0) picked.push(order[k]);
  // GLYPH diffs must land on an IMPORTANT prop (hero excluded — it is
  // never mutated): only important props carry a name plate with the
  // glyph inside it, and supporting props carry no badge at all, so a
  // glyph flip anywhere else would be invisible. Swap kinds so the
  // glyph kind sits on a picked important prop; if none was picked,
  // swap the glyph slot's target for an important prop outright.
  var glyphAt = kinds.indexOf('glyph');
  if(glyphAt >= 0 && glyphAt < picked.length){
    var important = PP.importantIndices(scene)
      .filter(function(i){ return i !== scene.heroIndex; });
    if(important.indexOf(picked[glyphAt]) < 0){
      var swapped = false;
      for(var gm=0; gm<picked.length; gm++){
        if(gm !== glyphAt && important.indexOf(picked[gm]) >= 0){
          var gtmp = kinds[glyphAt]; kinds[glyphAt] = kinds[gm]; kinds[gm] = gtmp;
          swapped = true; break; } }
      if(!swapped && important.length){
        var freeImp = important.filter(function(i){
          return picked.indexOf(i) < 0; });
        if(freeImp.length) picked[glyphAt] = freeImp[0];
      }
    }
  }
  scene.diffs = picked.map(function(idx, n){
    var kind = kinds[n % kinds.length];
    var diff = {index:idx, kind:kind, found:false,
      label:(PP.MUTATIONS.filter(function(m){return m.id===kind;})[0]||{}).label || kind};
    if(kind === 'added'){
      // an extra prop appears in panel B at a free spot near the target
      var base = scene.objects[idx];
      var present2 = {};
      scene.objects.forEach(function(o){ present2[o.propId] = true; });
      var fresh = scene.world.pool.filter(function(id){ return !present2[id]; });
      if(!fresh.length) fresh = scene.world.pool;
      var extra = {propId: fresh[Math.floor(rand()*fresh.length)],
        x: Math.max(46, Math.min(554, base.x + (base.x<300?60:-60))),
        y: base.y + 4, s: base.s * 1.08, glyph: Math.floor(rand()*4), flip:false, isExtra:true};
      right.push(extra);
      diff.index = right.length - 1; diff.extra = true;
      diff.x = extra.x; diff.y = extra.y - 30*extra.s; diff.r = 42;
    } else {
      PP.applyOneMutation(scene, right, diff, rand);
    }
    return diff;
  });
  scene.rightObjects = right;
};
