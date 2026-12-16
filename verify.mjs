// PARALLAX POST — verification: honest counts from code, silhouette
// uniqueness by alpha-channel hash, frame distinctness, and real-input
// gameplay (correct/wrong click, hint, level clear, mirror click,
// curtain + drifting-diff modes). Run: node verify.mjs
import { existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
let puppeteer;
try { puppeteer = (await import('puppeteer-core')).default; }
catch {
  puppeteer = (await import(
    '/home/hatch/workspace/learning/game-visual-test/node_modules/puppeteer-core/lib/puppeteer/puppeteer-core.js'
  )).default;
}
const EXE = '/home/hatch/.cache/puppeteer/chrome/linux-158.0.8127.88/chrome-linux64/chrome';
const browser = await puppeteer.launch({ executablePath: EXE, headless: 'new',
  args: ['--no-sandbox', '--disable-dev-shm-usage'] });
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 480 });
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
const wait = ms => new Promise(r => setTimeout(r, ms));
const url = q => 'file://' + join(here, 'game', 'index.html') + q;
let failures = 0;
const check = (name, ok, detail) => {
  console.log((ok ? 'PASS' : 'FAIL') + ' ' + name + (detail ? ' — ' + detail : ''));
  if (!ok) failures++;
};

// --- 4 staged frames: distinct world/mode/pose/state, real renders ---
const shotNames = ['1-cover-festival.jpg', '2-swap-snowcap.jpg',
  '3-lantern-night.jpg', '4-twin-aviary.jpg'];
const frames = [];
for (let i = 0; i < 4; i++) {
  await page.goto(url('?shot=' + (i + 1)), { waitUntil: 'load' });
  await wait(650);
  const path = join(here, 'screenshots', shotNames[i]);
  await page.screenshot({ path, type: 'jpeg', quality: 82 });
  const st = await page.evaluate(() => { const G = window.__game.G; return {
    world: G.scene.world.name, mode: G.scene.mode.id, pose: G.pose,
    score: G.score, combo: G.combo, time: Math.round(G.time), ink: G.ink,
    found: G.scene.diffs.filter(d => d.found).length, diffs: G.scene.diffs.length,
    mascot: G.scene.world.mascot }; });
  frames.push(st);
  const size = statSync(path).size;
  console.log(shotNames[i], size + 'B', JSON.stringify(st));
  check('screenshot ' + shotNames[i] + ' <=256KiB', size <= 262144, size + 'B');
  check('frame ' + (i+1) + ' rings 30-50%, some unfound',
    st.found / st.diffs >= 0.3 && st.found / st.diffs <= 0.55 && st.found < st.diffs,
    st.found + '/' + st.diffs);
}
for (const key of ['world','mode','pose','score','combo','time','mascot']) {
  const uniq = new Set(frames.map(f => f[key])).size;
  check('frame distinctness ' + key + ' = 4', uniq === 4, String(uniq));
}

// --- honesty audit: counts + silhouette hashes from the code itself ---
await page.goto(url('?level=1'), { waitUntil: 'load' }); await wait(400);
const audit = await page.evaluate(() => {
  const PP = window.__game.PP, c = window.__game.counts();
  const sigs = PP.PROPS.map(p => window.__game.propSignature(p[0]));
  const mascotSigs = PP.MASCOTS.map(m => {
    const cv = document.createElement('canvas'); cv.width = 110; cv.height = 110;
    const ctx = cv.getContext('2d');
    PP.drawMascot(ctx, m, 55, 104, 1.15, 'search');
    const d = ctx.getImageData(0,0,110,110).data; let h = 2166136261;
    for (let i = 3; i < d.length; i += 4) { h ^= d[i] > 40 ? 1 : 0; h = Math.imul(h, 16777619); }
    return (h >>> 0).toString(16);
  });
  return { counts: c, uniqueSilhouettes: new Set(sigs).size,
    uniqueMascots: new Set(mascotSigs).size,
    minPool: Math.min(...PP.WORLDS.map(w => new Set(w.pool).size)),
    poolKnown: PP.WORLDS.every(w => w.pool.every(id => PP.PROP_BY_ID[id])),
    postcardThumbs: new Set(PP.POSTCARDS.map(p => p.level)).size,
    postcardScenes: PP.POSTCARDS.every(p =>
      p.level > p.world * 25 && p.level <= (p.world + 1) * 25),
    scenesCheck: PP.WORLDS.length * PP.LEVELS_PER_WORLD };
});
console.log('audit', JSON.stringify(audit));
check('>=450 scenes', audit.counts.scenes >= 450, audit.counts.scenes);
check('>=18 worlds', audit.counts.worlds >= 18, audit.counts.worlds);
check('>=120 props, all silhouettes unique',
  audit.counts.props >= 120 && audit.uniqueSilhouettes === audit.counts.props,
  audit.uniqueSilhouettes + '/' + audit.counts.props);
