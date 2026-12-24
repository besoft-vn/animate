# Vượt xe ở chỗ khuất (3D, HyperFrames + Three.js)

Vertical 1080×1920, 30 fps, 79 s, no narration. Channel: "Vạn vật vận hành như thế nào".
A rider on a motorbike behind a slow small truck: overtaking in a blind curve (crash, freeze at contact) and up a humped bridge
(near miss), then the right way (solid line: wait; dashed line + long clear view: signal, mirror, horn, pass quickly, return).
Sources and numbers: `research.md`. Facebook text: `facebook.md`.

## Scenes
| # | time (s) | title / subtitle | key content | camera |
|---|---|---|---|---|
| 1 | 0–7 | Vượt hay chờ? / Xe tải chậm, phía trước là khúc cua | label "xe tải nhỏ"; rider 6 m behind the truck, impatient double horn, peeks left | one take: low front-left → side-on → behind → over the shoulder → rider's eye |
| 2 | 7–18 | Bạn thấy được bao xa? / Xe tải và vách đồi che tầm nhìn | slow motion ×0,05; yellow sight fan from his eye (blocked by hillside + truck); "≈ 60 m tầm nhìn làn ngược chiều"; red ghost + "ô tô bị che khuất" | same take: cranes up from his eye to a high three-quarter view of the bend |
| 3 | 18–27,5 | Vượt ở khúc cua / Ô tô hiện ra khi đã quá gần → ✕ Không kịp tránh | car appears at "≈ 55 m" ≈ 2,2 s before contact; both brake; contact at 21,4 s, white flash, red ring, freeze; "100 km/h · 50 + 50 · ≈ 28 m mỗi giây", "≈ 55 m: chỉ ≈ 2 giây để tránh" | same take: swoops down behind him into a low chase, then pushes in over the frozen contact |
| 4 | 27,5–45 | Lên dốc cầu / Đỉnh dốc che xe ngược chiều → ✕ Suýt đâm trực diện | humped river bridge (6 % ramps, Rv 300 m); yellow sight line grazing the crest + red hidden zone; "≈ 65 m nhìn qua đỉnh dốc"; red ghost car "ô tô khuất sau dốc"; he pulls out, the car pops over at 64 m, horn + skid, he ducks back | behind → three-quarter rear telephoto → rises → drops in behind → low on his right |
| 5 | 45–53 | Vạch liền: chưa vượt / Giữ khoảng cách, chờ hết đoạn khuất | yellow strip "≈ 20 m cách đuôi xe tải"; label "vạch liền vàng" | high behind, descending |
| 6 | 53–73 | Thấy xa mới vượt / Vạch đứt, đường thẳng, thoáng | DP.133 sign, line turns dashed; oncoming car passes; green 350 m strip "Cần thấy ≈ 350 m"; ✓ checklist (vạch đứt / không xe tới / xi nhan + gương / vượt nhanh, về làn) | behind → over the shoulder → low chase past the truck → swings out ahead-left → front |
| 7 | 73–79 | End card: Khuất tầm nhìn: đừng vượt. | ✓ Khúc cua, đỉnh dốc: không vượt · ✓ Vạch liền: không lấn làn · ✓ Vượt khi thấy xa, đường thoáng; footnote "Tốc độ, khoảng cách: minh hoạ, ≈ · Luật TTATGTĐB 2024, Điều 14" | front, slow drift |

## Files
- `vx-time.js`: the shared clock. Road geometry (curve A, bridge B), the three runs (vehicle motion integrated from accelerations),
  sight-line computations (VIS1, SIGHT2, SIGHTB, VIS2), camera takes (Hermite splines in the bike frame), and the event table `T`.
  Picture, overlay, sound and layout check all read this file.
- `models.js`: rider, motorbike, small truck, sedan, roads/markings, signs, hillside, bridge, trees (Three.js primitives only; deterministic).
- `index.html`: SVG overlay (titles, labels, hero numbers, flash) + WebGL world (sight fan, strips, crest line/zone, ghost pass).
- `tools/audio.mjs`: mixes `audio-raw.wav` from `sfx/*.f32` (ElevenLabs SFX) + soft music bed. `tools/layoutcheck.mjs`: text/focus safe-area check.
- `sfx/*.mp3`: ElevenLabs sound effects (flow HEchbGAFkk2TI8DcpvVI). `sfx/*.f32` is derived (git-ignored).

## Commands
```bash
# sound
for f in sfx/*.mp3; do ffmpeg -loglevel error -y -i $f -ac 1 -ar 48000 -f f32le ${f%.mp3}.f32; done
node tools/audio.mjs
ffmpeg -y -i audio-raw.wav -af "volume=8.6dB,alimiter=limit=0.89:level=false" audio.wav     # ≈ −15,5 LUFS
# checks
node tools/layoutcheck.mjs 0.05
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 snapshot --at 4,14,21.5,32,37,50,61,70,77
# render (≈ 35 min on 2 workers; run in the background)
npx hyperframes@0.10.9 render --output renders/final.mp4
python3 /home/user/animate/channel/stillcheck.py renders/final.mp4
ffmpeg -i renders/final.mp4 -af ebur128=framelog=quiet -f null -
ffmpeg -i renders/final.mp4 -af silencedetect=n=-40dB:d=1 -f null -
ffmpeg -y -i renders/final.mp4 -c:v libx264 -crf 19 -preset slow -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
```
If a render ever runs past ~2 h, render segments (`--start A --end B --output seg/sN.mp4`), concat with `-c copy` and mux `audio.wav`
(see `../dau-may-tau-hoa-hyperframes/README.md`).

## Camera tools (offline)
Keyframes were placed with a small solver: it finds a camera (pos/target in the bike frame) that puts chosen objects at chosen screen
points at a given time. A projection table catches off-screen moments, and a clip test checks the camera against the truck, car,
rider, ground and hillside. Scripts: `tools/cam-solve.mjs` (solver, JSON spec), `tools/cam-cam.mjs A B step` (projection table), `tools/cam-clip.mjs` (clip test). The keys in `TAKES` are the result.
