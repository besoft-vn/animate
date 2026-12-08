# Review 1: Phanh dầu và ABS (final.mp4, 56.5 s)

I reviewed images only. Full-resolution frames are in `review1/full_*.png` and crops are in `review1/crop_*.png` (`crop_crash.png`, `crop_lever_travel.png`, `crop_caliper_seq.png`, `crop_46.4_obstacle.png`). I also pulled dense strips around every scene change.

## Issues (highest priority first)

1. **33–38 s: the no-ABS crash cannot be read.**
   - What is wrong:
     - The ego car slides *into* the obstacle and the two sprites overlap (`crop_crash.png`). It does not stop against it.
     - An unexplained translucent car moves along the dashed path at ≈35.3–36 s and again at ≈37.5 s.
     - The ego sprite is drawn yawed about 15–20°, but the readout says "xe đi thẳng".
     - The speed reads **0 km/h from about 34 s**, while the car is still moving toward the obstacle. As a result, no impact is shown.
     - The red leaders for "Bó cứng" and "Mất lái" run in parallel and end on the same point.
   - Fix:
     - Keep the ego car straight with zero yaw and a straight skid line. The front wheels can be turned but the car still goes straight.
     - Show the dashed path the driver wants and label it "hướng lái". Remove the ghost car, or keep it only on that path, faded and labelled.
     - Stop the car on contact, with a small impact mark, and show an impact speed in the readout (e.g. "≈25 km/h lúc va"). The readout should reach 0 only after contact.
     - Point "Bó cứng" at a front wheel and "Mất lái" at the dashed path. They should not share an anchor.

2. **34–38 s: the road zooms up into the text zone.** The camera push-in lifts the road strip to y ≈ 505, behind the subtitle "vô ích", the readout card and the red banner (`full_36.5.png`).
   - Fix: clip the road to y ≥ 710, or zoom around a point lower in the frame.

3. **46.6–46.9 s and 50–51.5 s: problems in the result scene.**
   - What is wrong:
     - The obstacle car enters *above* the road at about x 740, y 480–620, floating beside the "Phanh + ABS" box.
     - At 50.5 s the road top rises to y ≈ 635, so the "Phanh + ABS" box (y 655–707) sits on the road.
     - The "Vẫn lái được" leader runs straight through the "dừng sau ≈44 m" chip.
   - Fix:
     - Mask the road and cars to y ≥ 710.
     - Move the chip so it sits away from the leader, e.g. left of x 300 at y ≈ 1050. Or reroute the leader so it goes around the chip.

4. **46–51.5 s: the drive chain says the wrong thing about the ending.**
   - What is wrong:
     - The orange power-flow chain (Động cơ → Ly hợp → Hộp số → Vi sai → Bánh xe) lights up box by box *while the car is braking*. That suggests the engine is driving the wheels during the stop.
     - Neither this scene nor the final card shows plainly what the brakes are for.
   - Fix:
     - Light the chain first as "lái xe chạy" (engine power reaches the wheel).
     - When braking starts, dim the engine branch and light the blue "Phanh + ABS → Bánh xe" arrow.
     - Add one short line in the card area, e.g. "phanh: động năng → nhiệt, xe dừng an toàn".

5. **52–56.5 s: the final card's mini roads contradict the numbers.**
   - What is wrong:
     - Both ego cars stop at the same height (y ≈ 1720), so 44 m and 52 m look the same.
     - The no-ABS car stops well short of its obstacle, so there is no crash.
     - The ABS car has not yet passed its obstacle.
     - The roads are tiny, which leaves a large empty band at x 345–663.
   - Fix:
     - Widen both strips.
     - Scale where each car stops: the no-ABS car ends on the obstacle and the ABS car ends beside or past it.
     - Add stop ticks "≈44 m" and "≈52 m (minh hoạ)".