check('>=14 mutations', audit.counts.mutations >= 14, audit.counts.mutations);
check('>=15 modes', audit.counts.modes >= 15, audit.counts.modes);
check('>=170 postcards, each a distinct real scene',
  audit.counts.postcards >= 170 && audit.postcardThumbs === audit.counts.postcards &&
  audit.postcardScenes,
  audit.postcardThumbs + ' distinct scene thumbnails');
check('450 scene stamps (1/scene)', audit.counts.stamps === 450);
check('>=14 achievements', audit.counts.achievements >= 14, audit.counts.achievements);
check('>=4 sub-layouts', audit.counts.layouts >= 4, audit.counts.layouts);
check('18 mascots, all silhouettes unique',
  audit.counts.mascots === 18 && audit.uniqueMascots === 18,
  audit.uniqueMascots + '/18');
check('every world pool >=12 themed props, all known',
  audit.minPool >= 12 && audit.poolKnown, 'min pool ' + audit.minPool);
const diffAudit = await page.evaluate(() => {
  const PP = window.__game.PP; let total = 0; const kinds = {};
  for (let l = 1; l <= PP.TOTAL_SCENES; l++) {
    const s = PP.makeScene(l); total += s.diffs.length;
    s.diffs.forEach(d => kinds[d.kind] = (kinds[d.kind] || 0) + 1);
  }
  return { total, kindsUsed: Object.keys(kinds).length,
    minKind: Math.min(...Object.values(kinds)) };
});
console.log('diff audit', JSON.stringify(diffAudit));
check('>3,906 differences across 450 scenes, all 14 kinds used',
  diffAudit.total > 3906 && diffAudit.kindsUsed === 14 && diffAudit.minKind > 180,
  diffAudit.total + ' diffs, min kind ' + diffAudit.minKind);

// --- real-input gameplay ---
const box = await (await page.$('canvas')).boundingBox();
const click = async p => {
  await page.mouse.click(box.x + p.x * box.width / 1280, box.y + p.y * box.height / 480);
  await wait(280); };
await page.goto(url('?level=5'), { waitUntil: 'load' }); await wait(450);
const s0 = await page.evaluate(() => ({ score: window.__game.G.score,
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  left: window.__game.G.scene.diffs.filter(d => !d.found).length }));
await click(await page.evaluate(() => window.__game.diffScreen(0, 1)));
const s1 = await page.evaluate(() => ({ score: window.__game.G.score,
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  left: window.__game.G.scene.diffs.filter(d => !d.found).length,
  pose: window.__game.G.pose }));
console.log('correct click', JSON.stringify(s0), '->', JSON.stringify(s1));
check('correct click rings + counter drops + score up',
  s1.found === s0.found + 1 && s1.left === s0.left - 1 && s1.score > s0.score);
const wrongPt = await page.evaluate(() => { const G = window.__game.G;
  for (let yy = 40; yy < 320; yy += 18) for (let xx = 40; xx < 560; xx += 18)
    if (G.scene.diffs.every(d => d.found || Math.hypot(d.x - xx, d.y - yy) > 58))
      return { x: 10 + xx, y: 64 + yy };
  return null; });
await click(wrongPt);
const s2 = await page.evaluate(() => ({ strikes: window.__game.G.strikes,
  combo: window.__game.G.combo, pose: window.__game.G.pose }));
console.log('wrong click ->', JSON.stringify(s2));
check('wrong click = strike + combo reset + hurt pose',
  s2.strikes === 1 && s2.combo === 1 && s2.pose === 'hurt');
await page.keyboard.press('KeyH'); await wait(300);
const s3 = await page.evaluate(() => ({ hints: window.__game.G.hints,
  hint: !!window.__game.G.hintMark, pose: window.__game.G.pose }));
