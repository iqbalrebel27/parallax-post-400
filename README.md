# PARALLAX POST — stamp the twin panels: 450 scenes, 18 worlds, 124 props, 4,380 differences, 14 mutations, 15 modes, 180 postcards, 450 stamps

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iqbalrebel27/parallax-post-400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iqbalrebel27/parallax-post-400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game about a very busy post office. Two near-identical
postcard panels sit side by side; stamp every difference before the clock
runs out. **Every find inks your postmark** — the ink meter multiplies your
score — and **every miss blots it**: ink drains, combo resets, 3 seconds
gone. That one meter changes how brave you click, every second.

## The counting board (all honest, all from the code)

- **450 scenes** — 18 worlds × 25 levels, **4 sub-layouts** rotating inside
  each world (terraced bands, arc plaza with paved rings, a postmark
  medallion and a full front row, riverbank diagonal, cluster
  hamlets), so no two neighbouring scenes share a composition
- **124 prop families** — distinct silhouettes (proven by alpha-channel
  hash in `verify.mjs`), themed pools of 15–18 per world. Every scene
  stages one **HERO prop at 1.72×** on a bevelled gold plinth with
  aura, sunburst, cast shadow and sparkles; every other prop stands on
  natural footing (directional cast shadow thrown from one key light,
  layered contact shadow, warm bounce pool + ground tuft, no display
  plinth) with form shading — lit sheen upper-left, soft indigo shade
  low-right — and keeps an anti-overlap clearing (audited: no clumps,
  twins never near each other). Only the hero + 4 front IMPORTANT
  props carry big name plates (13px, hero 15px, zero overlaps, the
  same locked plates on both panels so a label never leaks a
  difference), and the colour-coded glyph (gold star / pink heart /
  cyan diamond / green disc) lives ONLY inside those plates —
  supporting props carry no badge at all. Backdrops layer god rays
  from the sun, an aerial-perspective haze over the far ridge and a
  warm light pool on the floor over gradient sky/hills/ground —
  clean, bright, colourful panels in all 18 worlds (backdrop
  luminance audited, no dark frames)
- **4,380 differences** across the 450 scenes, in **14 mutation kinds**:
  vanished, extra, repainted, resized, mirrored, shifted, dotted,
  detail-off, tilted, swapped, doubled, shadow, glyph (steered onto
  an important prop, where it flips to the opposite shape+colour
  inside its name plate, so it reads at a glance), haloed
- **15 rule-changing modes** rotating by level: Curtain Call (right panel
  curtained 1.2s every 6s), Drifting Post (unfound differences relocate
  every 8s), Mirror Post, Lantern Night (bright twilight, stars,
  fireflies and a big crescent moon; a comet-bright lantern spotlight
  drifts around your cursor over a wide warm light pool and every
  prop stays visible, so comparison stays fair), Express Rush,
  Chain Postage, Fragile Parcel, Festival Post (+2 differences), Loupe
  Lens, Flash Memory (frosted scene, stamp from memory), Echo Sonar,
  Sepia Post, Panel Swap (the panels trade sides every 12s), Double
  Stamp (stamp BOTH panels within 6s to claim a find), Golden Hour (ink
  drains, finds refill it, 1.5× points) — the full rule of the current
  mode is printed in the strip, never truncated
- **18 postmaster mascots**, a different silhouette per world, shown big
  on a gold postmark badge in the strip, with
  search / celebrate / hurt / hint poses
- **180 postcards** (10 per world), each one a real scene of that world
  rendered as its thumbnail — same backdrop, same props, hero enlarged
  (pixel-hash audited: all 180 distinct), **450 scene stamps** (one per
  scene) in a full album screen, **20 achievements** (mode achievements
  unlock only by actually clearing that mode; progress, postcards,
  stamps and achievements accumulate in localStorage)

## How to play

Open `game/index.html` in a desktop browser — static files, no network,
no build step. Click either panel to stamp a difference (green postmark
rings appear on both panels; the centre counter shows how many remain).

- Mouse click, or arrow keys + Enter/Space with Tab to switch panels
- `H` hint · `P` pause · `M` mute · `R` restart scene · `A` album
- Progress, postcards, stamps and achievements persist in localStorage
- Sound is synthesised with WebAudio — stamp thumps, blot buzzes, sonar

## Verify it yourself

`node verify.mjs` (headless Chrome) checks the counts from the code,
hashes all 124 prop silhouettes, 18 mascot silhouettes and all 180
postcard thumbnails for uniqueness, audits all 4,380 differences,
proves ≤5 big locked labels per panel with zero overlaps or leaks,
glyphs only inside those hero/important plates (zero badges on
supporting props, every glyph target an important prop) in all 450
scenes, checks prop spacing,
twin separation, every world's backdrop brightness and the twilight
lantern pool from real canvas pixels, takes the 4 screenshots from real
renders (`?shot=1..4`), and plays with real input: correct/wrong
clicks, hint, level clear, mirror-panel click, curtain coverage,
drifting differences, panel swap, double stamp, golden-hour ink drain,
localStorage persistence across reload and keyboard stamping — zero
console errors.

## Layout

`game/src/` is split one job per file: `data-worlds.js` (worlds, modes,
mutations, postcards), `props.js` (124 prop painters), `mascots.js`,
`scene-gen.js` (seeded layouts), `mutations.js`, `modes.js`, `render.js`
(backdrop + panels), `hud.js` (counting board, strip, album), `audio.js`,
`shots.js` (staged frames), `game.js` (state, input, loop).
`main.ts` hands the entry in; `vendor/makefun-game.ts` is the kit library.

MIT licensed. An original game — its own idea, art, sounds and names.
