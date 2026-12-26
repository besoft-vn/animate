# REVIEW 1 — Ống vận chuyển trong bệnh viện (renders/upload.mp4, 121.8 s)

**Verdict: FIX** — 3 MUST, 8 SHOULD. All MUST items are in the studio part, 24.5–39.7 s (segment 1). The rest of the film is sound; the "many rooms at once" request is met.

Method: a frame every 0.5 s at 480 px wide, every 2–6 frames around most cuts, launches, the diverter and fast moves, selected frames at 1080 px, plus a frame-difference scan of all 3,654 frames. Numbers marked (code) were computed from `ot-time.js`. I cannot listen: every audio statement is a measurement.

## MUST
**M1. 32.0–37.2 s — the box does not visibly move while the voice says it is pushed.** Voice: "…nên chiếc hộp bị đẩy đi" 35.80–37.3. The carrier stands still from about 32 to 36 s and has moved only 0.18 m (less than half its own 0.40 m length) when the picture cuts to the straw at 37.20 (code: x 7.700 → 7.517). The camera pans the same way, so on screen it looks parked. This is the key sentence of the film, and the push happens behind the cut.
Fix: start `sPush` at about 35.4 s (now `T.go − 0.9`), ≥ 0.3 m/s, so it travels at least 1.3 box lengths before the cut; hold the camera still from 35 s with free tube on the left. The straw cut can stay on "giống như".

**M2. 25.6–27.5 s — the pressure gauge contradicts the picture.** The gauge first stands under the white (low pressure) air IN FRONT of the box, yet its needle is already deep in the orange zone; it stays there while the box passes over it. It tells the viewer that the front is the high-pressure side.
Fix: gauge 0 (x = 6.42) reads the middle until the rear ring has passed it (about 27.6 s), then swings to orange: in `world.js` choose L or R pressure from `carX(t)` against the gauge position.
Same passage: the orange air is on the left and the box runs right until 31 s; then the orange side swaps to the right and the box goes left, without explanation. With M1 fixed the second push reads clearly; making the 25–31 s air paler/neutral would remove the contradiction entirely (optional).

**M3. 37.2–39.7 s — broken face filling the screen.** The far eyebrow floats in the air beside the head, the far eye sticks out of the profile, the iris spills outside the eye, and the jaw edge is jagged where it meets the neck. At this size it fails "people must look like people".
Fix: hide the far eye, lash and brow for this shot and frame closer on mouth, straw and pellet (nose to chin, eyes out of frame); smooth the jaw/neck join. No new model needed.

## SHOULD
**S1. 100.2–101.65 s — the followed box is out of the picture for about 1.5 s** while the voice says "thì chạy tới trạm trung chuyển". The camera pans over empty pipes and waits at the bridge; the diverter also turns off screen. Fix: hold box + diverter until the start at 100.80, then ride with the box (`RD` key on `qW`) to the bridge. Keep the box in frame at 103.25–103.65 too.
**S2. 59.35–64.2 s — box out of frame for almost 5 s.** The subtitle says "Hút lên, dừng, rồi đẩy…", but the stop is never seen, so the viewer cannot tell why the box passed the diverter before it turned. Fix: frame about 1 m further left/wider so the parked box is visible at the edge while the tube turns.
**S3. 83.0–83.9 s — another line's box in the wrong row.** In the bottom row (Phòng mổ, orange) a yellow glow and trail rises through floor and wall. It breaks the colour code just when the viewer learns it. Fix: per row, draw glow and trail only for that row's own carrier while it is travelling. (Both boxes in the shared lab at 89–90 s are correct.)
**S4. 103.9–110.1 s — yellow changes meaning without a label.** Yellow was "Cấp cứu → Xét nghiệm"; now an unlabelled yellow box leaves the laboratory and arrives at "Khoa nội". The schedule is right, the viewer is not told. Fix: show the same tag "Xét nghiệm → Khoa nội" during the ride, or use an unused colour.
**S5. 10.83–11.3 s — "bấm số phòng": the finger only presses the green bar**, never a number key. Fix: first press on a number key ("bấm số"), second on the green bar; the two beeps at 10.86 and 11.12 already exist.
**S6. 74.3–75.2, 79.8–80.3 s — white-coat shoulder** is a ball standing out of the sleeve with a jagged seam, like a doll joint. Fix: smaller shoulder ball/blend into the sleeve for the coat model.
**S7. Sound effects close to or above the voice (measured, 300–4,000 Hz, voice against everything else).** 64.2–65.0 "thẳng tới phòng xét": about 0, −3, 0, −7 dB; 82.12 "thì": −8 dB (three launches together); 55.4–59.4 whole line only about 6 dB median, "khúc" and "bị" below 0. Other lines: 8–20 dB median. Fix: lower rattle/launch by 6–8 dB at 55.3–59.5, 63.7–66.8 and 82.1–82.4 (or duck effects under the voice), then re-measure ≥ 8 dB.
**S8. Subtitles, cue 21** ("mạnh.") lasts 0.175 s: unreadable. Cues 2 and 6 last 0.85 and 0.67 s. Fix: rebalance the splits, e.g. "…đáp xuống / nhẹ nhàng, để ống máu không bị xóc mạnh."; minimum about 1 s.

