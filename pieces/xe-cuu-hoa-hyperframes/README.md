# Có gì trong xe cứu hoả (3D, narrated)

1080x1920, 30 fps, 167.5 s. State: version 2, rendered (renders/upload.mp4, not committed). Version 1 (136.1 s, rendered) is in the git history; REVIEW1-3.md belong to it.
Narration is final (voice/script.json, 20 lines; voice.json). Do not run tools/voice.mjs: it would replace the exact word times.

| line | shots | picture |
|---|---|---|
| open1 | op | truck brakes in the street; one camera move round and over it begins (shared by op, lt1, lt2, mo1) |
| light | lt1 lt2 | turning beacons and siren; the cab roof lifts off in one piece: 2 + 4 seats, crew of six |
| monitor | mo1 mo2 | firefighter turns and tilts the roof gun; jet to a burning house ≈ 60 m away |
| ladder | ld0 ld1 ld2 ld3 | lifted off the roof, drawn out, climbed; turntable ladder truck at an 11-storey building |
| lockers | lka lkb | left and right shutters, one tool after the other |
| reel | rl1 rl2 | small hose pulled off the reel; small fire put out |
| tank1 | tk1 tk1b | the shell comes off; 5 t of water against four cars |
| tank2 | tk2 tk2b tk2c | baffles; two tanks brake, then take a bend, without and with baffles |
| pump1 | pu1 pt1 | pump at the rear; the one engine |
| pto | pt1 pt2 | neutral, switch, power goes to the second shaft, road wheels still |
| pump2, pump3 | p2, p3 | impeller and volute in slow motion, then real speed |
| flow | fly | one camera move: tank, pump, valves, hose, nozzle |
| nozzle1, nozzle2 | fly nz2 | two firefighters; straight stream to fog |
| foam1, foam2 | fo1, fo2a fo2b | water fails on fuel; foam covers the fire |
| refill | rf0 rf1 rf2 | tank runs empty (sped up); hydrant; suction hose in a pond |
| end | e1 e2 e3 | three in one; cars give way; truck drives on |
| ask | aq | truck stuck behind a queue in a narrow street; closing card, up 7 s |

Files: ch-time.js (all times, shots, cameras, rates), truck.js, tour.js (ladder, reel, gun crew, cab crew, ladder truck, bend, jam), pump.js, fluid.js, crew.js, human.js, sets.js, street.js, car.js, index.html.
Facts and sources: research.md, claims.md. Sounds: sfx/REQUEST.md.

Checks: `node tools/simcheck.mjs`, `node tools/layoutcheck.mjs`, `node tools/fadecheck.mjs`, `npx hyperframes@0.10.9 lint`.
Stills: `node tools/shot.cjs outdir op:0.7,fly:0.5`.
`fadecheck.mjs holes` draws every frame that has a faint part or a faint dissolve with and without it and compares the pictures.
Low-resolution motion test: `CLIP=1 SIZE=324 node tools/shot.cjs outdir 0-66`.
Sound: `OUT=dir node tools/audio.mjs` writes audio.wav (not committed). Film: `tools/master.sh all`, then `join`; the renderer runs one segment at a time, about one hour in all.
