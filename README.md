# Ice Lantern Curling

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/2909917684/ice-lantern-curling/rank.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/2909917684/ice-lantern-curling/reward.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)

A team curling game set at a Chinese ice-lantern festival, built for the [make.fun](https://make.fun) bounty **Make the best curling game**: https://make.fun/bounty/best-curling-game-20261228-2125

You skip a four-player squad — thrower, two sweepers, and you calling the line — against a rival squad over 3 ends, 6 stones each, in front of an animated crowd. Read the ice (five conditions, changing every end), follow or overrule your captain's tactic card, steer the stone by sweeping left or right with limited stamina, hit the skip's call timing for a team surge, grab on-ice power-ups (lantern bonus, magnet stone, blast stone, shield, freeze glue, swap hammer), survive per-end events (moving bonus ring, gust of wind, cracked ice), spend team skills (Power Sweep, Skip's Shot), and climb a three-opponent tournament ladder. Real rules throughout: hammer alternation, free-guard-zone fouls, hog-line removal, blank ends, tiebreak stone. Fully bilingual (English / Chinese), synthesized sound, broadcast-style camera and commentary — all in one offline HTML file.

## Run it

Open `game/index.html` in any desktop or mobile browser. No build step, no server, no network needed.

```bash
# or serve it locally:
python3 -m http.server 8000
# then visit http://localhost:8000/game/
```

## How to play

- **Aim:** move the mouse / finger over the sheet (or arrow keys). The dashed preview shows the curling trajectory and predicted resting spot.
- **Throw:** press and hold on the sheet to charge power, release to deliver. Spin is set with the slider. The power meter marks guard / button / takeout weights for the current ice.
- **Sweep left / right:** while your stone slides, hold the left or right sweep button (or A / D) — sweeping one side steers the curl, both sides run it farther and straighter, but sweeper stamina drains.
- **Skip's call:** when the timing bar appears, tap in the zone to fire up the whole squad.
- **Power-ups:** stones that touch an item pick it up for your squad; the AI races for them too. Items show in the HUD inventory.
- **Tactic card:** your skip recommends a shot each turn with reasoning; tap *Adopt* to set aim and weight, or play your own call.
- **Skills:** Power Sweep during a slide, Skip's Shot before a delivery — each with limits, shown in the HUD.
- **Modes:** Quick Match (three difficulties) or the Ice Festival Championship against A-Bing, Skip Lin, and Champion Han, unlocking as you win. Squad growth and progress are saved locally.
- **Language & sound:** EN / 中文 toggle and mute switch in the control bar.

## Tech

Single self-contained `game/index.html` (~107 KB): canvas rendering, custom stone physics (friction, curl, collisions), a tactics AI that values the hammer and races for power-ups, WebAudio-synthesized sound, and localStorage persistence. No dependencies, no external requests. `main.ts` + `vendor/makefun-game.ts` are the make.fun dossier entry.

## License

MIT — see [LICENSE](LICENSE).
