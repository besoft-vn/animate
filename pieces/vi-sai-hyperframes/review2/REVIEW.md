# Review 2: vi-sai-hyperframes `final.mp4` (1080×1920, 57 s)

I reviewed this from images only.

**Frames used:**
- `f_*.png` (every 1.5 s) and `sheet.png`.
- Full-resolution frames: `full_{2.5,6.0,8,12,16,20,25,30,33,38,44,48,53.5,56}.png`.
- Transition strips at 5 fps, ±0.8 s around each cut: `trans_{6.4,14.4,22,28.5,35.5,40,46.3,51.8}.png`.
- Crops: `crop_icons_{12,30}.png`, `crop_pinion_leader_20.png`, `crop_chain_51.3.png`, and `crop_spider_*.png` / `crop_topspider_*.png`.

**How I checked the spider motion:** I measured the stripe pattern frame by frame at 30 fps, using cross-correlation on rows across each spider and columns down each side gear, from 14 s to 47 s.

## Round 1 issues: status

| # | Issue | Status | Evidence |
|---|---|---|---|
| 1 | Side gears drawn outside the case at 16 s | **Fixed** | `full_16`, `trans_14.4`: both side gears sit inside the cavity from the first cutaway frame, with the half-shafts splined into them. |
| 2 | Bevel set reads as a "barrel" | **Mostly fixed** | It is now a flat section: spiders at top and bottom, side gears left and right, a vertical pin, and dashed lines meeting at the shared apex (20 s). Step 3: the spider stripes don't move at all from 23.0 to 29.0 s, so the spiders are fixed on the pin. Step 4: the spiders spin and have curved arrows. **Still open:** the side gears never turn. See new issue 2. |
| 3 | Pinion shaft drawn in the plane of a face-on gear | **Fixed** | `full_8`, `full_12`: the shaft is an end-on hub at the pinion, the dots circle the hub, and the teeth touch without overlapping. |
| 4 | Labels cover the parts at 10–13 s | **Fixed** | `full_12`: the dark plates are gone. "≈492 N·m" sits clear at the upper left, "Vành răng" has a clear leader, and "114 N·m" sits to the right of the pinion. "Bánh răng chủ động" is tight (its right edge is about 9 px from the ring teeth) but doesn't overlap. |
| 5 | Blank transitions with no titles | **Fixed** | Every cut is a cross-fade of about 0.4 s, and the new eyebrow and title arrive on the same beat (all `trans_*`). At 40 s the ring track fades out before the road fades in. |
| 6 | Empty lower 40 % at 7–13 s | **Fixed** | A road vignette with a car fills y 1400–1920. |
| 7 | Sublabels collide with the icons, and the icon looks like a Mercedes star | **Fixed** | `crop_icons_12/30`: 5-spoke wheel icons, the same icon for every value including 262, and no collisions. |
| 8 | Label plates over the drawing at 25–46 s | **Fixed** | No plates. The labels sit above the case at y≈735 with short leaders that don't cross any gears. There is one new small touch at 44 s (new issue 7). |
| 9 | Power drawn flowing into the stopped wheel | **Fixed** | `full_44`: no dots on the left shaft. A yellow torque arrow with "≈52 N·m" sits on it, and the dots flow only to the right shaft. |
| 10 | The no-differential scene still had a differential | **Fixed** | `full_38`, `trans_35.5`: the case and gears fade out, and one continuous grey shaft remains. |
| 11 | Colour rules | **Partly fixed** | The metal is now neutral grey in every step, and the ratio is white. **Still open:** the torque labels "≈492 N·m" and "114 N·m" and their leaders are orange (10–14 s), and the ending's "Vi sai" callout is orange (46–52 s). See new issue 4. |
| 12 | Hook: car on the centre line, leaders ahead of the car | **Fixed** | `full_2.5`: the car is in the right lane and each leader's dot rides on its front wheel. There is a new problem at the end of the hook (new issue 6). |
| 13 | Ending doesn't land | **Fixed** | `full_48`: the chain is laid out 3 + 3 with a bent connector, and "Bánh xe" lights up by 51.3 s. The road starts at y≈920, clear of the chain. The callout reads "Vi sai / 163 ↔ 189 vòng/phút" and the title "Vào cua êm, lốp không bị lết". "Ly hợp" is used. The scene holds about 5.4 s (46.4 to 51.8 s). |
| 14 | Wheel naming, and a repeated caption | **Partly fixed** | Naming is now consistent: trong/ngoài in the turn scenes, trái/phải on the straight and on ice. The old repeated caption is gone, but its replacement repeats the leader label directly below it (new issue 5). |
| 15 | Final card: mismatched heading sizes, short hold | **Fixed** | `full_56`: both heading lines are the same size and the card holds about 5 s (52 to 57 s). There is a minor leftover empty band (new issue 10). |

