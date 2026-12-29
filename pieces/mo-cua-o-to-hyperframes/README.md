# Mở cửa ô tô (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 107.6 s (3228 frames), Vietnamese narration (final voice: 17 lines, 106.0 s, `voice.json`). A driver opens the door without looking in front of a motorbike; the far-hand method ("Dutch reach") prevents it. Sources and claim check: `research.md`, `claims.md`. Post: `facebook.md`. Subtitles: the `.srt` file.

Status: rendered (`renders/upload.mp4`, `renders/phone-720.mp4`; not in git). All sound effects are in `sfx/` (`sfx/REQUEST.md`).

## Line → picture
| line | time (s) | word → picture |
|---|---|---|
| hook1 | 0.8–5.8 | "đỗ sát lề": the car rolls to a stop at the kerb · "tắt máy": brake and head lamps go out, right hand to the ignition |
| hook2 | 6.1–11.8 | ONE camera move 0–12.4 s: along the car · "phía sau": the rider comes · round him and over his shoulder · in through the window to the hand on the lever |
| hit1 | 12.2–15.7 | "bật ra": lever pulled, door swings (slow motion) · "không": tyre meets the door 13.86 s, front wheel stops, fork and nose dip, rear wheel lifts, the door is pushed to 74° and its edge bends (`dent()`), one short shake, red edge · "tránh": second angle, the rider is thrown over the bars; dark cut before he lands. "Minh hoạ" |
| why1 | 16.0–20.0 | the approach again from further back, never reversed · "từ trên cao": the camera rises |
| why2 | 20.3–24.8 | "bốn mươi": 40 km/h · "mỗi giây … mười một mét": real speed, strip grows with the bike for exactly 1 s, ≈ 11 m |
| why3 | 25.2–32.2 | measured on the free lane beside, same start line · "thấy cửa mở": door opens 8 m ahead, stopwatch starts · "mười một mét": 1,0 giây, ≈ 11 m |
| why4 | 32.6–41.2 | "trượt": brakes, front dives, red strip · "dừng hẳn": stands, foot down, ≈ 10 m · "hai mươi": > 20 m · "tám mét": 8 m to the door |
| swerve1 | 41.6–48.1 | "đánh lái": leans out round the door · "ngã": the bike goes down on its left side, the rider lets go and lies on hip, shoulder and forearm, both slide to a stop · "một chiếc xe khác": the car behind has braked hard and stopped short of him, both in view. "Minh hoạ" |
| blind1 | 48.5–55.1 | cabin, roof lifted off · "mở cửa": ✕ left hand to the lever, face stays forward |
| blind2 | 55.5–61.6 | "gương": real mirror picture · "xe máy": from above, mirror field yellow · "nằm đúng trong vùng khuất": red area, label |
| reach1 | 62.0–68.0 | same camera as blind1 · "mở cửa": ✓ right hand across to the lever |
| reach2 | 68.4–74.5 | "với tay", "vai và đầu": body turns · "nhìn vào gương": eyes on the mirror · "nhìn thẳng ra phía sau": head turns right back |
| reach3 | 74.9–78.9 | rider comes at the camera, driver in the window holds the door closed · "đi qua": he passes |
| reach4 | 79.3–84.6 | "mở hé": 12° · "nhìn lại": looks back again · "mở rộng": 60° · "bước xuống": left foot out |
| pass1 | 84.9–88.9 | rear seat · "như vậy": far hand on the rear lever, face to the back |
| rider1, rider2 | 89.2–97.9 | "giảm tốc" · "cách xa": green gap · "hơn một mét": > 1 m · cut to the front of the car: ring on the driver at the wheel, the rider comes up behind and moves further out |
| end | 98.3–107.6 | close on the driver, far hand, looks back · "hai giây": the camera draws back · "giữ lại cả một mạng người": the rider passes 1.2 m from the car, door shut · then the door opens, wide only after the second look |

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

Render in 6 parts cut on shot boundaries (frames 0, 371, 1242, 1759, 2373, 2943, 3228), one `HOME` per part, then join:
```bash
export PRODUCER_HEADLESS_SHELL_PATH=<wrapper that sets CHROMIUM_WEBGL_RENDERER=swiftshader-llvm-fast>
npx hyperframes@0.10.9 render --workers 1 --quality high --start A/30 --end B/30 --output seg/sN.mp4
ffmpeg -f concat -safe 0 -i seg/list.txt -i audio.wav -map 0:v -map 1:a -vf "setpts=N/30/TB" -fps_mode passthrough -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/upload.mp4
# the whole film was rendered again after REVIEW1 (shadow area and wheel grip touch every shot), 11 parts on shot boundaries
# phone-720.mp4: scale=720:-2, crf 25, audio copied
```
