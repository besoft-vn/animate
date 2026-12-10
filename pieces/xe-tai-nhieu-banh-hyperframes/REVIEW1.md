# REVIEW1: "Vì sao xe tải càng nặng càng phải có nhiều bánh xe?"

Reviewer: an independent visual pass over all 42 frames in `review1/` (0.3 s to 61.8 s, every 1.5 s). The frames are 540 px wide. Coordinates are given as frame px, with full-res px in brackets (×2).

## Verdict: FIX

The piece is mostly strong. Load blocks and damage squares match the numbers in every scene: 10 t = 10 blocks, 20 t = 20 blocks, 1 vs 16 squares, 16 vs 1+1 squares, 24 t = 3×8 blocks, and 5 t on a single tyre vs 2+3 on the duals. The colours follow the rules. The scene 3 and scene 4 comparisons read in about 1 s and are held for 3 s or more. The ending holds for about 6.7 s. Two problems block shipping:

- The closing ladder in scene 7 is too small for a phone and carries too many labels.
- In scene 4, the before and after are fused into one trailer that looks like it carries 40 t.

## Per-scene table

| # | Time | Title / hero | Main visual size | Verdict | Notes |
|---|------|--------------|------------------|---------|-------|
| 1 | 0–6 | "Sao xe tải lắm bánh thế?" / counter 2→10→18→22 bánh | Rig 455×110 (910×220); wheels about 30 px across (60) | OK, should-fix | The count is correct (2 + 8 + 12 = 22) and the highlight rings work. Wheels are small on a phone. The empty band from y 300–440 (600–880) is only partly filled by the counter. The cab reaches x≈487 (974) in the lower half. |
| 2 | 6.3–14 | "Luật tính từng trục" / ≤ 10 tấn | Zoomed trailer bogie, wheels about 110 px (220) | Good | The focus axle is lit and the others are dimmed. 10 blocks = 10 t. One "1 trục" label. At 9.3 the title sits over the green container during the zoom (low contrast for a moment). |
| 3 | 15–23 | "Chở gấp đôi, đường hỏng 16 lần" / 16× | Two axles, about 170 px wide each (340) | Good | Same pose, 10 vs 20 blocks, 1 vs 16 red squares, road dent under 20 t. Held 19.8–22.8 and beyond. The "1×" label is about 14 px tall (28), under the 30 px minimum. |
| 4 | 24–32 | "Chia ra 2 trục" / ÷ 8 (green) | Trailer with 3 axles spanning x 30–520 (60–1040) | MUST-FIX | The numbers are right (16 vs 1+1 = 2). But the 20 t "before" axle and the 10+10 "after" pair sit on one continuous deck, so the viewer sees one 3-axle trailer with 40 t on it. The "before" side is not dimmed. |
| 5 | 33–41 | "Bánh đôi chia lực" / ≈3 t/lốp | End view; tyres 40×140 (80×280); assembly 400×260 (800×520) | OK, should-fix | The single tyre carries 5 blocks, turns red and is labelled "quá tải" (correct). The duals show 2 + 3 blocks with one empty dashed slot, so the 5 t looks unevenly shared. It should be 2.5 + 2.5. The stage below y 620 (1240) is empty, and the assembly drifts off the left edge at 40.8. |
| 6 | 42–50 | "Ghép trục thành cụm" / 24 tấn | Tridem, 450×160 (900×320) | OK, should-fix | 24 blocks as 3×8, and the 1,31 m spacing is proportional to the tyre diameter (good). The scene never shows *why* grouping helps: 24 t is less than the 3×10 t the viewer just learned. There is no before/after. |
| 7 | 51–62.5 | "48 tấn ÷ 6 trục" / ≈8 tấn/trục | Big rig again (910×220), plus ladder trucks about 105–185×35 (210–370×70) | MUST-FIX | The ladder maths is fine (16/2, 24/3, 30/4≈7.5, 48/6). But the trucks are tiny and there are 8 small labels plus a hero plus the rig, which makes two competing main visuals. The hero (y 490–530, i.e. 980–1060) almost touches the container roof (y≈550, i.e. 1100). The end hold of 55.8→62.5 (about 6.7 s) is good. |

Story flow works: outside → one axle → how damage scales → second axle → dual tyres → axle group → back outside. One part is added per scene. The only weak link is scene 6, where the reason for grouping is unclear.

## MUST-FIX

