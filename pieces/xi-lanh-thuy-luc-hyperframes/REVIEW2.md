# REVIEW 2 — Xi lanh khí nén – thuỷ lực (vertical, 64.5 s)

Reviewer: independent visual pass over the 43 frames in `review2/` (f_000.3 … f_063.3, 1.5 s apart). I did not read the source.
Coordinates: frame px (540×960) first, full-res (×2) in brackets.

## Verdict: **SHIP**

There are no blockers left. The scene 4 comparison now reads at a glance: the air piston bottoms out and the oil block holds at the dashed line for about 3 s before "62×" appears. The scene 7 force arrow is out of the bottom overlay. The schematic beats in scene 6 are clean, with pump and tank first and the relief valve as its own beat.

The flow directions check out:
- Pump suction comes from the tank.
- Both T returns and the relief drain are violet and go into the tank.
- The spool positions match rod motion in ra, giữ and vào.
- In the whole-machine view the boom cylinders are red at the cap end while the boom rises.

All text sits in x 60–440 (120–880) and above y 620 (1240). The items below are polish. Five of them (S1–S4, S8) take a few minutes each and are worth doing before render.

## REVIEW1 items

| Item | Status | Note |
|---|---|---|
| MUST 1: scene 4 air sink obvious, hold before 62× | **Fixed** | Air piston bottoms out with crowded dots (f_027.3). The oil block stays on the dashed line. 62× arrives at f_030.3 after a hold of about 3 s. |
| MUST 2: scene 6 whole machine too small | **Partly fixed** | The cab is now in frame. Twin boom cylinders read well (~12 px thick, 24 full-res) and all 4 cylinders are visible. The machine is not scaled up, though. Tracks and the pump/tank box are cut at x=0 (f_049.8–f_052.8). The arm and bucket cylinders are still ~7 px. Downgraded to SHOULD S5. |
| MUST 3: scene 7 force arrow in bottom overlay | **Fixed** | Arrow at y 605–665 (1210–1330), f_058.8. The bucket stays above y 715. |
| MUST 4: scenes 1/7 machine small, cut at left | **Partly fixed** | Slightly bigger (~315 px tall) and the cab is fully in view. The counterweight and the rear of the tracks are still cut at x=0. Downgraded to SHOULD S5. |
| SHOULD 1: bucket fragment f_09.3, artefact f_15.3 | Fixed | |
| SHOULD 2: stroke dimension / label / Ø placement | Fixed | The label now sits at y≈300, clear of the subtitle. "Ø 120 mm" ends at x≈378. |
| SHOULD 3: scene 3 rod leaving frame | Mostly fixed | The rod eye stays in frame (x≈505, upper half) and the arrow tip is at x≈445. The lower 40 % is still empty (optional). |
| SHOULD 4: labels struck through by falling blocks | Fixed | But see new item S2. |
| SHOULD 5: spring jumping sides | Fixed | One spring at the right end, compressed in "vào". |
| SHOULD 6: rod still moving at "giữ" | Not verifiable | Piston x≈188 at f_037.8 ("ra") and ≈218 at f_039.3 ("giữ"). Probably still extending at 37.8, so confirm in preview that it freezes the moment the spool centres. |
| SHOULD 7: pump red line into violet box / 4th cylinder | Fixed | Twin boom cylinders are visible. The pump sits beside the tank. |
| SHOULD 8: cluster, relief drain colour, one part per beat | Fixed | Pump and tank come in at f_045.3, the relief valve at f_046.8. The drain is violet. |
| SHOULD 9: schematic → machine double exposure | Fixed | f_048.3 is clean. |
| SHOULD 10: title size | OK | Unchanged. |

## New MUST

None.

## New SHOULD

1. **f_054.3: the hero number "439 L/phút" is crossed by the arm and its cylinder** while the camera starts moving into scene 7. Fade the number (and title) out before the camera move starts, or start the move after the scene-7 title swap.
2. **f_025.8: two empty dark label pills** sit under the subtitle (x 85–205 and 240–360, y 255–275). They show before the "khí 6 bar" / "dầu 373 bar" text appears. Fade the pills in together with their text, or drop the pills.
3. **f_027.3–f_033.3: a tiny yellow triangle at the bottom of the air cylinder** (x≈130, y≈700). It looks like the leftover head of a zero-length force arrow and reads as an artefact. Hide the arrow when its length is ≈0, or draw a short down-arrow labelled as collapse.
4. **f_055.8: the boom tip touches the subtitle band.** It sits at y≈248 under "thành lực", about 3 px from the text. Lower the dump pose about 20 px, or zoom the camera out slightly for that beat.
5. **Scenes 1, 6, 7: the machine is still cut at x=0** (tracks, counterweight, and in scene 6 the pump/tank box at x 0–38). Scale about 1.2× and shift right until the counterweight is in frame. The bucket reach in the lower half has room to x 480 (960); today it is at ≈465 max. If scaling is not possible, at least move the scene-6 pump/tank badge fully into frame. The arm and bucket cylinders in scene 6 would benefit from a thicker stroke (≥10 px, 20 full-res).
6. **Scene 6 dimmed body (f_049.8–f_054.3) is drawn with opacity**, so the boom, arm and hoses show through each other at the boom/arm joint (x 380–440, y 400–640). It looks like a ghost double. Use an opaque darkened fill instead of transparency.
7. **f_010.8–f_012.3: the Ø dimension ticks** (x 145–180, y 605–630) look like a small white sparkle before the "Ø 120 mm" text appears. Bring the ticks in with the text.
8. **Spelling consistency.** The video uses old-style accent placement ("thuỷ") but new-style "khỏe" (f_025.8 on). Change it to "khoẻ" to match. Also write "Ø 120" the same way in scene 2 and in the scene 4 subtitle ("Ø120").
