# Xe tay ga tự sang số (HyperFrames + Three.js, 1080×1920, 30 fps, 133.77 s with estimated line lengths)

State: models, scenes and stills. No voice, no sound, no full render. The narration in `voice/script.json` waits for approval; see `claims.md`.

| File | Content |
|---|---|
| `research.md`, `claims.md` | sources, dimensions; verdict on every line |
| `tools/mklines.py` → `tg-lines.js` | line and word times: estimate, or `voice/voice.json` once it exists |
| `tg-time.js` | the one clock, CVT geometry, cameras, fades, titles |
| `parts.js` | engine, pulleys, rollers, belt, clutch, gears, wheel |
| `scooter.js`, `human.js`, `models-base.js`, `street.js`, `sets.js` | scooter and rider, geared bike, street, bicycle drive, hill, traffic light |

| Line | Picture |
|---|---|
| hook1 | foot presses the lever of a geared bike; hand turns the scooter grip; scooter gains speed |
| hook2 | camera goes to the left cover, cover glows |
| open1 | cover comes off, bell fades, two pulleys and belt glow |
| idea1 | bicycle drive small/big, then big/small below it, same pedalling |
| idea2 | two pulleys, belt circles cyan/orange change size |
| front1 | front pulley: halves close, belt rises; halves open, belt sinks |
| front2 | seen from the engine side: ramp plate fades, six rollers, one comes out |
| front3 | cut view: rollers go out along the ramps and push the half |
| rear1, rear2 | both pulleys with circles: rear opens; ratio runs 2.70 to 0.825 |
| hill1 | scooter climbs; spring closes the rear pulley |
| idle1 | red light; belt turns, wheel stands; clutch glows |
| clutch1 | three shoes, springs, gap to the bell; bell stands still |
| clutch2 | shoes swing out, grip, bell turns |
| fly1–fly2 | one move: piston, crank, front pulley, belt, rear pulley, clutch, gears, wheel on the road |
| end | rollers, belt, pulleys inside the scooter, then ride away |

Checks: `OUT=/some/dir node tools/simcheck.mjs`, `node tools/layoutcheck.mjs`, `npx hyperframes@0.10.9 lint`. Stills: `node tools/shot.cjs outdir "front2:0.6,57.9"`.
After the voice: `python3 tools/mklines.py`, then set all three `data-duration` in `index.html` to `TG.DUR`.