## Checks that pass

**Physics: spider direction.** In step 4 the top spider's visible face moves right at about 4.5 px/frame and the bottom spider's moves left. That is the correct sense for "left side gear backward, right side gear forward" relative to the case, and it matches the curved arrows.

**Physics: spiders on the straight.** The spiders hold still on the pin throughout step 3.

**Readouts.** All of these are consistent:
- 163 + 189 = 2 × 176, and −7 % / +7 %.
- 0 + 262 = 2 × 131.
- ≈1,15 m appears on both the 38 s readout and the final card.
- The bar lengths on the final card are in proportion: 163/176/189 out of 200 gives 81/88/94 %.
- 18 vòng/phút for the spiders is plausible for a 26 vòng/phút difference.

**Vietnamese diacritics.** Correct everywhere I checked: Truyền lực chính, Bánh răng hành tinh, Lết lốp, Ly hợp, tỉ số truyền, Vạn vật vận hành như thế nào.

**Safe area.** Every piece of text sits inside x 120–888 and y 288–1248, and below y 840 no text goes past x≈780.

**Colours.**
- Teal is the inner/left wheel and light blue the outer/right in every scene and on the track trails.
- Red is used only for warnings.
- Yellow is used for force: the mesh arrow, the front-wheel arrows and the 52 N·m arrow.

## New issues (priority order)

1. **20–22 s: the "Bánh răng chủ động" leader points at the wrong part.**
   - **Problem:** Its dot sits at about (322, 1313), on the lower section of the ring gear, just above the seam with the pinion (`crop_pinion_leader_20.png`). The pinion is the block at y 1330–1470 with the input shaft. The leader also runs through the dashed arrowhead.
   - **Fix:** Move the dot to about (330, 1400), on the pinion block. Route the leader below the arrowhead, for example from a label at y≈1230 down to the pinion's left face.

2. **29–36 s and 41–46 s: the side gears never turn, while the spiders spin.**
   - **Problem:** The stripes on the side gears show zero motion in every frame, so the spiders look as if they slip against stationary gears. The rule "left gear backward, right gear forward relative to the case" is never shown.
   - **Fix:** Scroll the stripes on the left (teal) side gear downward (backward) and on the right (blue) side gear upward. Match the speed at the mesh to the spider stripes, which move about 4.5 px/frame in the cornering scene. Run them at about 10× that relative speed in the ice scene.

3. **41–46 s: the spiders look slower on ice than in the turn.**
   - **Problem:** With 0 and 262 vòng/phút, each side gear runs ±131 relative to the case. That puts the spiders at roughly 180 vòng/phút, about 10× the cornering speed. Measured on screen, they crawl at about 1 px/frame, against 4.5 px/frame in the turn. This is very likely stroboscopic aliasing: the stripe pitch is about 45 px, so the true speed of about 45 px/frame looks almost still.
   - **Fix:** Replace the stripes during fast spin with a blurred or streaked texture that has no visible teeth, or pick a displayed speed that doesn't alias. Add a bold curved arrow and the label "hành tinh quay nhanh ≈180 vòng/phút".

