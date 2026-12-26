# Ống vận chuyển trong bệnh viện (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 121.8 s, Vietnamese narration (final voice, 17 lines in `voice.json`). Facts and sources: `research.md`. Post: `facebook.md`.

## Scenes (one per narration line). Cuts (s): 13.50 · 37.20 · 39.74 · 47.18 · 77.50 · 79.14 · 80.36 · 81.58 · 90.86 · 98.78 · 103.83 · 108.04 · 109.08 · 110.10 · 111.14 (`OT.cutsAt`)
| time (s) | title | picture |
|---|---|---|
| 0–6 | Mẫu máu cần gấp | nurse with the vial → pull out to both buildings, route ward → laboratory lights up |
| 6–13.5 | Gửi bằng đường ống | vial into the carrier, lid, station bay, door, key pressed on "bấm", the carrier leaves |
| 13.5–24.4 | Chiếc hộp / Vòng đệm ôm sát ống | foam insert lifts out, vials and paper drop in; carrier slides into the cut tube, felt rings touch the wall, air held back |
| 24.4–47.2 | Cái gì đẩy hộp chạy? / Quạt thổi / Quạt hút | cut tube, two gauges, side-channel blower, 4-way valve; 37.2–39.7 close shot: life-size straw, mouth, paper pellet; the valve turns, suction |
| 47.2–77.5 | Đi theo chiếc hộp / Khúc cua / Bộ chuyển hướng / Đệm khí | one unbroken move: station → riser → ceiling → bend → past the diverter, stop, empty S-tube turns to the green port, air reverses → bridge → laboratory, air cushion, soft landing, carrier taken out |
| 77.5–81.6 | Nhiều phòng cùng gửi | three close shots: emergency (blood, yellow), pharmacy (medicine, pink), theatre (specimen jar, orange) |
| 81.6–90.9 | … / Mỗi tuyến một quạt | three rows: all press together, each row follows its own carrier, its own blower on "quạt riêng", lands at its own station |
| 90.9–98.8 | Chung tuyến: xếp hàng | two rows: urgent red carrier runs; the other waits behind a red light and leaves on green after the urgent one has landed |
| 98.8–103.8 | Trạm trung chuyển | the same waiting carrier (lime) goes line 1 → waiting place on the bridge → line 2 |
| 103.8–108.0 | Cảm biến theo dõi hộp | ride past the sensors, which turn green one by one; monitor map with the same dots |
| 108.0–111.1 | … | deliveries: theatre (lime), intensive care (pink), ward (turquoise, from the laboratory; route tag during the ride) |
| 111.1–121.8 | Ống vận chuyển khí nén | whole hospital; end card from 117 s, 3 points |

## Files
- `ot-lines.js` (from `voice.json` by `tools/mklines.py`), `ot-time.js`: shared clock. Pipe paths, one path function per station, schedule `TRIPS`, diverter/valve angles, camera takes.
- `models.js`: carrier, station, blower + valve, diverter, staff, furniture. `world.js`: the WebGL world. `index.html`: SVG text.
- `tools/simcheck.mjs`: proof of schedule and geometry. `tools/layoutcheck.mjs`: text and safe areas. `tools/audio.mjs`, `tools/master.sh`: sound.

## Commands
```bash
bash tools/master.sh                 # sfx/*.mp3 → mix → audio.wav (−15 LUFS); missing effects are listed and skipped
node tools/simcheck.mjs && node tools/layoutcheck.mjs 0.05
npx hyperframes@0.10.9 check
# bốn đoạn (nối ở khung 1416, 2325 và 3334), mỗi đoạn một HOME riêng vì hyperframes khoá render theo người dùng:
#   HOME=/tmp/…/homeN hyperframes render --start A --end B --output seg/rN.mp4     A–B: 0–47.2, 47.2–77.5, 77.5–111.1333, 111.1333–121.8. Lệnh render phải chạy tách hẳn khỏi shell gọi nó (parent thoát thì render tự huỷ)
for k in 1 2 3 4; do echo "file 'r$k.mp4'"; done > seg/list.txt      # concat demuxer: one segment in memory at a time
ffmpeg -f concat -i seg/list.txt -i audio.wav -map 0:v -map 1:a -vf "setpts=N/30/TB" -fps_mode passthrough -c:v libx264 -preset medium -crf 16 -pix_fmt yuv420p -c:a aac -b:a 192k -movflags +faststart renders/final.mp4
ffmpeg -i renders/final.mp4 -c:v libx264 -preset medium -crf 19 -pix_fmt yuv420p -c:a copy -movflags +faststart renders/upload.mp4
```
`node_modules` must be a real copy (gsap, three 0.170.0), not a symlink. `audio.wav` and `voice/voice.wav` are git-ignored.

