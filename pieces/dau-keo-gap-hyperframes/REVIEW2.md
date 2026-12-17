# REVIEW 2: "Vì sao xe đầu kéo bị gập?" (independent review from frames only)

Source: 49 frames in `jkr2/` f001–f049 (one every 1.5 s, 540 px wide). Canvas coordinates below are frame px × 2.

## Verdict: FIX (one small overlap, about a 1-minute fix; everything else is ready to ship)

## Re-check of REVIEW1

| REVIEW1 item | Status | Evidence |
|---|---|---|
| MUST 1: gauge mirrored to match the tractor | **Fixed** | The pivot is on the right and the needle swings up and left: 23° in f026, 90° pointing left in f031. The needle and the cab now tilt the same way, and the readout matches the visible angle. |
| S1: 18 t vs 6 t in scene 2 | Fixed | f009–f011: a white ≈ 6 t arrow sits beside a grey "đầy 18 t" arrow about 3× longer, and the difference reads at once. |
| S2: one term for the brake | Fixed | f012–f017: "Phanh khí xả hãm" / "Phanh khí xả: chỉ hãm cầu sau". |
| S3: opening question | Fixed | f001: "Vì sao xe đầu kéo bị gập?" |
| S4: rig too small outside | Fixed | f002–f006 and f043–f049: the rig is clearly the subject. The cab's right edge is at canvas x ≈ 945–955, still inside 960. |
| S5: 90 shown three times | Fixed | f032–f035: the large number is now "≈ 2 làn", and a red footprint band shows both lanes blocked. |
| S6: 25° far from the gauge | Fixed well enough | The tick glows when the needle crosses it (f026). The large "≈ 25°" number is still on the left, which is acceptable. |
| S7: comparison panels | Fixed | f036–f042: larger panels with live angles. The "nhả phanh" rig starts with locked red tyres (1°), drifts to 2°, then turns green and goes back to 0°. 90° vs 0° is held f039–f042 (about 4.5 s). The green border ends at canvas x 940. |
| S8: spray direction | Fixed | f001–f006: the spray now trails behind the wheels. |
| S9: "cầu chủ động" leader line | Fixed | It now points between the two drive wheels (f009). |
| S10: small text ≥ 30 px | Acceptable | The tags and secondary lines read at about 30 px. |

The physics is still correct: only the drive axles lock, the push arrow runs along the trailer axis into the kingpin, and the tractor turns about the kingpin. The story order and the end card (f047–f049, at least 4 s) are fine, and the Vietnamese spelling is correct throughout.

## MUST

1. **The cab covers the live angle number in the "giữ phanh" panel (f037–f039, worst at f038 "47°").** As the cab swings left and up, it is drawn on top of the angle box at the top-left of the panel, so the "°" and part of the "7" disappear. At this moment that number is the main information on screen.
   **Fix:** move both panels' angle numbers to the bottom-left of their panels (about canvas y 1350–1400). That road area is empty in both panels at every angle. Alternatively, draw the number box above the vehicle layer and keep the cab's swing clear of it.

## SHOULD (optional)

1. **Scene 2 (f009–f011): the two leader lines are crowded.** The "chốt kéo" and "cầu chủ động" lines are long, nearly parallel, about 25 px apart, and end right beside the 18 t arrowhead. Shorten them, for example by placing the labels lower and to the right, about canvas y 900–960 beside the cab, so they do not crowd the arrows.
2. **The tractor's right tyres are clipped by the red panel's border at 90° (f039–f042).** Shift the rig in the "giữ phanh" panel about 10 px left, or zoom out slightly.