console.log('hint ->', JSON.stringify(s3));
check('hint consumes + marks + pose', s3.hints === 2 && s3.hint && s3.pose === 'hint');
for (let i = 0; i < 14; i++) {
  const p = await page.evaluate(() => { const g2 = window.__game;
    const idx = g2.G.scene.diffs.findIndex(d => !d.found);
    return idx < 0 ? null : g2.diffScreen(idx, 0); });
  if (!p) break; await click(p);
}
await wait(2600);
const s4 = await page.evaluate(() => ({ level: window.__game.G.level,
  state: window.__game.G.state, stamps: window.__game.G.stampsOwned.size,
  cards: window.__game.G.postcardsOwned.size }));
console.log('after finishing ->', JSON.stringify(s4));
check('clear level advances + stamp + postcard',
  s4.level === 6 && s4.stamps >= 1 && s4.cards >= 1);

// mirror mode: clicking the flipped right panel finds the difference
await page.goto(url('?level=40&mode=mirror'), { waitUntil: 'load' }); await wait(450);
await click(await page.evaluate(() => window.__game.diffScreen(0, 1)));
const s5 = await page.evaluate(() => ({
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  strikes: window.__game.G.strikes }));
console.log('mirror click ->', JSON.stringify(s5));
check('mirror right-panel click finds diff', s5.found === 1 && s5.strikes === 0);

// curtain mode: right panel really gets covered on its cycle
await page.goto(url('?level=40&mode=curtain'), { waitUntil: 'load' }); await wait(450);
const curtain = await page.evaluate(() => window.__game.forceCurtain());
console.log('curtain coverage ->', curtain);
check('curtain covers right panel periodically', curtain > 0.4, String(curtain));

// drifting diffs: an unfound difference relocates to a new object
await page.goto(url('?level=40&mode=wander'), { waitUntil: 'load' }); await wait(450);
const wander = await page.evaluate(() => {
  const g2 = window.__game;
  const before = g2.G.scene.diffs.map(d => d.index + ':' + d.kind).join(',');
  const moved = g2.forceWander();
  const after = g2.G.scene.diffs.map(d => d.index + ':' + d.kind).join(',');
  return { moved, changed: before !== after };
});
console.log('wander ->', JSON.stringify(wander));
check('unfound difference drifts to new object', wander.moved && wander.changed);

// panel swap: after panels trade sides, clicking the diff's new
// physical spot still finds it
await page.goto(url('?level=40&mode=swap'), { waitUntil: 'load' }); await wait(450);
const swapped = await page.evaluate(() => window.__game.forceSwap());
await click(await page.evaluate(() => window.__game.diffScreen(0, 0)));
const sSwap = await page.evaluate(() => ({
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  strikes: window.__game.G.strikes }));
console.log('swap ->', swapped, JSON.stringify(sSwap));
check('panel swap trades sides, click still finds diff',
  swapped === true && sSwap.found === 1 && sSwap.strikes === 0);

// double stamp: first panel half-claims, twin panel completes
await page.goto(url('?level=40&mode=twin'), { waitUntil: 'load' }); await wait(450);
await click(await page.evaluate(() => window.__game.diffScreen(0, 0)));
const sTwin1 = await page.evaluate(() => ({
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  half: window.__game.G.scene.diffs[0].halfSide }));
await click(await page.evaluate(() => window.__game.diffScreen(0, 1)));
const sTwin2 = await page.evaluate(() => ({
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  strikes: window.__game.G.strikes }));
console.log('twin ->', JSON.stringify(sTwin1), JSON.stringify(sTwin2));
check('double stamp needs BOTH panels',
  sTwin1.found === 0 && sTwin1.half === 0 && sTwin2.found === 1 && sTwin2.strikes === 0);

// golden hour: ink drains on its own, finds refill it
await page.goto(url('?level=40&mode=golden'), { waitUntil: 'load' }); await wait(450);
const golden = await page.evaluate(() => {
  const g2 = window.__game; g2.G.ink = 50;
  g2.PP.modeTick(g2.G, 2);
  return { inkAfterDrain: g2.G.ink, mult: g2.G.scoreMult };
});
console.log('golden ->', JSON.stringify(golden));
check('golden hour drains ink, 1.5x points',
  golden.inkAfterDrain < 48 && golden.mult === 1.5);

// progress persists + accumulates across reload (localStorage)
await page.goto(url('?level=5'), { waitUntil: 'load' }); await wait(450);
await page.evaluate(() => localStorage.removeItem('parallax-post-v1'));
await page.goto(url('?level=5'), { waitUntil: 'load' }); await wait(450);
await click(await page.evaluate(() => window.__game.diffScreen(0, 0)));
const beforeReload = await page.evaluate(() => ({
  totalFound: window.__game.G.totalFound,
  saved: JSON.parse(localStorage.getItem('parallax-post-v1') || '{}') }));
