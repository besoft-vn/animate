# Review 1: vi-sai-hyperframes `final.mp4`

Reviewed from frames only: `f_*.png` every 1.5 s, the contact sheet, and full-resolution grabs `full_{2.5,7,11.5,16,20.5,25,29.5,32.5,35.5,40,44.5,47.5,50.5,53.5}.png` plus `crop_pinion_7.png`, `crop_ring_12.png` and `crop_icons_25.png`.

## Issues (highest priority first)

1. **16.0 s: side gears are drawn outside the case (wrong anatomy).** When the cutaway first appears, the two large bevel gears sit at x≈220–260 and x≈820–860, outside the case flanges. Inside the case, the two spiders mesh with nothing. The side gears only jump inside at about 19 s.
   **Fix:** Draw the side gears inside the case cavity from the first frame of the cutaway, meshing with both spiders, with the half-shafts splined into them. If you want an assembly animation, slide them in before the cutaway is readable, not after.

2. **19–46 s: the bevel gear set doesn't read as four gears.** The spiders and side gears render as a "barrel" or lantern. One spider often becomes a huge flat disc that covers the side gears and the pin (25 s, 28 s, 40 s, 44.5 s). Viewers can't see which teeth mesh with which, so "spiders stationary on the pin" (step 3) and "spiders spin ≈18 vòng/phút" (step 4) can't be seen.
   **Fix:** Use a flat 2D section in the plan view. Show two side gears as left/right cones and two spiders as top/bottom cones, all with their apex at the centre and the pin drawn vertically. Animate the case's rotation with the orange dots and a rotation arrow on the case, not by spinning the 3D gear set. In step 3, keep the spider teeth visibly fixed relative to the pin. In step 4, spin them with a curved arrow.

3. **7–13 s: the pinion's shaft is drawn in the plane of a face-on gear.** Both gears are shown face-on, along their axes, but the input shaft lies horizontally in that same plane and runs into the pinion's teeth (`crop_pinion_7.png`). In this projection the shaft should be a circle at the pinion's hub. The pinion and ring teeth also overlap slightly at the mesh at 7 s.
   **Fix:** Draw the shaft as an end-on circle at the pinion's centre, and carry power in with the dots spiralling or entering at the hub. Alternatively, switch this scene to the same plan view as the cutaway. Move the pinion out by about one tooth depth so the teeth touch without overlapping.

4. **10–13 s: labels cover the parts they name.** The plate behind "Bánh răng chủ động / trên trục thứ cấp" covers the top half of the pinion (`crop_ring_12.png`). The "≈492 N·m" plate cuts off the ring's rotation arrow and teeth. The "Vành răng" plate overlaps the ring's teeth and its leader is almost hidden. The "114 N·m" leader crosses the pinion label.
   **Fix:** Move "Bánh răng chủ động" below or right of the pinion (y≈1330, x ≤780) with a short leader. Move "≈492 N·m" left, clear of the ring's outline (x≤300). Give "Vành răng" a visible leader of at least 40 px to the teeth. Remove the dark label plates or keep them clear of the drawing.

5. **Transitions with no title or labels.** At 14.5 s the frame is blank except for the "quay chậm" pill and an edge-on sliver. At 22.0 s and 35.5–37.0 s the diagrams have no heading. At 40.0 s there's no text, and two cars cross-fade at once: a ghost car on the ring track and a car on the road with ice. Together these add up to about 4–5 s of the 54 s.
   **Fix:** Bring in the next scene's eyebrow and title on the same beat as the visual change, or cut the gaps to at most 0.5 s. At 40 s, hard-cut the bottom vignette, or fade the ring out completely before the road fades in.

6. **7–13 s: empty lower 40 %.** In the final-drive scene, everything below y≈1320 is empty background.
   **Fix:** Move the gear pair down so it is centred at about y 1100, or add the car and road vignette used in the other scenes (a car at 100 km/h with the wheels turning at 880 vòng/phút) at y 1350–1850.

7. **Every readout: the sublabel collides with the icon, and the icon looks like a logo.** The text "chủ động", "vành răng", "bánh trái", "bánh trong" and "bánh bám đường" overlaps the bottom of its circular icon (`crop_icons_25.png`). When the 3-spoke icon stops at 90°/210°/330° it is a Mercedes-Benz star (clear at 25 s, 29.5 s and 44.5 s), which is a bad look in a Toyota Vios video. At 41–46 s the 262 icon changes to a target symbol, which doesn't match the others.
   **Fix:** Move each sublabel to start at the icon's right edge, under the number, or move it down 12 px. Change the icon to a wheel with 5 spokes or a tyre-tread ring, and use the same icon for every value.

8. **25–46 s: label plates overlap the drawing.** The "Bánh răng hành tinh" plate at 25 s and the "Hành tinh tự quay" plate at 32.5 s cover the case and the orange power dots along its bottom. The "+7 % bánh ngoài" plate (32.5 s) and the "quay 2 × vỏ" plate (44.5 s) cover the right side of the case and the side gear. The "Hành tinh tự quay" leader runs diagonally across the left side gear and half-shaft.
   **Fix:** Put these labels in the free band below the case at y≈1250–1290 (x ≤780), or left of the case at x≤240, with leaders that don't cross gears. Remove the dark plates.

