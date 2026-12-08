# Review 2: Phanh dầu và ABS (final.mp4, 56.5 s)

Images only. Evidence is in `review2/`:
- full frames: `full_3, 5, 11, 15, 21, 22.2, 24.5, 27.5, 30, 33, 35, 36.5, 41, 44, 48, 50.5, 51.2, 51.6, 54, 56.4`;
- strips and crops: `crop_crash_strip` (31–37 s), `crop_crash_impact_dense`, `crop_crash_contact`, `crop_caliper_strip` (22.5–26 s), `crop_ending_strip` (46–52 s), `crop_abs_steer_dense`, `crop_end_transition`, `crop_finalcard_roads` (52–56.5 s), `crop_end_three`, `crop_pascal_plumbing`, `crop_lever_travel`, `crop_abs_valves`, `crop_abs_dump`, `crop_cuts`, `crop_hook_5`.

## Round 1 issues

| # | Issue | Status | Evidence |
|---|---|---|---|
| 1 | No-ABS crash cannot be read | **Fixed** | Ego car has zero yaw and a straight black skid. There is no ghost car. It stops bumper to bumper with a red impact ring (`crop_crash_contact`). Speed reads 100 → 91 → 78 → 65, then 0 at contact (≈33.4 s). The banner says "xe trượt thẳng, va ≈58 km/h (minh hoạ)". "Hướng lái" points at the dashed path, "Bó cứng" at the front of the ego car and "Đánh lái" at the wheel, so no two leaders share an anchor. A new problem with the path is new issue 4. |
| 2 | Road zooms into the text zone | **Fixed** | The road top stays at y = 710 at 33, 35 and 36.5 s. |
| 3 | Result scene: floating obstacle, road over the box, leader through the chip | **Fixed** | The road is clipped at y = 710 (`full_50.5`). The "dừng sau ≈44 m" chip is at x 120–352, y ≈1044–1094, clear of the "Vẫn lái được" leader (`full_51.2`). |
| 4 | Drive chain lit during braking | **Fixed** (timing is new issue 2) | 46–47 s: orange Động cơ → Ly hợp → Hộp số → Vi sai → Bánh xe. From ≈47.5 s the chain dims and the blue "Phanh + ABS → Bánh xe" lights. "phanh: động năng → nhiệt, xe dừng an toàn" is added. |
| 5 | Final card mini roads contradict the numbers | **Partly fixed** | Roads are wider. There is a ruler with ticks every ≈10 m (≈11 px/m). The teal dashed line sits at ≈43 m and the dotted line at ≈52 m, both to scale. Both obstacles are at ≈35 m. The no-ABS car stops on its obstacle and the ABS car stops beside its obstacle in the other lane. Still wrong: the lines have no labels, and the animation loops (new issues 1 and 3). |
| 6 | Pascal circuit from the booster; two different pressures | **Fixed** | Both circuits leave the master cylinder: FR+RL, and FL+RR. Readout and formula both say ≈62 bar (`full_15`). A new crossing problem is new issue 5. |
| 7 | Lever travel ratio, datums, rescaling | **Fixed** | Strokes are ≈178 px vs ≈30 px, i.e. ≈5,9 : 1. Both are measured on the top faces against fixed dashed lines. The ≈5 px/mm drawing scale × 20 agrees with "vẽ ×20". "≈0,3 mm" has a leader. The scale is frozen through 17.5–22.5 s (`crop_lever_travel`). |
| 8 | Floating caliper sequence not shown | **Mostly fixed** | Camera is locked: caliper top at y 785 at both 24.5 s and 27.5 s. Order: step 1 caption, inner arrow at ≈24.0 s; step 2, body slides left with a dashed ghost of the start position, and the fluid chamber grows while the piston and inner pad stay put (correct); outer arrow at ≈25.2 s. The yellow arc now opposes the white rotation arrow. Still open: the arc has no label and is clipped by the bottom edge of the frame. |
| 9 | Label overlaps and wrong leader targets | **Mostly fixed** | 11 s: "Đòn bẩy ×4" is left of the pivot; the "Xi lanh chính" leader is anchored at the near end but passes through the yellow booster-output arrow. 25.5–28 s: ≈25 px gap below the card and no zoom. 30 s: "Trống phanh" is on the outer ring from the top right; "Guốc phanh" is on the grey shoe web; the "Má phanh" text touches the right shoe frame. 38–46 s: "Van giảm áp" and "Bình tích áp" are clear of lines. |
| 10 | ABS graphs without legend; hold valve green during dump | **Fixed** | Legend "tốc độ bánh / tốc độ xe / áp suất (đồ thị dưới)" sits above the diagram (y ≈729). During Giảm áp the hold valve is white (closed) and the dump valve is teal with flow to the accumulator (`crop_abs_dump`). |
| 11 | Empty areas | **Partly fixed** | A disc now sits under the U-tube, and the final roads are wider. Still empty: below y ≈1540 in the hook (0–6 s), and below y ≈1620 under the drum (28.5–31 s). |
| 12 | Colour rules | **Fixed** | Heat line is white (`full_27.5`). The hook has no red glow (`crop_hook_5`). Final-card skids are black. |
| 13 | Crash timing vs "tốc độ thật" | **Fixed** | 100 → ≈58 km/h over 35 m takes ≈1.6 s in the model. On screen, braking (≈31.6 s) to impact (≈33.4 s) is ≈1.8 s. |
| 14 | Scene-change cross-fades, late stat cards, title slide | **Fixed** | Hard cut at 31.0 s with no drum residue (`crop_cuts`). The final card arrives at 51.5 s with title and cards together, using a short scale-in instead of a slide. |
| 15 | Notation | **Fixed** | "≈15 lần/giây", "lực ≈×5,9 · hành trình ≈÷5,9 (vẽ ×20)", "(≈×71)". |

