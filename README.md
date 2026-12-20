# WING THIEF

**Steal a wing. It still wants to fly home.**

[![make.fun · best-flight-game-20261220-1200](https://make.fun/badge/best-flight-game-20261220-1200.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![rank](https://make.fun/badge/best-flight-game-20261220-1200/Cloud-vvvvv/wing-thief/rank.svg)](https://make.fun/bounty/best-flight-game-20261220-1200/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)
[![reward](https://make.fun/badge/best-flight-game-20261220-1200/Cloud-vvvvv/wing-thief/reward.svg)](https://make.fun/bounty/best-flight-game-20261220-1200?utm_source=github&utm_medium=readme&utm_campaign=best-flight-game-20261220-1200)

Your plane has no wings of its own — so steal one from a bird. But the wing is alive: it remembers home and fights you every second. An ember wing dives for its volcano, a bat wing swoops back to its cave, an iron wing drags you down to the scrapyard, an albatross wing climbs for the open sea. Meanwhile the robbed owner chases behind you shouting **"MY WING!"** Wrestle the wing your way to score, chain steals, thread gold rings — then the twist: **GIVE IT BACK.** Return a wing to its owner and it forgives you, bringing **the whole flock to carry your wingless plane**. Steal for speed, return for rescue.

![STEAL A WING. It still wants to fly home — ember wing pulling toward its volcano, owner in pursuit](screenshots/1-steal.jpg)

## How to play
- ↑↓ / W S steer, touch top/bottom half on mobile
- Fly into a labelled bird to steal its wing — it appears huge on your plane, the yellow arrow shows which way it is pulling home, and its angry owner gives chase
- Fighting the wing's pull (steering against its instinct) builds your Wrestled time and score
- SPACE drops a wing before it tires out or drags you home; the stamina bar turns red when you must steal again
- **R — GIVE IT BACK:** return the wing to its chasing owner. It shouts "THANK YOU! ♥", forgives you, and brings 3 flock-mates who carry your wingless plane for 12s (return 3 wings = a flock of 9). The thief ending nobody expects
- Collect gold rings, chain steals, land soft, grade S–D

## Depth
- **12 living wings**, each with its own home, willpower and instinct — not just stats: Swift zigzags to its rooftops, Bat swoops to its cave, Iron sinks to the scrapyard, Moth hunts lamps, Hummingbird refuses to cruise, Ember dives for the volcano vent, and more
- **24 routes** with different wind, ring counts, distances and a wanted wing, plus an Endless mode
- **20 achievements**, steal-chain combo, perfect/soft/hard landing judgement, flock-rescue returns
- No wing is ever truly yours: every flight is a tug-of-war you must keep winning

![THE WING FIGHTS BACK. Bat wing pulling toward its cave](screenshots/2-bat.jpg)
![WRESTLE IT YOUR WAY. Iron wing dragging you down to the scrapyard magnet](screenshots/3-iron.jpg)
![GIVE IT BACK. It brings the whole flock to carry you — owner reunited, nine birds carrying the wingless plane](screenshots/4-giveback.jpg)

## Presentation
- **Photographic real-time 3D rendering** (WebGL): perspective camera,
  smooth-shaded models (analytic normals — no faceted low-poly), GGX
  specular, fresnel sunset rim light, subsurface glow through backlit
  feathers and membrane, aerial-perspective height fog, and an ACES
  filmic tonemap with saturation grade
- **1024px procedural materials** with fbm photographic grain: painted
  aircraft metal with panel lines and rivets, feather barbs on dense
  layered primary/secondary flight feathers, translucent bat membrane,
  riveted iron plates, lit building windows, rock, lava and
  sun-glitter water — each wing's home is a 3D place (volcano, cave,
  scrapyard crane, open sea)
- 2x supersampling (2560x1440 render, downscaled), anisotropic filtering, procedural micro-bump detail, image-based environment reflection and contact AO. Cinematic grade: vignette, warm filmic wash, film grain,
  volumetric-feel clouds and foreground depth wisps; screenshots are
  captured from the live game

Built for the make.fun flight game bounty. Tests: `node test.mjs` — 105 passed.
