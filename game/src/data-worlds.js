// PARALLAX POST — world catalogue, modes, mutations, achievements, postcards.
// 16 worlds x 25 levels = 400 scenes. Every number shown in the HUD is
// derived from these arrays (length), never typed twice.
'use strict';
var PP = window.PP = window.PP || {};

PP.LEVELS_PER_WORLD = 25;

// pool: prop ids that belong to the world (themed, >=12 each).
// mascot: index into PP.MASCOTS (a different silhouette per world).
PP.WORLDS = [
 {name:'Harbor Dawn',      mascot:'crab',     sky:['#ffd9a0','#7ec8e3'], far:'#4a7fa5', mid:'#3d8b7a', ground:['#f2d492','#d9a85c'], sun:'#fff3b0', pool:['sailboat','lighthouse','anchor','shell','crab','fish','barrel','lantern','kite','signpost','crate','wheel','gull','buoy','compass']},
 {name:'Pinewood Hollow',  mascot:'owl',      sky:['#bfe8c8','#5aa469'], far:'#2f5d3a', mid:'#3e7d4c', ground:['#8fce6e','#5da24a'], sun:'#fff8c9', pool:['pine','cabin','mushroom','lantern','signpost','tent','stump','fern','acorn','owlpost','barrel','flower','rock','torch','beehive']},
 {name:'Desert Bazaar',    mascot:'fox',      sky:['#ffe3ae','#f2a65a'], far:'#c96f3b', mid:'#e09a52', ground:['#f7d08a','#e0a458'], sun:'#fff0b3', pool:['cactus','camel','dome','teapot','rug','lantern','jar','palm','tent','signpost','crate','sunstone','scarab','umbrella','hourglass']},
 {name:'Snowcap Village',  mascot:'penguin',  sky:['#d8ecff','#8fb8dd'], far:'#6d93b8', mid:'#a9c8e4', ground:['#ffffff','#cfe4f5'], sun:'#fffbe8', pool:['snowman','pine','cabin','sled','lantern','bell','skate','igloo','signpost','mug','star','rock','torch','gift','candle']},
 {name:'Coral Lagoon',     mascot:'turtle',   sky:['#a8ecff','#3aa7c9'], far:'#1f7a9e', mid:'#2fa3a0', ground:['#ffe9b8','#f2c879'], sun:'#fff6c9', pool:['coral','shell','turtle','fish','anchor','pearl','starfish','boat','lantern','crab','kelp','bottle','wheel','umbrella','submarine']},
 {name:'Mushroom Glen',    mascot:'frog',     sky:['#d9f2c0','#7bbf6a'], far:'#4a7d4f', mid:'#5da05e', ground:['#a5d97e','#6fae52'], sun:'#fff9c4', pool:['mushroom','toadstool','fern','snail','lantern','flower','acorn','stump','signpost','pond','beetle','tent','rock','teapot','butterfly']},
 {name:'Skyport Balloons', mascot:'cat',      sky:['#cfe4ff','#7ea8e0'], far:'#5d7fb8', mid:'#8fb0dd', ground:['#f2d492','#d9a85c'], sun:'#fff3b0', pool:['balloon','kite','cloud','telescope','windmill','signpost','crate','barrel','flag','rocket','bird','lantern','wheel','tower','rainbow']},
 {name:'Clockwork Town',   mascot:'bee',      sky:['#e8d8ff','#9a86c9'], far:'#5d4a8a', mid:'#7a639e', ground:['#c9b8a8','#9a8474'], sun:'#ffeec9', pool:['clock','gear','tower','lamp','key','bell','house','car','signpost','barrel','crate','lantern','book','drum','train']},
 {name:'Sakura Garden',    mascot:'rabbit',   sky:['#ffe0ec','#f2a8c0'], far:'#b86a8a', mid:'#d98aa8', ground:['#b8e0a8','#7fbf6e'], sun:'#fff6e0', pool:['sakura','pagoda','lantern','bridge','koi','teapot','umbrella','flower','signpost','pond','bamboo','fan','rock','kite','fountain']},
 {name:'Volcano Forge',    mascot:'dragon',   sky:['#ffd0a8','#c95d3b'], far:'#6e3327', mid:'#8a4a33', ground:['#8a6a58','#5d4438'], sun:'#ffe0a8', pool:['volcano','anvil','hammer','crystal','torch','barrel','crate','gear','lantern','rock','signpost','bell','key','drum','gate']},
 {name:'Moon Observatory', mascot:'owl2',     sky:['#2a2a5e','#5656a8'], far:'#33336e', mid:'#47478a', ground:['#6a6aa8','#47477a'], sun:'#f4f0ff', pool:['telescope','moon','star','rocket','tower','lantern','book','crystal','signpost','lamp','kite','clock','key','globe','castle']},
 {name:'Candy Fairground', mascot:'panda',    sky:['#ffe8f4','#f2a8d8'], far:'#c96aa8', mid:'#e08ac0', ground:['#ffd8ec','#f2a8c9'], sun:'#fff8d8', pool:['cupcake','lollipop','ferris','tent','balloon','drum','kite','lantern','signpost','gift','crown','flower','car','bell','hat']},
 {name:'Bamboo Teahouse',  mascot:'koala',    sky:['#e0f2d8','#8ac98a'], far:'#4a7d5a', mid:'#639e72', ground:['#c9e0a8','#8ab86e'], sun:'#fff9d8', pool:['bamboo','teapot','pagoda','lantern','bridge','pond','koi','fan','umbrella','signpost','mug','book','flower','rock','well']},
 {name:'Crystal Cavern',   mascot:'hedgehog', sky:['#3a2a5e','#6a4a9e'], far:'#2a1f47', mid:'#4a3570', ground:['#5d4a7a','#3d2f57'], sun:'#e8d8ff', pool:['crystal','gem','mushroom','lantern','torch','barrel','crate','key','signpost','rock','star','bottle','crown','bell','cave']},
 {name:'Autumn Orchard',   mascot:'deer',     sky:['#ffe0b8','#e08a4a'], far:'#a85a33', mid:'#c97a45', ground:['#e0b86e','#b8863f'], sun:'#fff0c9', pool:['apple','pumpkin','tree','barn','barrel','crate','signpost','lantern','kite','flower','mushroom','wheel','scarecrow','jug','cart']},
 {name:'Starlight Circus', mascot:'octopus',  sky:['#2e2a6e','#7a5aa8'], far:'#3d3570', mid:'#574a8a', ground:['#7a6aa8','#574a7a'], sun:'#ffeec9', pool:['tent','ferris','balloon','drum','crown','star','lantern','kite','guitar','camera','signpost','gift','bell','rocket','violin','statue']},
];
PP.TOTAL_SCENES = PP.WORLDS.length * PP.LEVELS_PER_WORLD; // 400

