# REVIEW 1: "Nguyên lý hệ thống phanh ABS" (renders/final.mp4, 63 s)

The reviewer worked only from the frames (review1/x_*.png, plus full-size frames in review1/full_*.png) and checked them against HYPERFRAMES.md §1b/§2 and research.md §3–4. Index.html and the README were not read.

## Verdict: **FIX**

The story order is right: outside, then the locked wheel, then the sensor, then the actuator one part at a time, then the cycle, then outside again. The facts are mostly right too: the holding valve is normally open, the release valve normally closed, the accumulator fills, the pump returns fluid to the master side between the master cylinder and the holding valve, and the "≈15 lần/giây", "10–20 %" and "≈44 m" figures all appear. Four problems still block shipping. One is a visual glitch, one is a factual contradiction, one leaves the key mechanism unreadable, and one is a missing ending.

## MUST fix

1. **11–14,5 s: the locked car drives *through* the stopped car.** From about 11 s the locked car overlaps the hazard-light car by half a car length and stays merged with it for about 3,5 s. The red slip rings, the red arrow and the dashed "hướng lái" arrow all sit on the overlap, so the frame reads as a rendering glitch instead of "can't steer, slides straight into it."
   *Fix:* stop the locked car's slide just at the obstacle's rear bumper, or show one short impact (a bump plus a red flash) and freeze it there. Keep a visible gap or a contact point; the two car bodies must never overlap. Better still, place the obstacle so the dashed steering curve visibly *would* have cleared it while the red straight path hits it.

2. **18–21 s (sensor scene) contradicts 43–48 s.** The sensor scene labels "≈20 %" in red with "sắp bó cứng!", but the cycle scene shades **10–20 %** green as the target band, and research §3 also gives 10–20 % as the best-grip zone. A viewer sees 20 % called both "danger" and "ideal."
   *Fix:* make the warning value clearly above the band, e.g. "≈30 % → sắp bó cứng!" (the red bar gap must grow to match). Or, at 20 %, say "chạm ngưỡng", and later keep the green band as "10–20 %". The numbers must agree.

3. **24–42 s (actuator steps): you cannot see whether a valve is open or closed.** The open and closed states differ only by the plunger moving about 10 px. The light-blue channel looks continuous through the valve even when it is "đóng" (hold at 26–28 s, and again at 41 s). The release valve at 32,5 s vs 34 s looks the same apart from the dots. The whole idea of the video is "đóng / mở", and it fails the 1-second test: the viewer knows *which* valve to look at (the highlight box works) but not *what state* it is in.
   *Fix:* draw the closed state as a solid gate that cuts the channel, with the channel colour broken on the downstream side. Draw the open state as a clear gap with flow dots passing through. Put a short state word in the existing label, e.g. "van giữ áp: ĐÓNG" (red) and "van giảm áp: MỞ" (green). That uses no extra labels. In the hold step, colour the upstream line (master side) brighter or thicker than the downstream line, so that "pedal pressure rises, caliper pressure stays" is visible as well as written in the subtitle.

4. **56–63 s: there is no ending card, and the final state is unreadable.** After "≈44 m" fades (about 57 s), the camera keeps zooming out. The car shrinks to about 30 px and the last 5 s show only an empty road under the same scene title. The rules ask for an ending that says what the system is for and what it achieves, a one-sentence card, and a readable hold of at least 4 s.
   *Fix:* stop the zoom at about 57 s with the car large enough to read: the stopped ABS car beside the obstacle, its curved tyre marks, and the 44 m bracket. Hold it still, apart from small idle motion such as hazard-light blinks. Over that, show a one-line takeaway card for at least 4 s, e.g. **"ABS: bánh không bó cứng → vừa phanh vừa lái được"**. Optionally add a tiny line linking back to the earlier parts ("cảm biến → ECU → van").

## SHOULD

