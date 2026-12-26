# Ống vận chuyển trong bệnh viện (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 121.8 s, Vietnamese narration (final voice, 17 lines in `voice.json`). Facts and sources: `research.md`. Post: `facebook.md`.

## Scenes (one per narration line; two cuts only, at 13.5 s and 47.2 s)
| time (s) | title | picture |
|---|---|---|
| 0–6 | Mẫu máu cần gấp | nurse with the vial → pull out to both buildings, route ward → laboratory lights up |
| 6–13.5 | Gửi bằng đường ống | vial into the carrier, lid, station bay, door, keypad, the carrier leaves |
| 13.5–24.4 | Chiếc hộp / Vòng đệm ôm sát ống | foam insert lifts out, vials and paper drop in; carrier slides into the cut tube, rings touch the wall |
| 24.4–47.2 | Cái gì đẩy hộp chạy? / Quạt thổi / Quạt hút | cut tube, two pressure gauges, side-channel blower, 4-way valve; straw and paper ball; the valve turns, suction |
| 47.2–75.8 | Đi theo chiếc hộp / Khúc cua / Bộ chuyển hướng / Đệm khí | one unbroken move: station → riser → ceiling → bend → past the diverter, stop, S-tube turns, air reverses → bridge → laboratory, air cushion, soft landing |
| 75.8–90.9 | Nhiều phòng cùng gửi / Mỗi tuyến một quạt | three carriers appear on their words; three coloured lines run in parallel |
| 90.9–98.2 | Chung tuyến: xếp hàng | the urgent red carrier goes, the ward's carrier waits in its station |
| 98.2–103.8 | Trạm trung chuyển | line 2 → waiting place on the bridge → line 1 |
| 103.8–121.8 | Cảm biến theo dõi hộp / end card from 117 s | sensors flash as carriers pass; whole hospital; 3 points |

## Files
- `ot-lines.js` (from `voice.json` by `tools/mklines.py`), `ot-time.js`: shared clock. Pipe paths, one path function per station, schedule `TRIPS`, diverter/valve angles, camera takes.
- `models.js`: carrier, station, blower + valve, diverter, staff, furniture. `world.js`: the WebGL world. `index.html`: SVG text.
- `tools/simcheck.mjs`: proof of schedule and geometry. `tools/layoutcheck.mjs`: text and safe areas. `tools/audio.mjs`, `tools/master.sh`: sound.

## Commands
```bash
bash tools/master.sh                 # sfx/*.mp3 → mix → audio.wav (−15 LUFS); missing effects are listed and skipped
node tools/simcheck.mjs && node tools/layoutcheck.mjs 0.05
npx hyperframes@0.10.9 check
npx hyperframes@0.10.9 render --output renders/final.mp4
```
`node_modules` must be a real copy (gsap, three 0.170.0), not a symlink. `audio.wav` and `voice/voice.wav` are git-ignored.

## Sound effects needed (real recordings, mono is fine; put as `sfx/<name>.mp3`)
| file | length | start times (s) | content |
|---|---|---|---|
| `sfx/ambience.mp3` | 20 s (loop) | 0.0–13.5, 47.2–51.2, 68.7–76.2, 75.8–121.8 | busy hospital ward room tone: distant soft voices without words, faint monitor beeps, trolley wheels far away; no music |
| `sfx/latch.mp3` | 1.5 s | 9.8, 19.0 | plastic screw or swivel lid of a hard plastic container closing with a firm click |
| `sfx/door.mp3` | 1.5 s | 10.9, 73.7 | small plastic sliding door of a machine closing, soft clack |
| `sfx/keypad.mp3` | 1 s | 11.3 | two short button presses on a medical device keypad with quiet beeps |
| `sfx/launch.mp3` | 2 s | 11.9, 49.5, 64.0, 86.2, 86.4, 86.6, 93.2, 96.2, 101.9, 107.2, 114.4, 113.5, 114.3 | pneumatic tube carrier sucked away: sudden air whoosh with a dull thump at the start, rising then fading |
| `sfx/slide.mp3` | 1.5 s | 20.6 | felt-ringed plastic cylinder pushed into a plastic pipe, soft rubbing |
| `sfx/blower.mp3` | 8 s (loop) | 31.3–47.1, 58.2–64.6, 85.3–87.5 | industrial side channel vacuum blower running steadily, deep hum with airy whine, close |
| `sfx/valve.mp3` | 1.5 s | 41.6, 63.0 | motorised air damper valve turning over: short electric motor and a solid metal clunk, air flow changing |
| `sfx/rattle.mp3` | 6 s (loop) | 49.9–59.7, 64.0–67.4, 67.4–73.0, 86.3–89.0, 89.7–92.6, 86.5–89.1, 89.8–92.2, 86.7–89.6, 90.4–92.6, 93.3–95.8, 96.5–99.1, 96.3–98.4, 99.2–100.3, 102.1–103.3, 104.0–106.4, 107.3–109.1, 109.9–112.5, 105.0–107.7, 108.4–111.1, 105.4–107.9, 108.7–111.8, 114.6–117.1, 117.8–121.8, 113.7–117.1, 117.9–121.1, 114.4–117.8, 118.6–121.2 | plastic carrier travelling fast inside a plastic pneumatic pipe, hollow rumble with light rattling, passing |
| `sfx/divert.mp3` | 2 s | 62.7 | small geared electric motor turning a mechanism for one second, then a metal clunk as it locks |
| `sfx/blow.mp3` | 2 s | 38.1 | person blowing through a drinking straw, airy breath |
| `sfx/cushion.mp3` | 3.5 s | 68.5 | air being squeezed out softly: long gentle pneumatic hiss that fades away |
| `sfx/land.mp3` | 1.5 s | 73.5, 99.7, 106.9, 113.0 | plastic container set down softly on a rubber pad, dull soft thud with a tiny air puff |
| `sfx/sensor.mp3` | 0.6 s | 104.1, 105.3, 109.3 | very quiet short soft electronic blip of a sensor |

Illustrative (marked on screen): slow motion up to 64 s, faster-than-real carriers from 76 s, building and network layout.
