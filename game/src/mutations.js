// PARALLAX POST — the 13 mutations. Panel B starts as an exact copy of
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
    case 'resize': obj.s = base.s * 1.5;
      obj.x = Math.max(52, Math.min(548, base.x)); break;
    case 'flip': obj.flip = !base.flip; break;
    case 'move': obj.x = base.x + (base.x < 300 ? 34 : -34); obj.y = base.y - 6; break;
    case 'pattern': obj.pattern = true; break;
    case 'detail': obj.detailOff = true; break;
    case 'rotate': obj.rotate = 0.52; break;
    case 'swap':
      var others = pool.filter(function(id){ return id !== base.propId; });
      obj.propId = others[Math.floor(rand()*others.length)]; break;
    case 'count': obj.countMini = true; break;
    case 'shadow': obj.shadowGlow = true; break;
    case 'glyph': // flip to the opposite shape+colour (star<->diamond,
      // heart<->disc): the most readable glyph change, never a near-miss
      obj.glyph = (base.glyph + 2) % 4; break;
  }
  diff.x = obj.x; diff.y = obj.y - 30*obj.s; diff.r = 42;
};

PP.applyMutations = function(scene, rand){
  var right = PP.cloneObjects(scene.objects);
  var kinds = PP.shuffle(PP.MUTATIONS.map(function(m){return m.id;}), rand);
  // pick spread-out target objects (not the very back row only)
  var order = PP.shuffle(scene.objects.map(function(_,i){return i;}), rand);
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
  scene.diffs = picked.map(function(idx, n){
    var kind = kinds[n % kinds.length];
    var diff = {index:idx, kind:kind, found:false,
      label:(PP.MUTATIONS.filter(function(m){return m.id===kind;})[0]||{}).label || kind};
    if(kind === 'added'){
      // an extra prop appears in panel B at a free spot near the target
      var base = scene.objects[idx];
      var extra = {propId: scene.world.pool[Math.floor(rand()*scene.world.pool.length)],
        x: Math.max(44, Math.min(556, base.x + (base.x<300?52:-52))),
        y: base.y + 4, s: base.s, glyph: Math.floor(rand()*4), flip:false, isExtra:true};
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
