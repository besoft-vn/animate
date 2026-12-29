# Xe trộn bê tông (3D, HyperFrames + Three.js, narrated)

Vertical 1080×1920, 30 fps, 118.6 s, Vietnamese narration (final voice: 16 lines, 115.8 s, `voice.json`). Facts and sources: `research.md`; every spoken claim against them: `claims.md`. Post: `facebook.md`. Subtitles: `subtitles.vi_VN.srt`.

Status: rendered in full 29/12 (118.6 s, 3558 frames): `renders/final.mp4`, `renders/upload.mp4`, `renders/phone-720.mp4`.

Render: `hyperframes render --workers 1 --quality high --start A --end B` in segments cut on shots at frames 0, 170, 438, 700, 1273, 1370, 1679, 1851, 2096, 2225, 3047, 3140, 3242, 3558 (about 35 min with the fast renderer); join with ffmpeg concat and `-vf setpts=N/30/TB -fps_mode passthrough`, crf 15, `audio.wav` as AAC 192k; upload.mp4 = crf 19, phone-720.mp4 = 720 wide crf 25, audio copied.

## Line → picture
| line | time (s) | word → picture |
|---|---|---|
| hook1 | 0.8–5.5 | truck drives through town, drum turns all the time at 3.5 rpm (mixing direction) |
| hook2 | 5.8–14.4 | seen from behind: "miệng bồn luôn mở": the open mouth, blades inside, nothing comes out · "quay ngược lại": drum slows and turns back · "tự trào ra": concrete comes over the lip into the funnel |
| why1 | 14.8–23.1 | glass jar on rollers: "để yên": it stops · "đá … chìm": stones sink · "nước nổi": clear layer on top · "cứng lại": the water disappears, the surface turns pale and matt and cracks |
| why2 | 23.5–28.9 | jar turns 4 rpm; stones run down the wall and come round again, evenly spread |
| cut1 | 29.2–36.4 | "cắt đôi": the near half dissolves · "hai cánh thép dài": both blades light up from the closed end to the mouth |
| screw1 | 36.7–45.5 | half block of wood: "vặn theo một chiều … đi vào": screw goes in (cyan) · "vặn ngược lại … đi ra": comes out (orange) · "hai cánh thép này": drum and held screw together, same hand, wood and concrete both move the same way |
| mix1 | 45.8–55.8 | "đẩy … xuống phía đáy": cyan arrow along the floor · "trượt ngược lên": white arrow back along the surface · "lại bị đẩy xuống": cyan again |
| tilt1 | 56.1–61.5 | truck on the road from the side, drum cut open: "nghiêng": axis and level line, ≈ 12° · "miệng cao hơn đáy": arrow up |
| out1 | 61.9–69.7 | "quay ngược lại": drum stops and turns back, arrow turns orange · "hai cánh xoắn ấy": blades light up · "nâng": orange arrow, concrete climbs over the last blade turn · "tới miệng": it covers the drum floor to the lip, then spills into the funnel (near cheek of the funnel cut away with the near half of the drum) |
| out2 | 70.0–74.0 | funnel → chute → formwork, three workers |
| drive1 | 74.3–79.8 | whole truck · "động cơ": cab turns to glass, engine lit |
| fly1–3 | 80.2–101.4 | ONE camera move, starts in drive1: "động cơ" · "máy bơm" (label) · "ống" oil lit · "mô tơ dầu" (label) · "quay rất nhanh": motor housing turns to glass, shaft spins · "hộp bánh răng": casing dissolves, two planetary stages · from "tốc độ": ≈ 135 vòng as the title (3 s) · "cả chiếc bồn": out along the drum · "phía sau": funnel fades · "hai con lăn" lit (label) |
| rev1 | 101.7–107.9 | "gạt": the worker pulls the lever · cut to the hoses: oil slows, stops, runs back (colours change sides) · then motor, gears and drum together · "chiếc bồn": camera draws back to the drum |
| end | 108.2–114.3 | "một chiều để trộn" · "quay ngược lại để đổ": drum turns back, concrete runs funnel → chute (swung to the side) → formwork · "hai cánh thép xoắn": the near half of the drum fades away, blades lit · 114.3–118.6 closing picture |

Shown slower than real, and said so on screen ("quay chậm để dễ nhìn"): motor and gears. Motor, gears and drum are one gear train, so they always turn round at the same moment; the oil is a little ahead of them.
"minh hoạ": layout of engine and pump, hose colours, speed of the arrows in the oil, blade thickness (×3), jar and its cracks, amount of stones.

## Files
- `tb-lines.js` (from `voice.json` by `tools/mklines.py`), `tb-time.js`: shared clock. `T` word cues, `SHOT` cuts and drum speeds, `fx` everything that fades or lights up, `KEY`/`UT` the one take, geometry, cameras, `focus` main object of each shot.
- `models-base.js`, `models.js`: truck, drum, blades, gearbox, power line, site, people. `index.html`: SVG text + WebGL world.
- `head.js`: worker's head (copied from pieces/mo-cua-o-to-hyperframes/human.js) and the hand closed round the lever knob.
- `tools/simcheck.mjs [--mesh]`: hand of the blades, travel of concrete and screw, gears, oil, rollers, order lever → oil → drum, mudguards (over the top of the tyre, clear of road, tyre, frame and drum), wagon-wheel limits, one camera move. `tools/layoutcheck.mjs`: text, safe areas, main object above y 1500 and left of x 960. `tools/strip.mjs` + `tools/jumpscan.py`: low-resolution strips at full frame rate, search for one-frame jumps. `tools/still.mjs`: stills.
- `tools/audio.mjs`: voice first, effects and music ducked per word. Effects and where they come from: `sfx/REQUEST.md`.

## Commands
```bash
python3 tools/mklines.py && node tools/audio.mjs
(cd ../.. && python3 channel/make-srt.py pieces/xe-tron-be-tong-hyperframes) && python3 tools/srt-breaks.py   # hand-set subtitle breaks
node tools/simcheck.mjs --mesh && node tools/layoutcheck.mjs 0.1
node tools/strip.mjs /tmp/a.mp4 74 102 && python3 tools/jumpscan.py /tmp/a.mp4
npx hyperframes@0.10.9 check
```