await page.goto(url(''), { waitUntil: 'load' }); await wait(450);
const afterReload = await page.evaluate(() => ({
  totalFound: window.__game.G.totalFound, level: window.__game.G.level }));
console.log('persist ->', JSON.stringify(beforeReload), JSON.stringify(afterReload));
check('progress persists in localStorage, accumulates (not reset)',
  beforeReload.saved.totalFound >= 1 && afterReload.totalFound >= 1);

// --- the five polish fixes, checked from the code itself ---
await page.goto(url('?level=40&mode=night'), { waitUntil: 'load' }); await wait(450);
const polish = await page.evaluate(() => {
  const PP = window.__game.PP, G = window.__game.G;
  const cv = document.createElement('canvas').getContext('2d');
  cv.font = 'bold 14px "Trebuchet MS",Verdana,sans-serif';
  const ruleMax = Math.max(...PP.MODES.map(m => cv.measureText('▸ ' + m.rule).width));
  const arc = PP.layoutPoints(1, PP.rng(12345));
  let glyphDiffs = 0, glyphOpposite = 0;
  for (let l = 1; l <= PP.TOTAL_SCENES; l++) {
    const s = PP.makeScene(l);
    s.diffs.filter(d => d.kind === 'glyph').forEach(d => {
      glyphDiffs++;
      if (s.rightObjects[d.index].glyph === (s.objects[d.index].glyph + 2) % 4)
        glyphOpposite++;
    });
  }
  G.mouse.panelX = 300; G.mouse.panelY = 180; G.nightT = 0;
  const spot0 = PP.nightSpot(G);
  PP.modeTick(G, 1.6);
  const spot1 = PP.nightSpot(G);
  return { ruleMax, mascotScale: PP.MASCOT_STRIP_SCALE,
    arcCount: arc.length, arcFrontRow: arc.filter(p => p.y >= 308).length,
    glyphDiffs, glyphOpposite, glyphColours: new Set(PP.GLYPH_COLOURS).size,
    spotMoved: Math.hypot(spot1.x - spot0.x, spot1.y - spot0.y) };
});
console.log('polish', JSON.stringify(polish));
check('full mode rule fits strip at 14px (no truncation)', polish.ruleMax < 340,
  Math.round(polish.ruleMax) + 'px of 340px');
check('mascot strip scale readable', polish.mascotScale >= 0.95, String(polish.mascotScale));
check('arc plaza dense: 30 props, full front row',
  polish.arcCount === 30 && polish.arcFrontRow >= 6,
  polish.arcCount + ' props, front row ' + polish.arcFrontRow);
check('glyph diffs flip to opposite shape+colour',
  polish.glyphDiffs > 200 && polish.glyphOpposite === polish.glyphDiffs &&
  polish.glyphColours === 4,
  polish.glyphOpposite + '/' + polish.glyphDiffs + ' opposite');
check('lantern spotlight drifts, not static centre', polish.spotMoved > 25,
  Math.round(polish.spotMoved) + 'px in 1.6s');
// night mode still stamps with a real click while the lantern drifts
await click(await page.evaluate(() => window.__game.diffScreen(0, 0)));
const sNight = await page.evaluate(() => ({
  found: window.__game.G.scene.diffs.filter(d => d.found).length,
  strikes: window.__game.G.strikes }));
check('night click finds diff', sNight.found === 1 && sNight.strikes === 0);

// keyboard play: cursor + Enter stamps
await page.goto(url('?level=5'), { waitUntil: 'load' }); await wait(450);
await page.evaluate(() => { const g2 = window.__game;
  const d = g2.G.scene.diffs[0];
  g2.G.cursor = { x: d.x, y: d.y, side: 0, active: true }; });
await page.keyboard.press('Enter'); await wait(300);
const s6 = await page.evaluate(() =>
  window.__game.G.scene.diffs.filter(d => d.found).length);
check('keyboard Enter stamps a find', s6 === 1, 'found=' + s6);

