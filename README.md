# PARALLAX POST — stamp the twin panels: 400 scenes, 16 worlds, 112 props, 3,906 differences, 13 mutations, 12 modes, 96 postcards, 400 stamps

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iqbalrebel27/parallax-post-400/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![make.fun reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/iqbalrebel27/parallax-post-400/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

A spot-the-difference game about a very busy post office. Two near-identical
postcard panels sit side by side; stamp every difference before the clock
runs out. **Every find inks your postmark** — the ink meter multiplies your
score — and **every miss blots it**: ink drains, combo resets, 3 seconds
gone. That one meter changes how brave you click, every second.

## The counting board (all honest, all from the code)

- **400 scenes** — 16 worlds × 25 levels, **4 sub-layouts** rotating inside
  each world (terraced bands, arc plaza with paved rings, a postmark
  medallion and a full front row, riverbank diagonal, cluster
  hamlets), so no two neighbouring scenes share a composition
- **112 prop families** — distinct silhouettes (proven by alpha-channel
  hash in `verify.mjs`), themed pools of 15–16 per world. Every scene
  stages one **HERO prop at 1.72×** on a gold plinth with aura, sunburst
  and sparkles; every prop stands on a pale plinth disc with a contact
  shadow and keeps an anti-overlap clearing (audited: no clumps, twins
  never near each other). Only the hero + 4 front props carry big name
  plates (13px, hero 15px, zero overlaps, the same locked plates on
  both panels so a label never leaks a difference); every other prop
  wears just a small colour-coded glyph badge (gold star / pink heart /
  cyan diamond / green disc) — clean, bright, colourful panels in all
  16 worlds (backdrop luminance audited, no dark frames)
- **3,906 differences** across the 400 scenes, in **13 mutation kinds**:
  vanished, extra, repainted, resized, mirrored, shifted, dotted,
  detail-off, tilted, swapped, doubled, shadow, glyph (the glyph flips to
  the opposite shape+colour, so it reads at a glance)
- **12 rule-changing modes** rotating by level: Curtain Call (right panel
  curtained 1.2s every 6s), Drifting Post (unfound differences relocate
  every 8s), Mirror Post, Lantern Night (bright twilight, stars,
  fireflies and a big crescent moon; a comet-bright lantern spotlight
  drifts around your cursor and every prop stays visible, so
  comparison stays fair), Express Rush,
  Chain Postage, Fragile Parcel, Festival Post (+2 differences), Loupe
  Lens, Flash Memory (frosted scene, stamp from memory), Echo Sonar,
  Sepia Post — the full rule of the current mode is printed in the strip,
  never truncated
- **16 postmaster mascots**, a different silhouette per world, shown big
  on a gold postmark badge in the strip, with
  search / celebrate / hurt / hint poses
- **96 postcards** with real thumbnails (hero prop, stamp and name plate
  on every card), **400 scene stamps** (one per
  scene) in a full album screen, **16 achievements**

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
hashes all 112 prop silhouettes and 16 mascot silhouettes for uniqueness,
audits all 3,906 differences, proves ≤5 big locked labels per panel
with zero overlaps or leaks in all 400 scenes, checks prop spacing,
twin separation, every world's backdrop brightness and the twilight
lantern pool from real canvas pixels, takes the 4 screenshots from real renders
(`?shot=1..4`), and plays with real input: correct/wrong clicks, hint,
level clear, mirror-panel click, curtain coverage, drifting differences
and keyboard stamping — zero console errors.

## Layout

`game/src/` is split one job per file: `data-worlds.js` (worlds, modes,
mutations, postcards), `props.js` (112 prop painters), `mascots.js`,
`scene-gen.js` (seeded layouts), `mutations.js`, `modes.js`, `render.js`
(backdrop + panels), `hud.js` (counting board, strip, album), `audio.js`,
`shots.js` (staged frames), `game.js` (state, input, loop).
`main.ts` hands the entry in; `vendor/makefun-game.ts` is the kit library.

MIT licensed. An original game — its own idea, art, sounds and names.
