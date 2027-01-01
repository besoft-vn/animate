# Xe tay ga tự sang số (HyperFrames + Three.js, 1080×1920, 30 fps, 137.67 s, voice-timed)

Status: rendered in full: `renders/final.mp4`, `renders/upload.mp4`, `renders/phone-720.mp4` (not in git). Subtitles `subtitles.vi_VN.srt`, post text `facebook.md`. `claims.md` judges the first draft; `voice/script.json` is the final text.

| File | Content |
|---|---|
| `research.md`, `claims.md` | sources, dimensions; verdict on every line |
| `tools/mklines.py` → `tg-lines.js` | line and word times from `voice.json` |
| `tg-time.js` | the one clock, CVT geometry, cameras, fades, titles |
| `parts.js` | engine, pulleys, rollers, belt, clutch, gears, wheel |
| `scooter.js`, `human.js`, `models-base.js`, `street.js`, `sets.js` | scooter and rider, geared bike, street, bicycle drive, hill, traffic light |

| Line | Picture |
|---|---|
| hook1 | close-up of a geared bike's engine (fins, covers, bolts, chain case, peg), the foot presses the rocker lever; hand turns the scooter grip; scooter gains speed |
| hook2 | camera goes to the left cover, cover glows |
| open1 | cover comes off, bell fades, two pulleys and belt glow |
| idea1 | bicycle drive small/big, then big/small below it, same pedalling; seen from the right (chain side), rolling to the right of the picture |
| idea2 | two pulleys, belt circles cyan/orange change size |
| front1 | front pulley: halves close, belt rises; halves open, belt sinks |
| front2 | seen from the engine side: ramp plate fades, six rollers, one comes out |
| front3 | cut view: rollers go out along the ramps and push the half |
| rear1, rear2 | both pulleys with circles: rear opens; ratio runs 2.70 to 0.825 |
| hill1 | scooter climbs a 12 degree slope (about 9 to 11 degrees on screen, trees upright); rollers come in; rear pulley close up: spring glows, fades away, the slanted slots glow, the outer half turns along them as it closes (white lines meet); scooter pulls again |
| idle1 | red light; belt turns, wheel stands; clutch glows |
| clutch1 | three shoes, springs, gap to the bell; bell stands still |
| clutch2 | shoes swing out, grip, bell turns |
| fly1–fly2 | one move: piston, crank, front pulley, belt, rear pulley, clutch, gears (rear pulley fades to glass, the two small pinions glow), then close on the wheel rolling on the road (the rider stays above the frame) |
| end | rollers, belt, pulleys inside the scooter; cut to the rider riding away |

Checks: `OUT=/some/dir node tools/simcheck.mjs`, `node tools/fadecheck.mjs` (lists one-frame switches of depth write, draw order, shadow or visibility inside a shot; with `holes`: faint parts that blot out what is behind them), `node tools/layoutcheck.mjs`, `npx hyperframes@0.10.9 lint`. Stills: `node tools/shot.cjs outdir "front2:0.6,57.9"`.
If the voice changes: `python3 tools/mklines.py`, then set all three `data-duration` in `index.html` to `TG.DUR`.
Low-resolution clip: `CLIP=1 SIZE=270 node tools/shot.cjs outdir "0-36"`, then `python3 tools/jumpscan.py clip.mp4 "cut,cut,…"`.
Final film (13 segments on shot boundaries, fast renderer, four at a time): `tools/master.sh audio`, `tools/master.sh all`, `tools/master.sh join`.

Review round 1 (`REVIEW1.md`) is worked in: see the commit that added it. The crank phase in `fly` is fixed by `T.fire` in `tg-time.js` so that the power stroke runs on the words "pít tông đẩy".

Review round 2 (`REVIEW2.md`): parts keep writing depth while they fade, and are drawn after what lies behind them; shadows fade with the part that throws them (`softShadows` in `index.html`).

Review round 3 (`REVIEW3.md`): in `fly` the rear pulley group and later the engine go by a dissolve of two finished pictures, with and without them (`GLR` in `index.html`).