Speech first: `tools/audio.mjs` measures every word (300–4,000 Hz) and lowers effects and music around it (aim 14 dB under the voice, at most −20 dB); `STEMS=dir` also writes the voice and rest stems for measuring.

## Sound effects (`sfx/`, all delivered). One-shot sounds: the loudest onset inside the file lands on the event; `tools/audio.mjs` levels each file and prints event against measured peak
| file | events (s) | onset in file (s) | content |
|---|---|---|---|
| `sfx/ambience.mp3` | 0.0–13.5, 47.2–51.2, 68.7–76.2, 77.5–82.7, 90.9–98.8, 108.0–121.8 | loop | busy hospital ward room tone |
| `sfx/latch.mp3` | 9.94, 19.31 | 0.43 | lid of a hard plastic container closing with a firm click |
| `sfx/door.mp3` | 10.86, 74.40, 79.31, 80.46, 81.66, 108.42, 109.60, 110.51 | 0.96 | small plastic sliding door, soft clack |
| `sfx/keypad.mp3` | 10.86, 11.12, 81.88, 92.33 | 0.27 | two short button presses with quiet beeps |
| `sfx/launch.mp3` | 11.93, 49.60, 63.75, 82.15, 82.20, 82.25, 92.60, 98.03, 102.87, 103.84, 113.20, 113.70, 114.30, 86.75, 94.89, 100.80, 107.63 | 0.37 | carrier sucked away: short air thump |
| `sfx/rattle.mp3` (rush) | 11.95, 49.62, 63.77, 82.17, 82.22, 82.27, 92.62, 98.05, 102.89, 103.86, 113.22, 113.72, 114.32, 86.77, 94.91, 100.82, 107.65 | 0 | air rush under every departure (loud middle of rattle.mp3) |
| `sfx/slide.mp3` | 20.61, 10.42 | 0 | felt-ringed cylinder pushed into a plastic pipe |
| `sfx/blower.mp3` | 31.3–37.3, 37.2–39.7, 39.6–47.1, 58.2–64.6, 85.1–87.6 | loop | side channel blower, deep hum with airy whine |
| `sfx/valve.mp3` | 42.38, 63.48, 86.70 | 0.18 | motorised air valve turning over, metal clunk |
| `sfx/rattle.mp3` | 49.9–59.8, 64.0–67.4, 67.4–73.0, 82.2–84.9, 86.8–89.8, 82.3–84.9, 86.9–89.5, 82.3–85.0, 86.9–89.0, 92.7–94.2, 95.0–97.3, 98.1–100.1, 100.9–102.2, 103.0–104.2, 105.0–107.6, 103.9–107.0, 107.7–109.7, 102.0–105.4, 106.2–108.8, 113.3–116.9, 117.6–121.3, 113.8–117.2, 118.0–121.3, 114.4–117.8, 118.6–121.3 | loop | carrier travelling inside a plastic pipe, hollow rumble |
| `sfx/divert.mp3` | 63.60, 85.55 | 1.43 | geared motor for one second, then a metal clunk |
| `sfx/blow.mp3` | 38.14 | 0.41 | person blowing through a drinking straw |
| `sfx/cushion.mp3` | 69.62 | 1.5 | air squeezed out softly, long gentle hiss |
| `sfx/land.mp3` | 73.51, 90.27, 89.94, 89.95, 97.79, 108.06, 109.24, 110.15 | 0.4 | container set down softly on a rubber pad |
| `sfx/sensor.mp3` | 104.19, 104.64, 105.10, 105.55, 106.00 | 0.18 | very quiet short electronic blip |

Illustrative (marked on screen): slow motion up to 64 s, faster-than-real carriers from 76 s, building and network layout.