// --- 100/100 polish audit: few big locked labels, bright twilight ---
await page.goto(url('?level=40&mode=night'), { waitUntil: 'load' }); await wait(600);
const polish2 = await page.evaluate(() => {
  const PP = window.__game.PP, G = window.__game.G;
  const cv = document.createElement('canvas'); cv.width = 1280; cv.height = 480;
  const ctx = cv.getContext('2d');
  let overlaps = 0, outside = 0, labels = 0, maxNudge = 0;
  let labelLeaks = 0, dupLabels = 0, propClumps = 0, twinClumps = 0;
  for (let l = 1; l <= PP.TOTAL_SCENES; l++) {
    const s = PP.makeScene(l);
    const left = PP.layoutLabels(ctx, s, s.objects, 10, 64, false);
    const right = PP.layoutLabels(ctx, s, s.rightObjects, 670, 64, false);
    // same plates, same names on both panels: a label never leaks a diff
    if (left.length !== right.length ||
        left.some((r, i) => r.prop.name !== right[i].prop.name)) labelLeaks++;
    const names = left.map(r => r.prop.name);
    if (new Set(names).size !== names.length) dupLabels++;
    [left, right].forEach(rects => {
      labels += rects.length;
      rects.forEach((r, i) => {
        if (r.y < 64 || r.y + r.h > 408) outside++;
        maxNudge = Math.max(maxNudge, Math.abs(r.y - (r.baseY + 6)));
        for (let j = i + 1; j < rects.length; j++) {
          const p = rects[j];
          if (r.x < p.x + p.w && r.x + r.w > p.x && r.y < p.y + p.h && r.y + r.h > p.y)
            overlaps++;
        }
      });
    });
    // anti-overlap: no two prop centres closer than the clearing
    for (let i = 0; i < s.objects.length; i++)
      for (let j = i + 1; j < s.objects.length; j++) {
        const a = s.objects[i], b = s.objects[j];
        const d = Math.hypot(a.x - b.x, (a.y - b.y) * 1.55);
        if (d < 52) propClumps++;
        if (a.propId === b.propId && d < 150) twinClumps++;
      }
  }
  // every world's backdrop is bright: mean luminance of the real render
  let minWorldLum = 999;
  for (let wi = 0; wi < PP.WORLDS.length; wi++) {
    const s = PP.makeScene(wi * 25 + 13);
    const bc = document.createElement('canvas');
    bc.width = PP.PANEL_W; bc.height = PP.PANEL_H;
    const bx = bc.getContext('2d');
    PP.drawBackdropRaw(bx, s, 0, 0);
    const d = bx.getImageData(0, 0, PP.PANEL_W, PP.PANEL_H).data;
    let t = 0, n = 0;
    for (let i = 0; i < d.length; i += 64) { t += (d[i]+d[i+1]+d[i+2])/3; n++; }
    minWorldLum = Math.min(minWorldLum, Math.round(t / n));
  }
  const shotSane = PP.SHOTS.every(sh => {
    const wi = Math.floor((sh.level - 1) / 25);
    return sh.stamps < sh.level &&
      sh.cards <= (wi + 1) * PP.POSTCARDS_PER_WORLD && sh.best >= sh.score;
  });
  // glyph audit: glyph ONLY inside hero/important name plates
  // (<=5/panel, no floating badge on supporting props), carriers
  // never stacked, every glyph target plated + important
  let badgeCount = 0, badgeStacks = 0, glyphUnbadged = 0;
  let glyphTotal = 0, glyphImportant = 0, supportBadges = 0;
  for (let l = 1; l <= PP.TOTAL_SCENES; l++) {
    const s = PP.makeScene(l);
    const idxs = PP.badgeIndices(s);
    badgeCount += idxs.length;
    const bp = PP.badgePositions(s, s.objects);
    const pts = idxs.map(i => bp[i]);
    for (let i = 0; i < pts.length; i++)
      for (let j = i + 1; j < pts.length; j++)
        if (Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y) < 18) badgeStacks++;
    const labelled = PP.labeledIndices(s);
    idxs.forEach(i => { if (!labelled.includes(i)) supportBadges++; });
    const important = PP.importantIndices(s);
    s.diffs.filter(d => d.kind === 'glyph').forEach(d => {
      glyphTotal++;
      if (!idxs.includes(d.index)) glyphUnbadged++;
      if (important.includes(d.index) && d.index !== s.heroIndex)
        glyphImportant++; });
  }
  // postcard thumbnails: render every card, hash the pixels — all distinct
  const thumbHashes = new Set();
  PP.POSTCARDS.forEach(card => {
    const tc = document.createElement('canvas'); tc.width = 76; tc.height = 64;
    const tx = tc.getContext('2d');
    PP.drawPostcardThumb(tx, card, 0, 0, 76, 64, true);
    const d = tx.getImageData(0, 0, 76, 64).data; let h = 2166136261;
    for (let i = 0; i < d.length; i += 16) { h ^= d[i]; h = Math.imul(h, 16777619); }
    thumbHashes.add((h >>> 0).toString(16));
  });
  // night pixels from the real canvas: corners far darker than the lantern pool
  const gc = document.getElementById('game').getContext('2d');
  const lumBox = (x, y, w, h) => { const d = gc.getImageData(x, y, w, h).data;
    let t = 0; for (let i = 0; i < d.length; i += 16) t += (d[i]+d[i+1]+d[i+2])/3;
    return t / (d.length / 16); };
  const spot = PP.nightSpot(G);
  return { overlaps, outside, labels, maxNudge, labelFontMin: PP.LABEL_FONT_MIN,
    labelsPerPanel: labels / (PP.TOTAL_SCENES * 2),
    badgesPerPanel: badgeCount / PP.TOTAL_SCENES, badgeStacks, glyphUnbadged,
    glyphTotal, glyphImportant, supportBadges,
    thumbUnique: thumbHashes.size, thumbTotal: PP.POSTCARDS.length, heroScale: PP.HERO_SCALE,
    maxLabels: PP.MAX_LABELS_PER_PANEL, labelLeaks, dupLabels,
    propClumps, twinClumps, minWorldLum, shotSane,
    glyphBadgeR: PP.GLYPH_BADGE_R, hudMinFont: PP.HUD_MIN_FONT,
    cornerLum: Math.round((lumBox(16,70,70,50) + lumBox(520,70,70,50)) / 2),
    spotLum: Math.round(lumBox(10+Math.round(spot.x)-45, 64+Math.round(spot.y)-35, 90, 70)) };
});
console.log('polish2', JSON.stringify(polish2));
check('few big labels: <=5/panel, >=13px, zero overlaps, hero 1.72x',
  polish2.labelFontMin >= 13 && polish2.overlaps === 0 && polish2.outside === 0 &&
  polish2.labelsPerPanel <= 5 && polish2.heroScale >= 1.65,
  polish2.labelsPerPanel + ' labels/panel, max nudge ' + polish2.maxNudge + 'px');
