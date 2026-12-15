// PARALLAX POST — world catalogue, modes, mutations, achievements, postcards.
// 18 worlds x 25 levels = 450 scenes. Every number shown in the HUD is
// derived from these arrays (length), never typed twice.
'use strict';
var PP = window.PP = window.PP || {};

PP.LEVELS_PER_WORLD = 25;

// pool: prop ids that belong to the world (themed, >=12 each).
// mascot: index into PP.MASCOTS (a different silhouette per world).
PP.WORLDS = [
 {name:'Harbor Dawn',      mascot:'crab',     sky:['#ffd9a0','#7ec8e3'], far:'#4a7fa5', mid:'#3d8b7a', ground:['#f2d492','#d9a85c'], sun:'#fff3b0', pool:['flamingo','sailboat','lighthouse','anchor','shell','crab','fish','barrel','lantern','kite','signpost','crate','wheel','gull','buoy','compass']},
 {name:'Pinewood Hollow',  mascot:'owl',      sky:['#bfe8c8','#5aa469'], far:'#2f5d3a', mid:'#3e7d4c', ground:['#8fce6e','#5da24a'], sun:'#fff8c9', pool:['totem','pine','cabin','mushroom','lantern','signpost','tent','stump','fern','acorn','owlpost','barrel','flower','rock','torch','beehive']},
 {name:'Desert Bazaar',    mascot:'fox',      sky:['#ffe3ae','#f2a65a'], far:'#c96f3b', mid:'#e09a52', ground:['#f7d08a','#e0a458'], sun:'#fff0b3', pool:['pyramid','elephant','cactus','camel','dome','teapot','rug','lantern','jar','palm','tent','signpost','crate','sunstone','scarab','umbrella','hourglass']},
 {name:'Snowcap Village',  mascot:'penguin',  sky:['#bfe3ff','#6fa8dc'], far:'#4a7fb8', mid:'#7fb069', ground:['#ffffff','#bcdcf2'], sun:'#fffbe8', pool:['iceberg','snowman','pine','cabin','sled','lantern','bell','skate','igloo','signpost','mug','star','rock','torch','gift','candle']},
 {name:'Coral Lagoon',     mascot:'turtle',   sky:['#a8ecff','#3aa7c9'], far:'#1f7a9e', mid:'#2fa3a0', ground:['#ffe9b8','#f2c879'], sun:'#fff6c9', pool:['waterfall','coral','shell','turtle','fish','anchor','pearl','starfish','boat','lantern','crab','kelp','bottle','wheel','umbrella','submarine']},
 {name:'Mushroom Glen',    mascot:'frog',     sky:['#d9f2c0','#7bbf6a'], far:'#4a7d4f', mid:'#5da05e', ground:['#a5d97e','#6fae52'], sun:'#fff9c4', pool:['mushroom','toadstool','fern','snail','lantern','flower','acorn','stump','signpost','pond','beetle','tent','rock','teapot','butterfly']},
 {name:'Skyport Balloons', mascot:'cat',      sky:['#cfe4ff','#7ea8e0'], far:'#5d7fb8', mid:'#8fb0dd', ground:['#f2d492','#d9a85c'], sun:'#fff3b0', pool:['airship','balloon','kite','cloud','telescope','windmill','signpost','crate','barrel','flag','rocket','bird','lantern','wheel','tower','rainbow']},
 {name:'Clockwork Town',   mascot:'bee',      sky:['#ffe8c9','#b8a8e8'], far:'#7a639e', mid:'#9a86c9', ground:['#e8d8b8','#c9b088'], sun:'#ffeec9', pool:['clock','gear','tower','lamp','key','bell','house','car','signpost','barrel','crate','lantern','book','drum','train']},
 {name:'Sakura Garden',    mascot:'rabbit',   sky:['#ffe0ec','#f2a8c0'], far:'#b86a8a', mid:'#d98aa8', ground:['#b8e0a8','#7fbf6e'], sun:'#fff6e0', pool:['peacock','greenhouse','sakura','pagoda','lantern','bridge','koi','teapot','umbrella','flower','signpost','pond','bamboo','fan','rock','kite','fountain']},
 {name:'Volcano Forge',    mascot:'dragon',   sky:['#ffe3ae','#f28c5a'], far:'#a85a3b', mid:'#c97a4a', ground:['#d9a878','#b8865a'], sun:'#ffe0a8', pool:['volcano','anvil','hammer','crystal','torch','barrel','crate','gear','lantern','rock','signpost','bell','key','drum','gate']},
 {name:'Moon Observatory', mascot:'owl2',     sky:['#8fb8ff','#c9b8ff'], far:'#5d6ab8', mid:'#7a86c9', ground:['#a8b8e8','#7a8ac9'], sun:'#f4f0ff', pool:['telescope','moon','star','rocket','tower','lantern','book','crystal','signpost','lamp','kite','clock','key','globe','castle']},
 {name:'Candy Fairground', mascot:'panda',    sky:['#ffe8f4','#f2a8d8'], far:'#c96aa8', mid:'#e08ac0', ground:['#ffd8ec','#f2a8c9'], sun:'#fff8d8', pool:['carousel','cupcake','lollipop','ferris','tent','balloon','drum','kite','lantern','signpost','gift','crown','flower','car','bell','hat']},
 {name:'Bamboo Teahouse',  mascot:'koala',    sky:['#e0f2d8','#8ac98a'], far:'#4a7d5a', mid:'#639e72', ground:['#c9e0a8','#8ab86e'], sun:'#fff9d8', pool:['greenhouse','bamboo','teapot','pagoda','lantern','bridge','pond','koi','fan','umbrella','signpost','mug','book','flower','rock','well']},
 {name:'Crystal Cavern',   mascot:'hedgehog', sky:['#c9e8ff','#a88fe8'], far:'#6a5aa8', mid:'#8a76c9', ground:['#b8a8e0','#8a76b8'], sun:'#e8d8ff', pool:['crystal','gem','mushroom','lantern','torch','barrel','crate','key','signpost','rock','star','bottle','crown','bell','cave']},
 {name:'Autumn Orchard',   mascot:'deer',     sky:['#ffe0b8','#e08a4a'], far:'#a85a33', mid:'#c97a45', ground:['#e0b86e','#b8863f'], sun:'#fff0c9', pool:['apple','pumpkin','tree','barn','barrel','crate','signpost','lantern','kite','flower','mushroom','wheel','scarecrow','jug','cart']},
 {name:'Starlight Circus', mascot:'octopus',  sky:['#ffd8ec','#a88fe8'], far:'#7a5aa8', mid:'#9a76c9', ground:['#c9b8e8','#9a86c9'], sun:'#ffeec9', pool:['piano','saxophone','tent','ferris','balloon','drum','crown','star','lantern','kite','guitar','camera','signpost','gift','bell','rocket','violin','statue']},
 {name:'Tropical Aviary',  mascot:'flamingo', sky:['#d8f7e8','#7ad9c2'], far:'#2f8b6e', mid:'#45a97e', ground:['#ffe9b8','#f2c879'], sun:'#fff6c9', pool:['peacock','flamingo','waterfall','greenhouse','palm','butterfly','flower','fern','pond','koi','umbrella','lantern','signpost','bamboo','fan','fountain']},
 {name:'Golden Steppe',    mascot:'meerkat',  sky:['#fff0c9','#f7c873'], far:'#c98a45', mid:'#e0a458', ground:['#f7d08a','#dfa94f'], sun:'#fff3b0', pool:['elephant','pyramid','camel','sunstone','cactus','palm','tent','signpost','lantern','crate','barrel','umbrella','hourglass','scarab','kite','rug']},
];
PP.TOTAL_SCENES = PP.WORLDS.length * PP.LEVELS_PER_WORLD; // 450