6. **13–17.5 s: the Pascal plumbing and readout don't match.**
   - What is wrong:
     - The second diagonal circuit (front-left / rear-right) is drawn coming *out of the booster circle* (the pipe leaves it at about 430, 1097). It should come from the master cylinder.
     - The readout ramps "≈31 → ≈52 bar" while the formula line already says "≈ 62 bar". At 15 s two different pressures are on screen.
   - Fix:
     - Run both circuits from the two master-cylinder ports.
     - Reveal the formula line only when the counter reaches ≈62, or drive the formula's result with the same counter.

7. **19–22.5 s: the travel ratio in the liquid lever is wrong.**
   - What is wrong:
     - The drawn travel ratio is about 4–5, not ≈5,9 (`crop_lever_travel.png`).
     - The datums don't match. The ≈1,8 mm bracket measures from the small piston's *bottom* face; the ≈0,3 mm marker uses the large piston's *top* face.
     - The 0,3 mm marker is only a few pixels tall and collides with its label and the wall.
     - The whole diagram rescales during the scene, so the dashed reference lines move.
   - Fix:
     - Freeze the scale during the scene.
     - Measure both strokes from the same face against fixed dashed lines.
     - Draw the strokes at exactly 5,9 : 1, e.g. 118 px vs 20 px under the stated "vẽ ×10".
     - Move the "≈0,3 mm" label off to the side with a short leader.

8. **22.5–28.5 s: the floating caliper sequence is not shown.**
   - What is wrong:
     - Both yellow pad arrows appear in the same frame (≈24,0 s), as `crop_caliper_seq.png` shows.
     - The slow camera push-in hides any sliding of the body, so the subtitle "càng phanh trượt" is never seen.
     - In the front view of the disc, the white arrow (left side, going up) and the yellow arrow (right side, going up) show *opposite* directions of rotation, and neither is labelled.
   - Fix:
     - Lock the camera for this beat.
     - Animate in order: the piston moves and the inner arrow appears; then the body slides left along the pin against a fixed bracket (add a faint ghost of the start position); then the outer arrow appears.
     - Label the yellow arc "mô men phanh" (opposing rotation), or remove it.

9. **Label overlaps and wrong leader targets.**
   - 11 s:
     - The "Bàn đạp phanh" leader passes through the "Đòn bẩy ×4" text and runs along the pedal arm.
     - The "Xi lanh chính" leader crosses the reservoir.
     - Fix: move "Đòn bẩy ×4" to the left of the pivot, and anchor the "Xi lanh chính" leader at the near end of the cylinder.
   - 25.5–28 s:
     - "Xi lanh công tác" and "Càng phanh" sit flush under the card (≈5 px gap).
     - The zoom pushes the caliper's top edge into the "Xi lanh công tác" text.
     - Fix: start the diagram at y ≥ 760.
   - 30 s:
     - The "Trống phanh" leader runs through the "Má phanh" text.
     - "Guốc phanh" points at the brown lining, which is the má, not the steel shoe.
     - Fix: anchor "Trống phanh" on the outer hatched ring from the top-right, move "Má phanh" lower, and point "Guốc phanh" at the grey shoe web.
   - 38–46 s:
     - "Van giảm áp" sits on top of the blue pipe at y ≈ 800.
     - The dotted sensor wire runs through "Bình tích áp" at y ≈ 1240.
     - Fix: move both labels so they don't touch any lines.

10. **38–46 s: problems in the ABS scene.**
    - What is wrong:
      - The two graphs at the bottom right have no titles or legend, so the viewer cannot tell car speed, wheel speed and pressure apart.
      - During "Giảm áp" (44 s) the hold valve is outlined in **green**, the "Tăng áp" colour. That reads as "open", but the hold valve must be closed during dump.
    - Fix:
      - Add tiny legends above y 1248 (e.g. "tốc độ xe / bánh" and "áp suất"), or a key in the card. Text is not allowed beside the graphs below 1248.
      - Colour the hold valve with the "Giữ áp" (closed) style during both hold and dump. Use green only during reapply.

