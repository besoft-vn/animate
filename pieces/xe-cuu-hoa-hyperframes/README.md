# Có gì trong xe cứu hoả (3D, narrated)

1080x1920, 30 fps, 136.1 s. State: full render made (renders/, not in git); the fix lists of REVIEW1.md, REVIEW2.md and REVIEW3.md are done and the changed segments rendered again.
Narration is final (voice/script.json, voice.json). Do not run tools/voice.mjs: it would replace the exact word times.

| line | shots | picture |
|---|---|---|
| hook1 | h1a h1b | truck on the street; x-ray while monitor and hoses empty the tank (sped up) |
| hook2 | h2a h2b | truck turns to glass, inside parts appear |
| tank1 | tk1 tk1b | tank behind the cab; 5 t of water against four cars |
| tank2 | tk2 tk2b | baffles; two tanks brake side by side, without and with baffles |
| pump1 | pu1 pt1 | pump at the rear; the one engine |
| pto | pt1 pt2 | neutral, switch, power goes to the second shaft, road wheels still |
| pump2, pump3 | p2, p3 | impeller and volute in slow motion, then real speed |
| flow | fly | one camera move of 17.8 s: tank, pump, valves, hose, nozzle |
| nozzle1, nozzle2 | fly nz2 | two firefighters; straight stream to fog, in front of burning timber |
| foam1, foam2 | fo1, fo2a fo2b | water fails on fuel; foam mixed in, blanket covers the fire |
| refill | rf1 rf2 | hydrant with one firefighter at the spanner; suction hose in a pond |
| lockers | lk | shutters roll up, one tool after the other |
| end | e1 e2 e3 | three in one; cars indicate right, then give way; closing image, 4.2 s after the last word |

Files: ch-time.js (all times, shots, cameras, rates), truck.js, pump.js, fluid.js, crew.js, human.js, sets.js, street.js, car.js, index.html.
Facts and sources: research.md, claims.md. Sounds: sfx/REQUEST.md.

Checks: `node tools/simcheck.mjs`, `node tools/layoutcheck.mjs`, `node tools/fadecheck.mjs`, `npx hyperframes@0.10.9 lint`.
Stills: `node tools/shot.cjs outdir h1a:0.7,fly:0.5`.
`fadecheck.mjs holes` draws every frame that has a faint part or a faint dissolve with and without it and compares the pictures.
Low-resolution motion test: `CLIP=1 SIZE=324 node tools/shot.cjs outdir 0-66`.
Sound: `OUT=dir node tools/audio.mjs` writes audio.wav (not committed). tools/master.sh has not been run.