// 14 unique mutation kinds (each changes the right panel in its own way).
PP.MUTATIONS = [
 {id:'missing',  label:'VANISHED'}, {id:'added',    label:'EXTRA'},
 {id:'recolor',  label:'REPAINTED'},{id:'resize',   label:'RESIZED'},
 {id:'flip',     label:'MIRRORED'}, {id:'move',     label:'SHIFTED'},
 {id:'pattern',  label:'DOTTED'},   {id:'detail',   label:'DETAIL OFF'},
 {id:'rotate',   label:'TILTED'},   {id:'swap',     label:'SWAPPED'},
 {id:'count',    label:'DOUBLED'},  {id:'shadow',   label:'SHADOW'},
 {id:'glyph',    label:'GLYPH'},   {id:'halo',     label:'HALOED'},
];

// 15 rule-changing modes, rotated by level. Each has a visible tell in-frame.
PP.MODES = [
 {id:'curtain', name:'CURTAIN CALL',  rule:'Right panel curtained 1.2s / 6s', chip:'#e05260'},
 {id:'wander',  name:'DRIFTING POST', rule:'Unfound diffs drift every 8s', chip:'#7a5af8'},
 {id:'mirror',  name:'MIRROR POST',   rule:'Right panel flipped — click twin', chip:'#3aa7c9'},
 {id:'night',   name:'LANTERN NIGHT', rule:'Lantern spotlight reveals scene', chip:'#5656a8'},
 {id:'rush',    name:'EXPRESS RUSH',  rule:'Half time, double points', chip:'#e05260'},
 {id:'chain',   name:'CHAIN POSTAGE', rule:'Finds chain — combo grows 2x', chip:'#f2a65a'},
 {id:'fragile', name:'FRAGILE PARCEL',rule:'Only 2 strikes allowed', chip:'#c95d8a'},
 {id:'festival',name:'FESTIVAL POST', rule:'+2 extra differences', chip:'#5da24a'},
 {id:'loupe',   name:'LOUPE LENS',    rule:'Loupe follows your cursor', chip:'#3d8b7a'},
 {id:'flash',   name:'FLASH MEMORY',  rule:'Frosted scene — stamp from memory', chip:'#5a8ab8'},
 {id:'echo',    name:'ECHO SONAR',    rule:'Sonar hints quadrant, half points', chip:'#5656a8'},
 {id:'sepia',   name:'SEPIA POST',    rule:'Sepia colours lie, +30s clock', chip:'#b8863f'},
 {id:'swap',    name:'PANEL SWAP',    rule:'Panels swap sides every 12s', chip:'#e05260'},
 {id:'twin',    name:'DOUBLE STAMP',  rule:'Stamp BOTH panels to claim a find', chip:'#3d8b7a'},
 {id:'golden',  name:'GOLDEN HOUR',   rule:'Ink drains — finds refill it, 1.5x pts', chip:'#d9a83b'},
];