11. **Empty areas.**
    - What is wrong: large blank areas at:
      - 17.5–22.5 s, y 1400–1920 below the U-tube;
      - 28.5–31 s, below y 1500 under the drum;
      - 6–13 s, below y 1620;
      - the gap between the two mini roads on the final card.
    - Fix: enlarge or lower the diagrams. For example, add the disc/drum wheel and the car outline under the U-tube to show where the 14 200 N goes, or scale the drum up by about 20 %.

12. **Colour rules.**
    - What is wrong:
      - The heat line "ma sát biến động năng thành nhiệt: ≈+70 °C" (27–28.5 s) is set in orange, which is reserved for power flow. The glow on the disc is fine.
      - In the hook (0–6 s), the red glow from the tail and brake lights is used as decoration, but red is reserved for warnings.
      - The skid lines on the final card are red.
    - Fix:
      - Set the heat line in white or the red-orange heat tint.
      - Make the brake lights a dim, desaturated red with no glow ring.
      - Draw the skid marks dark grey.

13. **31.5–34 s: the timing breaks "tốc độ thật".** The counter goes from 100 km/h to 0 in about 2,5 s. Stopping in ≈52 m from 100 km/h takes about 3,7 s, and with an impact the car would still be moving. Fix: retime the counter to match the distance. Or drop "tốc độ thật" from this scene.

14. **Scene changes (minor).**
    - What is wrong:
      - Drawings cross-fade for about 0,3 s, so old diagram text appears faintly under new titles. Examples: the slip-chart text "bám / phanh / lái" under the final card title at about 51,9 s, and drum parts under "Không ABS" at about 31 s.
      - On the final card, the stat cards fade in about 0,3 s after the title, so the card area is empty for a moment.
      - Titles slide about 4 px as they settle.
    - Fix: hard-cut any drawing that contains text, show the final cards on the same frame as the title, and remove the title slide.

15. **Notation.** "~15 lần/giây" uses "~" while every other estimate uses "≈". "lực ×≈5,9" (22 s) and "(×≈71)" read awkwardly. Fix: "≈15 lần/giây", "lực ×5,9 · hành trình ÷5,9 (≈)" or "≈×5,9", and "(≈×71)".

## What works

- Titles and readout cards cut hard at every scene change, and no frame lacks a title. The eyebrow, title, subtitle and readout always sit in the same place.
- Text stays inside the safe area (x 120–888 above y 840, ≤ 780 below) in every frame checked. Vietnamese diacritics are correct throughout.
- The force chain is consistent across scenes: ≈200 → ≈800 → ≈2 400 N, ≈62 bar, ×≈5,9 → ≈14 200 N, and ×≈71 on the final card. The wheel rpm matches the speed: 712 rpm at 81 km/h and 880 rpm at 100 km/h are right for the Vios tyre.
- The colour code mostly holds: blue fluid and pressure that brightens as pressure rises, yellow force arrows, an orange-only drive chain, and red only for the locked wheel and loss of control.
- Locked wheels read as 0 rpm with a red icon. The slip curve (bám vs trượt, with lateral grip falling) is a clear bridge between the no-ABS and ABS scenes, with the 15 % window marked.
- Honesty labels are in place: ≈ on estimates, "minh hoạ" on 52 m, "thử thật Vios: 43,1 m", "quay chậm" / "tốc độ thật" chips, and "vẽ ×10".
- The drum scene correctly shows the wheel cylinder pushing both shoes outward, with return springs and an adjuster. The heat glow on the disc is effective.
- The ABS wiring makes sense: sensor → ECU (dotted) → valves (dashed). The Giữ / Giảm / Tăng áp chips step in sync with the valve highlights, and the pressure trace shows hold → dump → stepped reapply.
- In the ABS result, the steering wheel turns left and then counter-steers, and the car's path follows it. The pedal-pulse label "Rung bàn đạp" is a nice touch.
