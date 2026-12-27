# Xe bơm bê tông (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 119.8 s, Vietnamese narration (final voice: 17 lines, 117.1 s, `voice.json`). Silent version: `../xe-bom-be-tong-hyperframes`. Facts, sources and the "minh hoạ" list: `research.md`. Post: `facebook.md`.

Status: rendered (119.8 s, 3594 frames); `renders/upload.mp4` and `renders/phone-720.mp4` are the files to use (not committed).

## Line → picture
| line | time (s) | word → picture |
|---|---|---|
| hook1 | 0.8–6.9 | "đặc sệt, đá": hopper and grate close up → pull back to the building · "khoảng 27 m": height line and ≈ 27 m |
| hook2 | 7.3–12.1 | "đẩy … lên cao": orange line climbs the pipe from the truck to the hose · "bên trong xe bơm": camera dives to the truck |
| one1 | 12.5–18.6 | "xi lanh", "pít tông" glow (label) · "lùi, hút": piston goes back, fills · "tiến, đẩy": goes forward, pipe flows |
| one2 | 19.0–24.7 | "lùi, hút, không có gì đẩy": pipe stands still, flow graph at zero · "chạy": flows · "dừng": stops |
| two | 25.1–31.2 | "đặt thêm": second cylinder is lowered into place · "đẩy" / "hút" lamps and words · "thay phiên": roles change |
| gap | 31.6–39.8 | "một đường ống": ring + label on the single pipe · "không nối đúng bên": dashed link with "?" · "đẩy ra … rơi": right cylinder pushes, concrete slumps into the hopper, arrow |
| s1 | 40.2–49.0 | "ống cong hình chữ S": tube is drawn in · "một đầu … đường ống": fixed end ring · "đầu kia lắc qua lại": free end lit, swings over and back while the pistons wait |
| s2 | 49.4–57.5 | "đẩy, áp sát, miệng": left pushes with the tube on it, mouth lit · "hở, hút đầy": right opening is free and fills |
| s3 | 57.9–62.8 | "hết lượt, lắc": tube swings to the right · "gần như không ngừng": one long push, no pause under the words |
| oil | 63.2–72.8 | "hai pít tông" lit · "dầu" column lit · "hai xi lanh dầu" outlined · "thanh thép" lit · "pít tông bê tông" lit |
| box | 73.2–77.4 | camera closes in, "hộp nước" lit + label · "rửa, làm mát": water follows the back of the pistons |
| engine | 77.8–83.0 | cab fades · "động cơ" lit · "máy bơm" lit + label · "ép dầu": oil lines light up and run |
| flow1–3 | 83.4–101.5 | ONE camera move: "phễu" hopper opens · "hút vào xi lanh" · "ống chữ S" · "đường ống thép" · "cánh tay" boom, height counter ≈ N m · "khớp" couplings lit · "năm mươi mét" ≈ 50 m · "chảy ra" pour · "vòi mềm" label · "hướng vòi" the worker swings the hose |
| legs | 101.9–109.2 | "vươn xa": the whole boom lights up in the far view · from "vì": folded truck · "dang rộng bốn chân": arms swing out · "chống chắc xuống đất": feet planted, only then the boom rises |
| end | 109.6–115.6 | "thay nhau đẩy", "ống chữ S lắc": cutaway · "leo lên tầng cao": orange line climbs · card 115.4–119.8 |

The take is shown slowed ("chậm lại") through the pump, up to ×2.6 along the boom ("tua nhanh") and at real speed where it pours ("tốc độ thật").

## Files
- `xb-lines.js` (from `voice.json` by `tools/mklines.py`), `xb-time.js`: shared clock. `SH` shots and kinds, `T` word cues, `ST` cued strokes, `M7` speed of the take, geometry, cameras.
- `models-base.js`, `models.js`: machine, site, people. `index.html`: SVG text + WebGL world.
- `tools/simcheck.mjs`: physics, clearances, directions, picture against words. `tools/layoutcheck.mjs`: text and safe areas. `tools/audio.mjs`: voice first, effects and music ducked per word (300–4,000 Hz, aim 12.5 dB; measured: lowest word 10.7 dB, mean 18.6 dB; the background goes down at ≤ 70 dB/s and comes back at ≤ 32 dB/s), −15 LUFS; `STEMS=dir` writes the stems.

## Commands
```bash
python3 tools/mklines.py && node tools/audio.mjs
node tools/simcheck.mjs && node tools/layoutcheck.mjs 0.1
npx hyperframes@0.10.9 check
```
Render in 6 parts cut on frame numbers (one `HOME` per part, 4 at a time), then join:
```bash
export PRODUCER_HEADLESS_SHELL_PATH=<wrapper that sets CHROMIUM_WEBGL_RENDERER=swiftshader-llvm-fast>   # same pixels as the normal renderer on 5 stills, 6-8x faster
npx hyperframes@0.10.9 render --workers 1 --quality high --start A --end B --output seg/sN.mp4
# s1 0-12.3 | s2 12.3-39.966666667 | s3 39.966666667-62.966666667 | s4 62.966666667-83.2 | s5 83.2-101.666666667 | s6 101.666666667-119.8
# frames: 369 + 830 + 690 + 607 + 554 + 544 = 3594
# after review 1 the film was spliced from these parts plus short re-rendered ranges (frames 746-825, 1230-1299, 1875-1904, 2164-2211, 2336-2371, 2430-2495, 2530-2561, 2674-2715); a new full render of the 6 parts gives the same film
ffmpeg -f concat -safe 0 -i seg/list.txt -i audio.wav -map 0:v -map 1:a -vf "setpts=N/30/TB" -fps_mode passthrough -c:v libx264 -preset medium -crf 15 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
# upload.mp4: crf 19, audio copied. phone-720.mp4: scale=720:-2, crf 25, audio copied.
```
High on the boom, in time-lapse, the concrete in the pipe is shown without the stroke pulses so that it keeps pace with the camera (illustrative).

Fading parts (`part()` in `models.js`): depth writing never changes while a part fades, its shadow thins out by dithering, and double-sided materials are drawn in a single pass (two passes flip the shadow bias and the surface jumps when it becomes transparent).

`node_modules` must be a real copy. `audio.wav`, `audio-raw.wav` and `voice/voice.wav` are not committed.