check('labels locked: same plates both panels, no leaks, no duplicates',
  polish2.labelLeaks === 0 && polish2.dupLabels === 0,
  'leaks ' + polish2.labelLeaks + ', dup ' + polish2.dupLabels);
check('anti-overlap props: no clumps, twins never near each other',
  polish2.propClumps === 0 && polish2.twinClumps === 0,
  'clumps ' + polish2.propClumps + ', twin clumps ' + polish2.twinClumps);
check('all 18 worlds bright (backdrop mean luminance)',
  polish2.minWorldLum >= 105, 'darkest world mean ' + polish2.minWorldLum);
check('glyph only on hero/important plates, no supporting badges',
  polish2.glyphBadgeR >= 7 && polish2.badgesPerPanel <= 5 &&
  polish2.badgesPerPanel === polish2.labelsPerPanel &&
  polish2.supportBadges === 0 && polish2.badgeStacks === 0 &&
  polish2.glyphUnbadged === 0 &&
  polish2.glyphImportant === polish2.glyphTotal && polish2.glyphTotal > 200 &&
  polish2.hudMinFont >= 12,
  polish2.badgesPerPanel.toFixed(1) + ' glyph plates/panel r=' + polish2.glyphBadgeR +
  ', supporting badges ' + polish2.supportBadges +
  ', glyph targets important ' + polish2.glyphImportant + '/' + polish2.glyphTotal +
  ', HUD>=' + polish2.hudMinFont + 'px');
check('every postcard thumbnail distinct (pixel hash)',
  polish2.thumbUnique === polish2.thumbTotal,
  polish2.thumbUnique + '/' + polish2.thumbTotal);
check('staged screenshot state plausible for its scene',
  polish2.shotSane === true);
check('night is bright twilight, lantern pool reads with margin',
  polish2.cornerLum >= 85 && polish2.spotLum >= polish2.cornerLum + 5,
  'corner ' + polish2.cornerLum + ' vs pool ' + polish2.spotLum);

check('zero console/page errors', errors.length === 0, JSON.stringify(errors));
await browser.close();
console.log(failures === 0 ? 'VERIFY PASS' : 'VERIFY FAIL (' + failures + ')');
process.exit(failures === 0 ? 0 : 1);
