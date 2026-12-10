# REVIEW2: "Vì sao xe tải càng nặng càng phải có nhiều bánh xe?"

Reviewer: an independent visual pass (round 2) over all 42 frames in `review2/` (0.3 s to 61.8 s, every 1.5 s). Frames are 540 px wide. Coordinates are given in frame px, with full-res px in brackets (×2).

## Verdict: SHIP

Both round-1 MUST-FIX items are fixed. Most SHOULD-FIX items are fixed too. No new blocking issue turned up. The items left below are polish.

## Round-1 items

### MUST-FIX

| # | Item | Status | Evidence |
|---|------|--------|----------|
| M1 | Scene 7 ladder unreadable; too many labels; two main visuals | **PASS** | The ladder is gone. The ending is now one visual: the rig with a column of 8 yellow blocks over each of its 6 axles. The column groups (3 + 2 + 1) match the axle groups, and a small arrow under each column points down to its axle. There is one hero, "≈8 tấn/trục" (yellow, about 40 px tall in the frame, i.e. 80 full-res, at y 350–390, i.e. 700–780). It has clear space above the columns. The subtitle no longer repeats the hero ("đường bền lâu, xe chở được nhiều"). The 6 columns are the same height, so "evenly spread" reads in under 1 s. Each block is about 14 px (28 full-res), too small to count on a phone, but the viewer does not need to count: the hero gives the number. Not cluttered. |
| M2 | Scene 4 before/after fused into one 40 t trailer | **PASS** | The two bogies are now separate, with a gap of about 45 px (90) and their own decks (f_25.8–f_31.8). They are labelled "1 trục" and "2 trục". Once ÷8 lands, the "before" side (blocks, wheel, 16 squares, label) dims to about 40% (f_30.3, f_31.8). The pose and scale match scene 3. Reads as a clean side-by-side. |

### SHOULD-FIX

| # | Item | Status | Notes |
|---|------|--------|-------|
| S1 | Scene 5 uneven dual load / dashed slots | **PASS** (minor leftover) | The duals now carry 2½ + 2½ (two blocks plus a half block each, f_36.3–f_40.8). The single tyre carries 5 blocks: the top 2 turn red, it is marked "quá tải", and the tyre turns red. The dashed outline slots still show above the single tyre before the load drops in (f_33.3, f_34.8). They are brief and harmless. |
| S2 | Scene 6 needs a "why" | **Partly open** | The subtitle now says "cầu cân bằng chia đều tải cho 3 trục" and a road bump travels under the bogie (see N2). The scene still never says the benefit as a number. The hero is "24 tấn", and the viewer never sees "8 t per axle" or a comparison here, so 24 t on 3 axles can still look like less than 3 × 10 t. The ending's "≈8 tấn/trục" partly makes up for this. |
| S3 | Scene 1 wheels too small | **PASS** | There is now a push-in and pan during the count: cab and drive axles first, then the trailer (f_01.8–f_06.3). Wheels are about 50 px (100), and white highlight rings mark each group as it is counted. |
| S4 | Cab crosses x 960 in the lower half | **Mostly PASS** | The ending cab nose is at x≈474 (948) (f_61.8). It still pokes to x≈490 (980) at y 510–650 (1020–1300) during the scene 1 pan (f_03.3). This is brief and not important content. |
| S5 | Scene 3 "1×" under 30 px | **PASS** | The label is now about 20 px (40) tall and red, paired with "16×" (f_18.3–f_22.8). |
| S6 | Scene 2 title over the light container during the zoom | **PASS** | During the zoom the container is darkened behind the text (f_09.3), so the title stays readable. |
| S7 | Scene 5 frame-edge drift | **Mostly PASS** | At f_40.8 the break-line sits at x≈18 (36), just under the 40 px target. It is no longer cut off. |
| S8 | Scene 4 ghost of the previous axle | **PASS** | f_24.3 shows only the 20 t axle and its 16 squares. No leftover 10 t axle. |
| S9 | "22 bánh" in yellow | **PASS** | The counter is white. |

## New issues

All are SHOULD-FIX. None blocks shipping.

- **N1. The ending has no "better" cue in green, and the rig is fairly small** (f_55.8–f_61.8).
  - The result frame is all yellow and blue. The benefit ("đường bền lâu") appears only as a small grey subtitle.
  - Option: tint the hero, or add a small green ✓ / "≤ 10 t ✓" beside it, to tie back to scene 2's limit. That would make the ending read as "within the limit, so good" rather than just "≈8".
  - The rig still sits low (y 570–690, i.e. 1140–1380) with an empty road below it. Raising and enlarging the whole group by about 10–15% would make the axle-to-column link clearer on a phone. Optional.
- **N2. The scene 6 equaliser bump is too subtle and can be misread** (f_45.3–f_49.8).
  - A small hump (about 10 px, i.e. 20) runs right to left under the tridem. But the wheel over it barely rises, and the load stacks stay at 8/8/8, so the "equaliser keeps the shares equal" idea does not land.
  - Scene 3 taught "road shape = damage" with its dent, so a raised road bump may read as road damage instead.
  - Either make the bump clearly an obstacle (bigger, with the passing wheel visibly lifting while the stacks stay equal and a short "vẫn 8 · 8 · 8" flash), or drop it.
- **N3. Scene 4 label count** (f_28.8–f_31.8). The scene carries "1 trục", "2 trục", "16×", "2×" and the hero "÷ 8", which is 4 labels plus the hero. That is slightly over the 2–3 rule but still clear, because the "before" side dims. Optional: drop "2×", since the ÷8 hero already says it.
- **N4. Scene 4 rig edge** (f_31.8). The rear wheel of the "2 trục" bogie reaches x≈488 (976) at y 470–580 (940–1160), touching the x > 960 lower-half zone. Shift the stage about 15 px (30) left. Minor.

## Checks passed

- Title plus one subtitle in every scene, and one hero number per scene: 22 bánh, ≤ 10 tấn, 16×, ÷ 8, ≈3 t/lốp, 24 tấn, ≈8 tấn/trục.
- Text stays within x 120–888 full-res. Heroes below y 840 stay at x ≤ 760, except "≈3 t/lốp", which ends at about 880 but sits at y≈570 (above 840).
- All important content is above y 1500. The deepest content is the damage squares at y≈1390.
- Colours: yellow for load, red for damage and overload, green for ÷ 8.
- The "quá tải" diacritic renders correctly (checked at pixel level).
- The ending's final layout holds from about 55.8 s to 62.5 s (about 6.7 s, at least 4 s).
- Comparisons in scenes 3, 4 and 5 are held for 3 s or more.

## MUST-FIX

None.