## NIT
- 111.17–111.65: all sensor rings sparkle white on the wide shot, then fade. About 0.5 s, reads as glitter; start with them faded.
- 110.2: fingertips go through the station housing for about 3 frames.
- 22.7–24.7: some air dots are drawn over the yellow cap.
- 43.3–43.7: the "van đổi hướng" leader runs across the frame to a valve that is leaving.
- 5.5–6.5: the yellow route runs over the first letter of "NHÀ THUỐC".

## Builder's weak points
| point | judgement |
|---|---|
| empty floor/wall, bottom row 85–87 s | accept: below y 1500, blower is clear |
| glow through slabs 83–97 s | own box: accept, it helps to follow; other line's box: S3 |
| pillars 64.9–65.2, 101–103.4 s | accept: 0.1–0.3 s, natural parallax; the missing box is the real problem (S1) |
| labels fading late 2.3, 103.4 s | NIT: fade when the target leaves the frame |
| same pose 77.5–81.6 s | accept: reads as "the same action in three rooms"; clothes, colour, load and label differ |
| angular face 38–39.7 s | must fix (M3) |

## Line by line
| line | picture |
|---|---|
| hook1, hook2 | matches; route to the laboratory lights up; S5 |
| carrier, seal | matches: foam, tubes, paper; rings touch the tube wall, air held in front |
| why | matches, gauge wrong (M2) |
| push | blower, valve and orange air correct; push not seen (M1); straw idea good, face M3 |
| suck | matches: valve turns, thin blue air, gauge to the blue side, box pulled back |
| launch, bend | matches; ≈ 6 m/s marked as the real speed; long box in the wide bend is clear |
| divert | tube empty while it turns 62.7–63.6, meets the green port, box passes after; S2 |
| brake | matches: push fades, dense air in front, slows, soft landing, box taken out |
| many, zones | matches: three senders, three simultaneous departures, own blower per row on "quạt riêng", three deliveries |
| queue | matches: urgent red box first, other waits on red, leaves on green only after the landing |
| transfer | bridge, colour change of the pipe and restart correct; S1 |
| track | sensors light up in turn, map dots agree with the boxes; S4 |
| end | matches; card 117.0–121.8 (4.8 s) |

Colours 77–111 s: yellow Cấp cứu → Xét nghiệm ✓; pink Nhà thuốc → Hồi sức ✓ (again at 109); orange Phòng mổ → Xét nghiệm ✓; red Khoa nội → Xét nghiệm ✓; lime Cấp cứu → trạm trung chuyển → Phòng mổ ✓; second yellow Xét nghiệm → Khoa nội ✓ but unlabelled. A first-time viewer can follow it except S1, S3, S4.

## Checks passed
- 1080×1920, 30 fps, 3,654 frames. No isolated flash frame found; all 15 hard cuts at the listed times.
- On-screen Vietnamese: no spelling or accent error found; smallest text 30 px; no important text below y 1500 or in the right-hand strip of the lower half.
- Loudness −14.9 LUFS, true peak −2.4 dBTP. No silence ≥ 0.5 s at −40 dB.
- One-shot sounds: measured onset within 0.03 s of the scheduled event for lid, door, keys, launches, valve and landings, and the landing frames agree. Soft hisses (38.14, 69.62) have no sharp onset to measure.
- SRT text equals voice.json; lines ≤ 42 characters. FB post: 338 characters, 5 hashtags. No false narration line found.
