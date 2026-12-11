# REVIEW 1: "Cân bằng điện tử ESP và kiểm soát lực kéo TCS" (renders/final.mp4, 66 s)

Independent review, judged only from frames (review1/x_001…x_044 at 540 px, plus full-size frames review1/full_*.png) against channel/HYPERFRAMES.md and research.md. index.html and the README were not read.

## Verdict: **FIX** (two small, targeted fixes. Everything else is shippable.)

The physics is right everywhere I could check:
- **TCS:** FWD car with engine, diff and front axle. The front-left wheel is on mud and is the one braked. The grip arrow on the front-right wheel grows while the mud wheel's arrow stays small, as an open diff should behave. Rear wheels are undriven.
- **Valves:** van cắt goes MỞ → ĐÓNG and van hút goes to MỞ. The suction line runs from the reservoir to the pump inlet, and the pump output joins the wheel line downstream of the closed cut valve. That topology is correct.
- **ESP direction:** the curve turns left and the steering wheel is turned left. The yaw-sensor arrow runs counter-clockwise. The car's nose over-rotates to the left while the tail swings out to the right (the outside).
- **ESP correction:** the brake arrow starts at the right-front corner, which is the outer front, and points backward. The yaw-moment arc runs **clockwise**, which really does counter the counter-clockwise oversteer. A backward force on the right-front corner also gives a clockwise moment, so the arrows agree with each other.
- **Numbers:** they match research.md (30 km/h / 0, 262 / 0 v/ph, ≈22 bar, ≈3×, 60 km/h, ≈28 vs ≈19 °/s, ≈2.200 N·m, 25 lần/giây).
- **Rules:** the catalogue opens and closes the video, the position lines read "TCS · 1/2" and "ESP · 2/2", and the end card holds for about 5 s.

What still needs fixing: the TCS payoff is too short to read, and the ESP scene never makes clear *which* wheel is braked.

## MUST

| Time | Problem | Concrete fix |
|---|---|---|
| 33.0–34.5 s | **The TCS payoff is not readable.** The car pulls away for only ≈1–1.5 s, while three labels fade out over it and the camera zooms out, and then the ESP scene starts. A viewer cannot see in 1 s that the car now moves. "xe: 0 km/h" from scene 2 never gets an answer. (§1: the ending must show "ra kết quả gì"; §1b: hold the before/after ≈2 s.) | Clear the labels first, then hold ≥2.5 s at real speed with the car visibly rolling up and off the mud. The mud wheel stops spraying and the car leaves the frame upward or moves at least one car length. Put back the small line under ≈3× as "xe: 0 → chạy" (or a car-speed readout rising from 0). Take the time from the ESP freeze (39–41.5 s) or from the scene 4b slow part if needed. |
| 49.5–54 s | **The braked wheel is not identified.** The ESP top-view car has no visible wheels and no wheel glows. The title says "Phanh bánh ngoài cua" without "trước", and the label says "phanh 1 bánh". At phone size the blue arrow lies along the whole right side, so viewers could read it as "the outer side" or "the outer rear". The outer front is the key fact of the scene. | (a) Draw the four tyres on this car (or at least the outer-front one) and glow **only the outer-front tyre** blue, the same blue as the TCS caliper, with the arrow starting at that tyre. (b) Change the label "phanh 1 bánh" to **"bánh trước ngoài"**, or the title to "Phanh bánh trước phía ngoài" (25 chars) per research §6. |

## SHOULD

1. **52.5–54 s:** The brake arrow and the clockwise yaw arc stay full size after the car is already lined up with the dashed path. That implies it keeps braking and would over-correct. Shrink or fade both as the car realigns. Optionally show a small "28 → 19 °/s" readout here, since that is the closing of scene 6's gap.
2. **19.5–22.5 s:** Van hút is never shown in its normal **ĐÓNG** state, so its change to MỞ is not visible as a change, while van cắt gets MỞ → ĐÓNG. Show "van hút: ĐÓNG" for about 1 s first, then switch it with the click.
3. **5–13 s:** The spinning wheel itself is hidden under the mud blob, so only the spray tells you it spins. Let the tyre tread or a motion blur on the front-left wheel show through. Nothing shows that the driver is on the gas either ("dù đạp ga"). A small rising rpm needle next to "xe: 0 km/h" would do, kept within ≤3 labels.
4. **56.5–60.5 s:** The "Xe đi đúng đường cua" scene is about 4 s (rule: each idea ≥5 s). The slip-indicator chip is small (≈110 px) in the top-left corner and flashes for only about 2 s (≈58.2–60.3 s). Extend the scene to 5 s, make the chip about 1.5× larger, and start the flashing as the title lands.
5. **26.5–31 s:** The "giảm ga" leader line runs diagonally across the whole engine drawing to the throttle pulley. Move the label closer to the engine, for example just above it, so the line is short and does not cross the engine block.
6. **End card, 61–66 s:** "ESP so hướng xe" is vague for a layperson. Use "ESP kiểm tra hướng xe" (21) or "ESP kiểm tra 25 lần mỗi giây" and leave the hero as "25 lần/giây".
7. **0–5 s:** Each catalogue chip is lit for only about 1.5 s, and the car sits off to the right with empty space on the left. That is fine for a catalogue, but holding the full three-chip state about 1 s longer would help before the cut.
8. **34.5–42 s:** The red no-ESP path exits straight off the outside of the curve, which reads more like the car ploughing off than spinning. Acceptable as is, but bending the ghost path into a spin (the car rotating as it leaves) would match "văng đuôi" better.