## New issues (highest priority first)

1. **55.3–56.5 s: the final card's mini roads loop, and the video ends mid-replay.**
   - At ≈55.3 s both ego cars jump back to the start line and drive again.
   - The last frame (`full_56.4`) shows the ABS car swerving near the bottom and the no-ABS car near the start. The result (stopped beside vs crashed into the obstacle) is not on screen at the end.
   - Fix: play the run once, ending by ≈54 s, then hold the end state (cars stopped, impact ring on) until 56.5 s. Do not loop.

2. **50.6–51.5 s: the purpose and result lines are on screen for about 1 s.**
   - "dừng sau ≈44 m" and "phanh: động năng → nhiệt, xe dừng an toàn" both appear ≈50.6 s, and the scene cuts at 51.5 s. That is too short to read two lines.
   - The car has been stopped since ≈49.8 s.
   - Fix: bring both in when the car stops (≈49.8 s), or extend the scene by about 1 s. Alternatively, move the "phanh: động năng → nhiệt" line into the card row so it reads together with the title.

3. **51.5–56.5 s: the final card's stop lines have no key.**
   - The teal dashed line (≈44 m) and the white dotted line (≈52 m) span both roads with nothing to say what they mean. Text is not allowed below y 1248.
   - The no-ABS car never reaches its dotted line because it hits the 35 m obstacle, so the dotted line reads as noise.
   - Fix:
     - Add tiny line swatches inside the stat cards: a teal dashed swatch beside "≈44 m" and a white dotted swatch beside "≈52 m".
     - Draw the dotted line on the no-ABS road only, and the teal line on the ABS road only.
     - Optionally, add a faint ghost car at 52 m labelled by the swatch.

4. **33.4–37 s: the "Hướng lái" path runs through the obstacle.**
   - The dashed path is redrawn every frame from the moving ego nose to a fixed end point.
   - At 33.0 s the swerve is ahead of the obstacle. By impact, its lower part runs straight up through the obstacle car and the bend is above it (`crop_crash_impact_dense`, `crop_crash_contact`). It reads as "steering through the car".
   - Fix: fix the path in road coordinates. It should leave the lane before the obstacle and pass it in the left lane, the same line the ABS car takes at 47.5–49 s, and scroll with the road.

5. **13–17.5 s: the two Pascal circuits cross with no bridge.**
   - The FR+RL return (horizontal, y ≈1560) crosses the FL+RR riser (x ≈520) at about (520, 1560) as a plain intersection (`crop_pascal_plumbing`).
   - The crossing looks like a joint that merges both circuits, which contradicts "hỏng một mạch, mạch kia vẫn phanh được".
   - Fix: add a pipe hop/bridge at the crossing, or reroute so the circuits don't cross. Optionally tint the two circuits in two blue shades.

6. **24–28.5 s: the "Má phanh" leader ends on the caliper finger, not the pad.**
   - The anchor is at ≈(688, 920) at 24.5 s and ≈(676, 920) at 27.5 s, on the hatched outer leg or backing plate. The brown friction pad is at x ≈610–655.
   - Fix: anchor at ≈(630, 980), on the outer pad's lining.

