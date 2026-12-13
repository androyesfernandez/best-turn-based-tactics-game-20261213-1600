# 🚂 EMBERLINE: Last Train Over the Ash Sea
[![make.fun](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600) [![rank](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/androyesfernandez/best-turn-based-tactics-game-20261213-1600/rank.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600) [![reward](https://make.fun/badge/best-turn-based-tactics-game-20261213-1600/androyesfernandez/best-turn-based-tactics-game-20261213-1600/reward.svg)](https://make.fun/c/best-turn-based-tactics-game-20261213-1600)

A complete, original **turn-based tactics game** in the browser: the crew of a 9-car armored ember-train fights raiders across train roofs, sinking causeways and a rival engine, over a flooded sea of ash. Every attack **pushes** — shove raiders off the roofs into the ash sea for instant KOs, while the train itself advances and the rear car sinks beneath you.

## What's inside

- **6 hero classes** — Mira Voss (Conductor-Captain), Juno Ash (Boiler Witch), Tomas Rye (Rivet Knight), Sable Quill (Signal Sniper), Pax Meridian (Tide Medic), Rook Halden (Coupler Rogue) — each with HP/ATK/DEF/MOV/RNG/SPD, MP, and **4 named skills (24 total)** including an ultimate.
- **8 enemy types** — Roof Cutter, Hook Raider, Ash Gunner, Coal Brute, Cinder Pyro, Sea Diver, Signal Warden, and boss **Captain Sorrel Vane** — each with distinct AI (flank / push-to-sea / snipe / charge / burn / guard / boss) and telegraphed intent icons.
- **3 missions** (Sinking Causeway → Roofs of the Nine Cars → The Rival Engine) with win/lose endings, a **Depot** between missions (9 named cars, priced upgrades, 3 currencies ¤ ◆ ⚙, hero XP/levels, mission stars) and a **victory results ledger** (stars, loot, MVP, score).
- **14×9 grid battles** on dressed terrain: named train-roof cars, causeway, ash sea (hazard), boiler vents, coal piles and crates (+DEF cover), signal tower (height H3), boiler car H2, coupling levers — terrain and height modifiers feed every calculation.
- **Full tactics UI**: initiative ribbon with 14 portrait chips, blue move-range + red attack-range overlays, numbered path pips, gold push-path arrows, enemy threat overlay (T), and a **combat forecast panel** (HIT% / DMG / CRIT% / counter / terrain & height bonuses / PUSH result / KILL badge) before you confirm.
- **Push physics core**: fall, collision (+4 crash) and sea KOs; **Train Advance** sinks the flashing rear column each cycle; **DECOUPLE!** cuts an enemy car loose (dashed red outline) and sinks it next round.
- Enemy AI phase, status effects (burn/stun/shield/slow), damage numbers, 7-row combat log, objective banner with numeric progress, Boiler Pressure and morale resources, WebAudio synth sounds, localStorage save. Fully offline, zero network requests, keyboard + mouse.

## Controls

Click hero → blue move / red attack · click enemy for forecast, click again or **Enter** to strike · **1–4** skills · **Tab** next hero · **Arrows/WASD** cursor · **Space** end turn · **T** threat overlay · **H** help · **M** mute · **Esc** cancel.

## Run it

```sh
node serve.ts        # then open the printed local URL
# or simply open game/index.html in desktop Chrome (offline, no build step)
```

Deterministic screenshot staging: `game/index.html?shot=1..4&seed=1` (cover decision frame, AoE push skill, depot, victory ledger) — see `shots.json`.

## License

MIT — see `LICENSE`. All names, art (drawn in code), sounds (synthesized) and design are original.