1. **Scene 7 ladder is unreadable on a phone and breaks the label rule** (f_52.8–f_61.8).
   - The ladder trucks are at x 220–405, y 290–480 in frame px (440–810, 580–960 full-res). Each one is only about 35 px tall (70) and their wheels are dots.
   - The labels "2 trục / 16 tấn" through "6 trục / 48 tấn" are about 16 px tall (32): 8 labels, against a limit of 2–3.
   - Together with the large rig below, there are two main visuals.
   - Fix by making the ladder the single main visual: trucks at least 2× bigger and stacked from y≈300–1000 full-res, one label per row such as "2 trục · 16 t" at ≥40 px. Dim or remove the big rig during the ladder, or drop the ladder and annotate the big rig's 6 axles with "8 t" each.
   - The hero "≈8 tấn/trục" (y 980–1060 full-res) also repeats the subtitle "mỗi trục ≈ 8 tấn". Keep one, and give the hero clear space above the rig.

2. **Scene 4's before/after is fused into one 40 t trailer** (f_25.8–f_31.8).
   - The 20 t single axle (x 60–190, i.e. 120–380) and the 10+10 axle pair (x 230–490, i.e. 460–980) share one deck. Only a seam at x≈205 (410) separates them, so it reads as one 3-axle trailer carrying 40 t.
   - Fix by splitting them into two separate bogies with a clear gap.
   - Dim the "before" (20 t / 16×) to about 40% once ÷8 lands, or label the two sides "1 trục" and "2 trục".
   - Keep the same pose and scale as in scene 3.

## SHOULD-FIX

1. **Scene 5: uneven load on the dual tyres** (f_36.3–f_40.8). The dual stacks at x 322–345 and 367–388, y 305–370 (644–690 / 734–776, 610–740) show 2 blocks plus an empty dashed slot next to 3 blocks. Show 2.5 + 2.5 (half blocks, or "2,5 t" under each tyre) so the claim "≈3 t/lốp rating, not exceeded" reads cleanly. Also remove the dashed empty slots, which read as "missing load".
2. **Scene 6 needs a "why"** (f_42.3–f_49.8). Add one comparison: for example, the same 24 t on one axle → red, versus spread as 8 t per axle → green. Or reword the subtitle so the benefit is stated, e.g. "3 trục sát nhau: mỗi trục chỉ ≈ 8 tấn". As it stands, 24 t for 3 axles looks like a penalty compared with scene 2's 10 t per axle.
3. **Scene 1: wheels too small for counting on a phone** (f_01.8–f_06.3). The wheels are about 30 px across (60) on a 910×220 rig, while the band y 300–440 (600–880) is empty. Consider a slight push-in or pan during the count (for example, the cab and drive axles first, then the trailer), or scale the rig to full width with less road margin. The counter "N bánh" (y≈465, i.e. 930) is fine.
4. **Scenes 1 and 7: the cab crosses x 960 in the lower half.** The cab nose is at x≈487 (974) at y 560–665 (1120–1330), and in f_61.8 it reaches x≈488. Shift the rig about 20 px (40) left.
5. **Scene 3: the "1×" label is under 30 px** (f_18.3–f_22.8). It sits at x 80–112, y 595–610 (160–224, 1190–1220) and is about 28 px tall full-res. Enlarge it to match "16×" (or at least ≥40 px) so the 1 vs 16 pairing reads as numbers, not just squares.
6. **Scene 2 zoom transition** (f_09.3). The title and subtitle (y 180–245, i.e. 360–490) sit over the light-green container top for a moment. Add a scrim behind the text or delay the title until the zoom settles.
7. **Scene 5 frame-edge drift** (f_39.3–f_40.8). The left axle's break-line and spring are cut at x 0–10 (0–20). Hold the camera still, or keep the whole single-tyre assembly at x ≥ 20 (40).
8. **Scene 4 transition** (f_24.3). A ghost of the previous 10 t axle and its "1×" square lingers at left (x 35–210, y 365–615) while the new title is already up. Shorten the overlap or fade it out faster.
9. **Scene 1 "22 bánh" is yellow.** Yellow is reserved for load/force. Use white, or a neutral accent, for counts.

## Checks passed

- Text positions stay within x 120–888 full-res. Below y 840, the text stays at x ≤ 760: "16×" ends at x≈600, "2×" at ≈750, "≈8 tấn/trục" at ≈600.
- All important content is above y 1500 full-res. The damage squares end at y≈1400.
- Colours: yellow for load, red for damage and overload, green for ÷8.
- Proportions: about 1 m tyres against 1,31 m spacing; a 40-ft container against the cab; the tractor's 3 axles and the trailer's 3 axles all sit plausibly.
- Comparisons hold for 3 s or more in scenes 3, 4 and 5.
- The ending holds for at least 4 s (about 6.7 s of static final layout).