7. **28.5–31 s: the drum readout and EBD caption contradict each other.**
   - The readout says "≈62 bar · cùng áp suất", and the line says "EBD: chia lực phanh trước – sau". In a hard stop, EBD's job is to *reduce* rear pressure.
   - Fix: change the line to "trống nhỏ hơn → lực phanh sau nhỏ hơn" and keep 62 bar. Or keep EBD but show the rear pressure as "≤62 bar" with "EBD giảm áp sau khi cần".

8. **38–46 s: the closed hold valve looks open.**
   - In Giữ áp and Giảm áp the hold valve's outline turns white, but the blue band runs unbroken through it (`crop_abs_dump`).
   - Fix: break the blue band at the plunger (a dark gap) whenever the valve is closed. Keep it continuous only in Tăng áp.

9. **38–46 s: the wheel-speed trace does not fall with car speed.**
   - The teal wheel-speed wave oscillates about a flat level while the dashed car-speed line slopes down. With ABS, wheel speed should track just below car speed and fall with it.
   - Fix: add the car-speed slope to the wave's baseline.

10. **22.5–28.5 s: the yellow braking-torque arc has no label and is clipped by the frame bottom.**
    - Fix: shorten the arc so it ends above y ≈1880. Either rely on the "mô men phanh" readout and colour-match it (make the readout value yellow, as it already is), or drop the arc during steps 1–2.

11. **24.0–25.2 s: yellow pad-force arrows appear while the readout says 0 N.** This is minor, since it is the contact phase.
    - Fix: draw the arrows as thin outlines until the force is above 0, then grow them with the counter.

12. **11 s: the "Xi lanh chính" leader passes through the large yellow booster-output arrow at ≈(655, 1165).**
    - Fix: shift the leader's anchor about 30 px right, onto the cylinder body past the arrow tip.

13. **33–37 s: the "Vật cản" leader is about 730 px long and crosses the whole road.** After impact, the "Bó cứng" dot sits inside the impact ring.
    - Fix: re-anchor "Vật cản" at the obstacle's rear-right corner and fade the leader once the obstacle is near the ego car. Or move the label down the left column at y ≤ 1248 (x ≤ 780). Anchor "Bó cứng" on the front-left tyre, outside the ring.

14. **Remaining empty areas.**
    - Hook, 0–6 s: below y ≈1540.
    - Drum, 28.5–31 s: below y ≈1620.
    - Fix: lower or scale up the car and the drum by about 10–15 %.

### Checks that pass
- Safe area: every text element checked is within x 120–888 and y 288–1248, and at most x 780 below y 840. The tightest is "Đĩa thông gió", which ends at x ≈779, y 1230. No text appears beside the graphs or roads below y 1248.
- Vietnamese diacritics are correct throughout: Vẫn lái được, Rung bàn đạp, Chốt trượt, Đĩa thông gió, thử nghiệm báo chí, minh hoạ, Vạn vật vận hành như thế nào.
- Pascal pressure is the same everywhere: four equal gauges, and 62 bar in both readout and formula. During the ramp the numbers stay consistent (2 100 N × 5,9 ≈ 12 410 N; ≈54 bar).
- ABS valve states: in Giữ both valves are closed; in Giảm the hold valve is closed and the dump valve is open to the accumulator; in Tăng the hold valve is open (green). The chips step in sync.
- In the ABS result, the steering goes left and then counter-steers right, the car's yaw and lateral path follow it, and the car ends beside the obstacle in the other lane.
- Colours: blue is fluid and pressure; yellow is force and torque; orange is used only for the drive chain; red is used for the locked wheel, the impact and the warning banner. The disc heat glow is a heat tint, which is acceptable.
- Drawings no longer intrude into the text zone above the readout card. Roads are clipped at y 710 and diagrams start ≥ 25 px below the card.
- The coordinator's numbers are consistent: obstacle at 35 m, impact ≈58 km/h (minh hoạ), "thử nghiệm báo chí: ≈43 m (Vios 2021)", ≈44 m with ABS, ≈52 m (minh hoạ) without.

## Verdict

**Fix first, but only a short list.** Of the 15 round 1 issues, 13 are fixed or mostly fixed and 2 are partly fixed (#5 final-card roads, #11 empty areas). The physics now holds up. Issues 1–4 affect how the film ends and whether the crash reads honestly:
- the looping final roads that end mid-replay;
- the 1-second purpose and result lines;
- the final-card lines with no key;
- the steering path drawn through the obstacle.

Each is a small change. Issues 5–8 are quick correctness polish worth doing in the same pass. Issues 9–14 are optional. After issues 1–4, the video can ship.