// 20 achievements, unlocked by real play state.
PP.ACHIEVEMENTS = [
 {id:'first',   name:'First Stamp',      desc:'Find your first difference'},
 {id:'ten',     name:'Ten Postmarks',    desc:'Find 10 differences in total'},
 {id:'fifty',   name:'Fifty Postmarks',  desc:'Find 50 differences in total'},
 {id:'combo5',  name:'Chain x5',         desc:'Reach a x5 combo'},
 {id:'combo9',  name:'Chain x9',         desc:'Reach a x9 combo'},
 {id:'flawless',name:'Flawless Parcel',  desc:'Clear a scene with no strikes'},
 {id:'swift',   name:'Express Courier',  desc:'Clear a scene with 60s+ left'},
 {id:'world1',  name:'Harbor Graduate',  desc:'Finish world 1'},
 {id:'world8',  name:'Halfway Atlas',    desc:'Reach world 8'},
 {id:'world16', name:'Last Post Office', desc:'Reach world 16'},
 {id:'cards12', name:'Postcard Dozen',   desc:'Collect 12 postcards'},
 {id:'cards48', name:'Postcard Album',   desc:'Collect 48 postcards'},
 {id:'stamps100',name:'Century Stamps',  desc:'Collect 100 scene stamps'},
 {id:'inkfull', name:'Full Inkwell',     desc:'Fill the ink meter to 100'},
 {id:'nightowl',name:'Night Owl',        desc:'Clear a Lantern Night scene'},
 {id:'mirrorace',name:'Mirror Ace',      desc:'Clear a Mirror Post scene'},
 {id:'world18', name:'Golden Terminus',  desc:'Reach world 18'},
 {id:'swapace', name:'Swap Survivor',    desc:'Clear a Panel Swap scene'},
 {id:'twinace', name:'Double Stamper',   desc:'Clear a Double Stamp scene'},
 {id:'goldace', name:'Golden Courier',   desc:'Clear a Golden Hour scene'},
];

// 180 postcards: 10 per world, each one a REAL scene of that world
// (levels 1,3,5..19 of the world) — the thumbnail renders that exact
// scene's backdrop + props, never a repeated mascot or name variant.
PP.POSTCARDS_PER_WORLD = 10;
PP.POSTCARDS = [];
PP.WORLDS.forEach(function(w, wi){
  for (var k = 0; k < PP.POSTCARDS_PER_WORLD; k++) {
    var level = wi * PP.LEVELS_PER_WORLD + k * 2 + 1;
    PP.POSTCARDS.push({world: wi, slot: k, level: level,
      prop: w.pool[(k * 2 + wi) % w.pool.length],
      title: w.name + ' · Scene ' + level, hue: (wi * 47 + k * 29) % 360});
  }
});

// 4 sub-layouts that rotate between levels inside one world.
PP.LAYOUTS = ['terraced bands', 'arc plaza', 'riverbank diagonal', 'cluster hamlets'];

PP.counts = function(){
  return {scenes: PP.TOTAL_SCENES, worlds: PP.WORLDS.length,
    props: PP.PROPS ? PP.PROPS.length : 0, mutations: PP.MUTATIONS.length,
    modes: PP.MODES.length, postcards: PP.POSTCARDS.length,
    stamps: PP.TOTAL_SCENES, achievements: PP.ACHIEVEMENTS.length,
    layouts: PP.LAYOUTS.length, mascots: PP.MASCOTS ? PP.MASCOTS.length : 0};
};
PP.countBoard = function(){
  var c = PP.counts();
  return c.scenes + ' SCENES · ' + c.worlds + ' WORLDS · ' + c.props + ' PROPS · ' +
    c.modes + ' MODES · ' + c.postcards + ' POSTCARDS';
};