9. **41–46 s: power flow is shown going into the stopped wheel.** Orange dots run along the left half-shaft labelled "đứng yên / bánh bám đường". At 0 vòng/phút that wheel receives torque (≈52 N·m) but no power.
   **Fix:** Stop the dots on the left shaft at the side gear. Put a small yellow torque arrow (force colour) with "52 N·m" on that shaft. Keep the orange dots flowing only to the right shaft, the one on ice.

10. **37–40 s: the "no differential" scene still has a differential.** The heading says "Trục liền / không có vi sai", but the case still contains the spider and side gears. Only a red dashed box over the axle shows the solid shaft.
    **Fix:** Fade the gear set out. Draw one continuous solid shaft across the case in a single neutral colour, with red only on the "lết lốp" warning. Keep the teal and blue tint only at the wheel ends.

11. **Colour rules are broken.** The case, ring and pinion are copper-orange in steps 1, 3, 4 and 6, but grey in steps 2 and 5, even though power flows through them in every step. Orange is also used for the 4,31 : 1 ratio and the speed icons, which aren't power flow.
    **Fix:** Draw all metal parts in a neutral grey/steel colour. Use orange only for the moving dots and the power-chain arrows. Make the ratio white or grey. Keep yellow for the force arrows (the mesh arrow, the arrows at the front wheels).

12. **1–4 s hook: the car drives on the centre line, and the leader lines point ahead of the car.** The car sits on the dashed centre line (1.0 s, 4.0 s). At 2.5 s, the "Bánh ngoài 5,4 m" dot sits on the centre line and the "Bánh trong 4,6 m" dot sits on empty road, both ahead of the car where no trail has been drawn yet.
    **Fix:** Move the car's path into the right lane, or remove the centre dashes. Attach each leader's dot to the current end of its own trail, so it moves with the car.

13. **46.5–50 s: the ending doesn't land.** The power-chain row wraps badly: the arrow after "Hộp số" points to nothing, "Truyền lực chính" has no incoming arrow, and the road's outer edge runs through the second-row boxes. The callout "Vi sai / chia đều 2 bánh" contradicts the point of a cornering shot, which is that the wheels turn at different speeds. "lốp không mòn" overclaims; tyres still wear. There are no numbers to show the result, and the scene is only about 3.5 s before it fades.
    **Fix:** Lay the chain out in one row, or as a 3 + 3 layout with an arrow that bends from the end of row 1 to the start of row 2. Move the road down so it clears the chain (start the road at y≥760). Change the callout to "Vi sai / 163 ↔ 189 vòng/phút". Change the title to "Vào cua êm, lốp không bị lết". Hold the scene for at least 5 s. Optionally write "Ly hợp" instead of "Li hợp" (the more common spelling).

14. **Wheel naming changes between scenes.** The readouts use "bánh trái / bánh phải" at 23–28 s and 37–40 s, but "bánh trong / bánh ngoài" at 29–35 s. At 32.5 s the caption "trái + phải = 2 × vỏ (163 + 189 = 2 × 176)" repeats the readout directly above it.
    **Fix:** Use "bánh trái (trong) / bánh phải (ngoài)" consistently, or switch to trong/ngoài in every scene with a turn. Replace the repeated caption with new information, for example "chênh 26 vòng/phút → hành tinh quay ≈18 vòng/phút".

15. **52–54 s final card: uneven layout and a short hold.** The heading uses two different sizes ("Vi sai: chia lực," is much larger than "cho hai bánh quay khác nhau"), so it looks like a styling error. The band y 1710–1920 is empty, and the card is on screen for only about 2.5 s.
    **Fix:** Set both heading lines in the same size, or make line 2 clearly a subtitle. Move the two track vignettes down by about 100 px, or enlarge them to fill y 1300–1850. Extend the card's hold to at least 4 s.

## What works

- **The numbers are consistent throughout.**
  - 16 → 69 teeth gives ≈4,31 : 1.
  - 3.794 / 4,31 ≈ 880 vòng/phút, and 114 × 4,31 ≈ 492 N·m.
  - 176 vòng/phút at 20 km/h matches 880 vòng/phút at 100 km/h.
  - 163 + 189 = 2 × 176, and −7 % / +7 % are correct.
  - Arcs of 14,6 / 16,9 m differ by 2,3 m, and the scrub of 1,15 m is half of that.
  - 0 + 262 = 2 × 131.
  - The bar lengths on the final card are in proportion to their values.
- **The final drive turns correctly.** The ring and pinion turn in opposite directions, and the yellow mesh arrow pushes the ring the right way. The caption about a cylindrical (helical) final drive in front-wheel drive is correct for a Vios transaxle.
- **Inner and outer wheel colours stay consistent.** Teal is always the inner (left) wheel and blue the outer (right), and every turn is a left turn with the inner wheel on the inside: in the hook, the step 4 ring track, the ending and the final card.
- **Red is used only for warnings:** "Trục liền", "Lết lốp", ≈1,15 m and the scrub ticks.
- **The cutaway labels at 19–21 s are short and correct.** Each label has a leader to the right part, and every label in the video stays inside the safe area (x 120–888, and x ≤780 below y 840).
- **Vietnamese diacritics are correct everywhere.**
- **The story order matches the brief.** The car vignette under each diff state (straight road, ring track, ice patch) links the mechanism to what the car does.
- **The final card's "Có vi sai vs Trục liền" comparison is clear,** with the axle icons and the scrub-tick tracks.