## Checks

- **Reels zone:** In the cut-away car of scene 4b (26–33 s), the rear half of the car and the rear wheels extend below y 1500. They are not the focus (dimmed body) and carry no labels or numbers, so this is acceptable. All text is at x 120–~880, and nothing important is at x > 960 in the lower half. Chips on the end card sit at y ≈ 1040–1250. The ESP yaw arc reaches x ≈ 900 at y ≈ 900–1000.
- **Text size:** Titles measure ≈64 px. Subtitles, labels and secondary numbers are ≈32–36 px. Hero numbers are much larger (≈100+ px). Every scene has exactly one subtitle, and there are at most 3 labels per scene.
- **Clipping and overlap:** No clipped text. The only overlaps are fade-out ghosts (labels over the car at 33 s, "bùn trơn" ghost at 7.5 s), which are transitional.
- **Ending:** The catalogue end card is fully on screen from ≈61 s to 66 s (≈5 s ≥ 4 s ✓) and comes back with the three chips "phanh không bó cứng / tăng tốc không quay trơn / vào cua không văng đuôi" ✓.
- **Story flow:** Catalogue → TCS problem → detection → pump/valves → diff → (result) → ESP problem → detection → one-wheel brake → result → catalogue. Every scene adds one new part, except scene 6 (two sensors, an inherently paired comparison, OK).

## Per-scene notes

1. **0–5.5 s · Catalogue "ABS · TCS · ESP" / "Chung một bộ chấp hành"**: Passes the 1-second read. The actuator glows and the chips light in order. "đã xem" links back to the ABS video. Label "bộ chấp hành" ✓.
2. **5.5–13 s · TCS 1/2 "Bánh quay trơn" / "Xe đứng im dù đạp ga"**: Hero 30 km/h in red, xe: 0 km/h. Labels "bùn trơn" and "bánh bám" ✓. Passes the 1-second read on the number. The wheel spin itself is hidden (SHOULD 3). There is no visible ramp, which is fine.
3. **13–19 s · "Trước nhanh, sau đứng" / "ECU so tốc độ bánh trước – sau"**: Clear. Front pulses vs a flat rear trace, then 262 / 0 → "quay trơn!" in red. Labels ECU and cảm biến ✓.
4. **19–26.5 s · "Bơm tự tạo áp suất" / "Không cần đạp phanh"**: The valve states and topology are correct. Hero ≈22 bar sits next to the gauge. Labels van cắt, van hút and bơm (3) ✓. Van hút's starting state is missing (SHOULD 2). The small line "phanh bánh quay trơn" under the hero repeats the next title, which is harmless.
5. **26.5–34.5 s · "Phanh bánh quay trơn" / "Vi sai dồn lực sang bánh bám"**: The physics is correct (FWD, open diff, braked mud wheel, big arrow on the grip wheel, ≈3× held ≈3 s). The payoff is too short (MUST 1).
6. **34.5–42 s · ESP 2/2 "Vào cua: văng đuôi" / "Đường ướt, không có ESP"**: Hero 60 km/h. The freeze ("dừng hình") holds ≈2.5 s at peak slip. Labels hướng lái and đuôi văng ✓. Passes the 1-second read.
7. **42–49 s · "Xe xoay quá nhanh" / "ECU so góc lái với cảm biến xoay"**: The gauge (green to 19, red to 28) plus hero ≈28 °/s with "tay lái muốn ≈19 °/s" reads in 1 s. The wheel is turned left and the yaw arrow is counter-clockwise, both consistent with the curve ✓.
8. **49–56 s · "Phanh bánh ngoài cua" / "Mô men kéo đuôi xe về"**: The direction is correct (outer front, backward force, clockwise moment). The wheel is not identified (MUST 2), and the arrow lingers after realignment (SHOULD 1). Hero ≈2.200 N·m ✓.
9. **56.5–60.5 s · "Xe đi đúng đường cua" / "Đèn nháy: hệ thống đang làm việc"**: Real speed, the car stays on the green dashed path. The slip light is small and flashes briefly (SHOULD 4).
10. **60.5–66 s · End catalogue**: "Cảm biến → ECU → phanh từng bánh", hero 25 lần/giây, three result chips, about 5 s ✓.
