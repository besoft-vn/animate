# Mở cửa ô tô (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 106.4 s, Vietnamese narration (final voice: 17 lines, 106.0 s, `voice.json`). A driver opens the door without looking in front of a motorbike; the far-hand method ("Dutch reach") prevents it. Sources and claim check: `research.md`, `claims.md`. Post: `facebook.md`. Subtitles: the `.srt` file.

Status: stage 1 (timed to the voice, stills and low-resolution strips checked). Not rendered yet; six sound effects are missing (`sfx/REQUEST.md`).

## Line → picture
| line | time (s) | word → picture |
|---|---|---|
| hook1 | 0.8–5.8 | "đỗ sát lề": the car rolls to a stop at the kerb · "tắt máy": brake and head lamps go out, right hand to the ignition |
| hook2 | 6.1–11.8 | ONE camera move 0–12.4 s: along the car · "phía sau": the rider comes · round him and over his shoulder · in through the window to the hand on the lever |
| hit1 | 12.2–15.7 | "bật ra": lever pulled, door swings (slow motion) · "không": tyre meets the door 13.86 s, short red edge · "tránh": second angle. "Minh hoạ" |
| why1 | 16.0–20.0 | the approach again from further back, never reversed · "từ trên cao": the camera rises |
| why2 | 20.3–24.8 | "bốn mươi": 40 km/h · "mỗi giây … mười một mét": real speed, strip grows with the bike for exactly 1 s, ≈ 11 m |
| why3 | 25.2–32.2 | measured on the free lane beside, same start line · "thấy cửa mở": door opens 8 m ahead, stopwatch starts · "mười một mét": 1,0 giây, ≈ 11 m |
| why4 | 32.6–41.2 | "trượt": brakes, front dives, red strip · "dừng hẳn": stands, foot down, ≈ 10 m · "hai mươi": > 20 m · "tám mét": 8 m to the door |
| swerve1 | 41.6–48.1 | "đánh lái": leans out round the door · "ngã": falls · "một chiếc xe khác": second car behind him. "Minh hoạ" |
| blind1 | 48.5–55.1 | cabin, roof lifted off · "mở cửa": ✕ left hand to the lever, face stays forward |
| blind2 | 55.5–61.6 | "gương": real mirror picture · "xe máy": from above, mirror field yellow · "nằm đúng trong vùng khuất": red area, label |
| reach1 | 62.0–68.0 | same camera as blind1 · "mở cửa": ✓ right hand across to the lever |
| reach2 | 68.4–74.5 | "với tay", "vai và đầu": body turns · "nhìn vào gương": eyes on the mirror · "nhìn thẳng ra phía sau": head turns right back |
| reach3 | 74.9–78.9 | rider comes at the camera, driver in the window holds the door closed · "đi qua": he passes |
| reach4 | 79.3–84.6 | "mở hé": 12° · "nhìn lại": looks back again · "mở rộng": 60° · "bước xuống": left foot out |
| pass1 | 84.9–88.9 | rear seat · "như vậy": far hand on the rear lever, face to the back |
| rider1 | 89.2–97.9 | "giảm tốc" · "cách xa": green gap · "hơn một mét": > 1 m · "người ngồi trong xe": ring on the driver, the rider moves further out |
| end | 98.3–106.4 | far hand, looks back, bike passes with the door shut · "hai giây" · door ajar at the end |

"Minh hoạ" in the picture: the crash and the swerve (slow motion, positions chosen), the braking test on the free lane, the bike's place in the blind area.

## Files
- `mc-lines.js` (from `voice.json` by `tools/mklines.py`), `mc-time.js`: shared clock, physics, people's poses, cameras, shots, titles. Everything is a function of film time.
- `car.js`, `human.js`, `models-base.js` (bike), `models.js`, `street.js`: models. `index.html`: SVG text and WebGL world.
- `tools/simcheck.mjs`: physics, cues against words, nothing backwards, no jumps. `tools/simcheck3d.cjs`: real meshes (hands on levers and steering wheel, bike against door, mirror picture). `tools/layoutcheck.mjs`: text and safe areas. `tools/shot.cjs`: stills and full-frame-rate low-resolution strips. `tools/audio.mjs`: voice first, effects and music ducked per word.

## Commands
```bash
python3 tools/mklines.py && node tools/audio.mjs
node tools/simcheck.mjs && node tools/simcheck3d.cjs && node tools/layoutcheck.mjs 0.1
npx hyperframes@0.10.9 lint && npx hyperframes@0.10.9 check
CLIP=1 node tools/shot.cjs /tmp/strip 0-16      # every frame, 270 px wide
```