- **43–48 s, cycle graph:** the title still says "Bước 3: tăng áp" while the graph shows the whole repeating cycle. Rename it to something like "Lặp lại ≈15 lần/giây", and mark the first sawtooth with small G / X / T (giữ / giảm / tăng) ticks so the curve maps to the three steps just shown. The slip bar and the graph are two visuals; consider making the slip bar smaller or merging it in as a dot on the graph.
- **18–21 s, ECU card:** the "car speed" and "wheel speed" bars are told apart only by icons about 25 px tall, and a 13 % or 20 % gap in bar length is hard to read on a phone. Add the words "xe" / "bánh" (≥30 px) or make the icons bigger, and make the gap more obvious (dashed outline already started).
- **Ending distance:** "≈44 m quãng phanh" should say "từ 100 km/h" (the speed was shown only 50 s earlier). Research marks the locked-wheel distance as illustrative only, so it is right not to show it as a hard comparison.
- **Car scale in the outside shots (0–7,5 s, 48–57 s):** the car is about 60×150 px at full size, and the swerve is one lane width (about 90 px) lasting about 1,5 s, so it is easy to miss. Zoom in about 1,5× during the swerve, or slow it slightly with the "chậm lại" chip.
- **Reels zone:** once the ABS car has passed it, the obstacle car drifts down to about y 1500–1700 (around 4–5 s, and again around 51–53 s, when it re-enters at the bottom). It is no longer the focus by then, but move the whole road scene up by about 150 px so both cars stay above y 1500.
- **Opening hook (0–7,5 s):** nothing shows that this is *hard braking* before the swerve. Add a brake-light flash or short skid marks at the moment of braking (the marks appear only after the swerve).
- **ECU card right edge:** at about x 890 it sits right on the 888 text limit. Move it about 10 px left.
- **15 s scene change:** one frame is almost black with a dim wheel and no title. That is acceptable if it lasts under 0,5 s; check that the fade is short.

## Per-scene notes

| Time | Scene | 1-s test | Notes |
|---|---|---|---|
| 0–7,5 | Hook: "Phanh gấp, sao vẫn lái được?", 100 km/h, car swerves round a stopped car | Mostly OK: big "100 km/h", one car | Title is 2 lines, large and readable, with one subtitle. The car is small; see SHOULD. |
| 7,5–15 | "Bó cứng → mất lái": 880 → 0 v/ph, "hướng lái" vs "xe trượt thẳng" | Good until the overlap | The physics is right (steering input but a straight path, wheel at 0 rpm while the car still moves). 2 labels plus one hero number. **MUST 1:** cars overlap from 11 s. |
| 15–22,5 | "Cảm biến báo sắp bó": tone ring, sensor, ECU card, pulse train slowing, ≈13 % → ≈20 % | Good: wheel plus hero % | Clean, 2 labels. The pulse frequency drops as the wheel slows, which is a nice touch. **MUST 2** (20 % contradiction); the ECU bars are small. |
| 22,5–30 | "Bước 1: giữ áp": master cylinder, holding valve, gauge, caliper | Know where, not what | Normal flow is shown first (dotted), then hold. The pedal arrow grows while the gauge stays still, which is a good idea. **MUST 3:** the closed state is invisible. |
| 30–36 | "Bước 2: giảm áp": release valve and accumulator, then the pump | Good focus | The gauge drops, the wheel spins up (green arc), the accumulator spring compresses, and the pump returns fluid to the master side. All correct. One new part at a time is done well. The valve state is again unclear (MUST 3). |
| 36–42 | "Bước 3: tăng áp": holding valve reopens, gauge rises | OK | Correct: holding valve open, release valve closed, then it alternates back to hold at about 41 s. |
| 42–48 | Pressure sawtooth plus slip bar, "nhanh dần" → "tốc độ thật", "≈15 lần/giây" | OK | The hero number is big and the "10–20 %" band is clear. The title is wrong for the content and there are no phase marks (SHOULD). |
| 48–63 | "Có ABS: nhả – nhấp phanh → vẫn lái được", swerve, ≈44 m | Weak: small car | It returns outside as the rules ask, and the ≈44 m bracket is clear at 54–57 s. **MUST 4:** no ending card, and the endless zoom-out leaves a tiny car. |

Text sizes look compliant (titles about 64–72 px, subtitles and labels ≥30 px at 1080 width). The title, subtitle and chip block keeps to x 120–880 in every scene. No text was found clipped.
