# Vượt xe ở chỗ khuất (3D, HyperFrames + Three.js)

Vertical 1080×1920, 30 fps, 76 s, no narration. Channel: "Vạn vật vận hành như thế nào".
A rider on a motorbike behind a slow small truck: overtaking in a blind curve (crash, freeze at contact) and up a humped bridge
(near miss), then the right way (solid line: wait; dashed line + long clear view: signal, mirror, horn, pass quickly, return).
Sources and numbers: `research.md`. Facebook text: `facebook.md`.

## Scenes
| # | time (s) | title / subtitle | key content | camera |
|---|---|---|---|---|
| 1 | 0–7 | Vượt hay chờ? / Xe tải chậm, phía trước là khúc cua | label "xe tải nhỏ"; W.201a + P.125 "cấm vượt" pass on the right (3,2–4,8 s); rider 6 m behind the truck, impatient double horn, peeks left | one take: low front-left → side-on → behind → over the shoulder → into his eye (head/torso fade over ≈ 6 frames, gloved hands stay on the grips) |
| 2 | 7–18 | Bạn thấy được bao xa? / Xe tải và vách đồi che tầm nhìn (pill "chậm lại · minh hoạ") | slow motion ×0,05; yellow sight fan from his eye (hillside + truck); "≈ 60 m tầm nhìn làn ngược chiều"; zoom inset on the hidden car (red ghost sedan with outline) + "ô tô bị che khuất" | same take: out of his eye, crane up to a high three-quarter view of the bend |
| 3 | 18–27,5 | Vượt ở khúc cua / Ô tô hiện ra khi đã quá gần → ✕ Không kịp tránh | car appears at ≈ 55 m ≈ 2,2 s before contact; live "ô tô: còn ≈ N m"; both brake; contact 21,4 s (front wheel on the car's front corner, steer + lean + rider thrown forward, car nose dips), white flash, red ring on the contact, freeze; "≈ 100 km/h · 50 + 50 · ≈ 28 m mỗi giây", "≈ 55 m: chỉ ≈ 2 giây để tránh" | same take: swoops down behind him into a low chase, then orbits (frozen) round his right side to a raised three-quarter view of the impact |
| 4 | 27,5–42 | Lên dốc cầu / Đỉnh dốc che xe ngược chiều → ✕ Suýt đâm trực diện | humped river bridge (6 % ramps, Rv 300 m), P.125 on the ramp; yellow sight line grazing the crest + red hidden zone; "≈ 65 m nhìn qua đỉnh dốc"; zoom inset "ô tô khuất sau dốc"; he pulls out, the car pops over at 64 m, horn + skid, he ducks back | high behind on the ramp → three-quarter rear telephoto → rises → drops in behind → low on his right |
| 5 | 42–50 | Vạch liền: chưa vượt / Giữ khoảng cách, chờ hết đoạn khuất | yellow strip "≈ 20 m cách đuôi xe tải"; label "vạch liền vàng" | high behind, descending |
| 6 | 50–70 | Thấy xa mới vượt / one line at a time: Vạch đứt, đường thẳng, thoáng → ✓ Xi nhan trái, nhìn gương → ✓ Vượt nhanh, xi nhan, về làn | DP.133, line turns dashed; oncoming car passes; green 350 m strip "Cần thấy ≈ 350 m" (≈ 4,3 s) | behind → over the shoulder → low chase past the truck → swings out ahead-left → front |
| 7 | 70–76 | End card: Khuất tầm nhìn: đừng vượt. | 3 ✓ rules; footnote "Tốc độ, khoảng cách: minh hoạ, ≈ · Luật TTATGTĐB 2024, Điều 14" | front, slow drift |

Fix round 1 (REVIEW1.md): the hidden car is ≥ 60 m from the rider whenever it is hidden, so in any shot that also shows the rider it
can only be ≈ 50–70 px long; the ghost is therefore also shown in a zoom inset (`K.inset(t)`: second camera ahead-left of the car,
scissored viewport, ghost on top), ≈ 190–220 px long there.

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
ffmpeg -y -i audio-raw.wav -af "volume=11.6dB,alimiter=limit=0.84:level=false" audio.wav     # ≈ −15,4 LUFS, TP ≈ −1,2 dB
# checks
node tools/layoutcheck.mjs 0.05
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 snapshot --at 0.8,6.6,14,21.3,25,28.5,33.5,37.5,58,64,74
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
rider, ground and hillside. Scripts: `tools/cam-solve.mjs` (solver, JSON spec), `tools/cam-cam.mjs A B step` (projection table), `tools/cam-clip.mjs` (clip test), `tools/cam-size.mjs A B step` (on-screen size of car and bike boxes). The keys in `TAKES` are the result.