// 13 unique mutation kinds (each changes the right panel in its own way).
PP.MUTATIONS = [
 {id:'missing',  label:'VANISHED'}, {id:'added',    label:'EXTRA'},
 {id:'recolor',  label:'REPAINTED'},{id:'resize',   label:'RESIZED'},
 {id:'flip',     label:'MIRRORED'}, {id:'move',     label:'SHIFTED'},
 {id:'pattern',  label:'DOTTED'},   {id:'detail',   label:'DETAIL OFF'},
 {id:'rotate',   label:'TILTED'},   {id:'swap',     label:'SWAPPED'},
 {id:'count',    label:'DOUBLED'},  {id:'shadow',   label:'SHADOW'},
 {id:'glyph',    label:'GLYPH'},
];

// 12 rule-changing modes, rotated by level. Each has a visible tell in-frame.
PP.MODES = [
 {id:'curtain', name:'CURTAIN CALL',  rule:'Right panel curtained 1.2s every 6s — memorise!', chip:'#e05260'},
 {id:'wander',  name:'DRIFTING POST', rule:'Unfound differences drift to a new object every 8s', chip:'#7a5af8'},
 {id:'mirror',  name:'MIRROR POST',   rule:'Right panel is flipped — click the flipped twin', chip:'#3aa7c9'},
 {id:'night',   name:'LANTERN NIGHT', rule:'Dark scene — your lantern spotlight reveals it', chip:'#2a2a6e'},
 {id:'rush',    name:'EXPRESS RUSH',  rule:'Half the time, double the points', chip:'#e05260'},
 {id:'chain',   name:'CHAIN POSTAGE', rule:'Finds in a row chain up — combo grows twice as fast', chip:'#f2a65a'},
 {id:'fragile', name:'FRAGILE PARCEL',rule:'Only 2 strikes allowed — handle with care', chip:'#c95d8a'},
 {id:'festival',name:'FESTIVAL POST', rule:'+2 extra differences under the bunting', chip:'#5da24a'},
 {id:'loupe',   name:'LOUPE LENS',    rule:'A magnifying loupe follows your cursor', chip:'#3d8b7a'},
 {id:'flash',   name:'FLASH MEMORY',  rule:'Scene frosts over — stamp from memory to thaw', chip:'#8fb8dd'},
 {id:'echo',    name:'ECHO SONAR',    rule:'Free sonar ping hints a quadrant, points halved', chip:'#5656a8'},
 {id:'sepia',   name:'SEPIA POST',    rule:'Old-photo sepia — colours lie, +30s on the clock', chip:'#b8863f'},
];

// 16 achievements, unlocked by real play state.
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
];

// 96 postcards: 6 per world, each with its own thumbnail prop + stamp colour.
PP.POSTCARDS = [];
PP.WORLDS.forEach(function(w, wi){
  for (var k = 0; k < 6; k++) {
    PP.POSTCARDS.push({world: wi, slot: k, prop: w.pool[(k * 2 + wi) % w.pool.length],
      title: w.name + ' #' + (k + 1), hue: (wi * 47 + k * 29) % 360});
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
    c.mutations + ' MUTATIONS · ' + c.modes + ' MODES · ' + c.postcards + ' POSTCARDS · ' +
    c.stamps + ' STAMPS';
};