4. **10–14 s and 46–52 s: orange used outside power flow.**
   - **Problem:** The torque labels "≈492 N·m" and "114 N·m" and their leaders are orange, and the ending's "Vi sai" callout is orange. The ice scene shows torque (52 N·m) in yellow, so the torque colour is also inconsistent across the video.
   - **Fix:**
     - Make both torque labels and their leaders yellow, to match 52 N·m.
     - Make the "Vi sai" callout white, keeping the 163 ↔ 189 line.
     - Also, at 19.5–22 s, the dashed cone-apex lines and the caption "các bánh răng côn chung một đỉnh ở tâm" are yellow, which isn't force. Make them white or grey.

5. **33–35.5 s: duplicate text.**
   - **Problem:** The caption "chênh ≈26 vòng/phút → hành tinh tự quay ≈18 vòng/phút" sits directly above the leader label "Hành tinh tự quay ≈18 vòng/phút".
   - **Fix:** Shorten the leader label to "Hành tinh tự quay", or change the caption to "chênh ≈26 vòng/phút giữa hai bánh".

6. **5.0–6.4 s, end of the hook: the leaders point off the frame.**
   - **Problem:** The car has left the frame by then, but the leader dots stay at the end of each trail, at x≈3 on the frame edge (`full_6.0.png`). The "Bánh ngoài 16,9 m" leader runs flat along the top of the blue arc and covers it.
   - **Fix:** When the car exits, re-anchor the leaders to the midpoints of the arcs, about (560, 880) on the outer arc and (470, 940) on the inner. Alternatively, stop the car while it is still on screen.

7. **41–46 s: a label touches the rotation arrow.**
   - **Problem:** The end of "trái · đứng yên" (x≈295) touches the dashed rotation arrow at x≈288.
   - **Fix:** Keep the right edge of the label block at x≤270, for example by dropping "trái ·" (the teal colour already marks the side), or move the block down 40 px, below the arrow's curve.

8. **29–40 s: the ring-track vignette is clipped at the bottom of the frame.**
   - **Problem:** The track reaches y≈1945. At 38 s the car and its red scrub ring sit at y≈1880 and are partly cut off.
   - **Fix:** Move the vignette up about 100 px. The band at y 1440–1500 is free.

9. **Counters show wrong values during cross-fades.**
   - **Problem:** Some readouts tween through values that don't belong to either scene:
     - 14.6 s: a ghosted "≈758 / 176".
     - 35.6–35.9 s: "163 + 189" next to "≈1,15 m".
     - 40.1–40.5 s: "0 + 0 = 2 × 0".
     - 46.5 s: a ghosted "176".
   - **Fix:** Set the new values at the cut, or start each tween only after the old scene has fully faded.

10. **52–57 s, final card: an extra colour and an empty band.**
    - **Problem:** "0 m · lăn êm" is green, a colour outside the palette. The band at y 1250–1450 is empty above the two track vignettes.
    - **Fix:** Set "0 m · lăn êm" in white so the red ≈1,15 m stays the only accent. Move the vignettes up to start at about y 1300, or enlarge them.

11. **Optional, 16–46 s: the side gears look too small.**
    - **Problem:** The side gears are drawn as narrow slivers and look smaller than the spiders. In a real differential they are larger.
    - **Fix:** Widen the side gears' cones a little, about 20 px toward the centre.

## Verdict

**Fix first, but only a short pass is needed.** 12 of the 15 round 1 issues are fixed, 2 are partly fixed and 1 is mostly fixed. The ending and the final card now clearly state the purpose ("Vi sai: chia lực, cho hai bánh quay khác nhau") and the result (163 ↔ 189 vòng/phút, 0 m vs ≈1,15 m of scrub).

Before shipping, fix issues 1 to 5:
- 1, a wrong leader, and 4, colours: a few minutes each.
- 2, the side gears turning: the main remaining physics gap.
- 3, the ice spin speed.
- 5, the duplicate text.

Issues 6–11 are polish and can follow in the same pass if there is time.
