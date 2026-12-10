# REVIEW2: phanh-khi-nen-hyperframes (from frames only)

**Verdict: FIX.** One text-only blocker, in scene 7. The scene 6 blocker from round 1 is fixed, and all the SHOULD items are fixed or mostly fixed. Pixel values are in 540-px frame units (×2 for 1080).

## REVIEW1 items

| # | Item | Status |
|---|---|---|
| MUST 1 | Scene 6: snap not visible, red hose turns yellow, rig off the right edge | **Fixed.** Close shot at 49.5; red ends stay red and whip; yellow stays yellow; flash ring; rig ≤ 468 px wide at 51.3–52.8; trailer's 3 chambers turn yellow with "bình hơi rơ moóc". |
| S | Scene 3: rod and spring difference | **Fixed.** Rod ends at x≈148 vs ≈108 (40 px apart); spring ≈70 vs ≈115 px. |
| S | Scene 7: rig cut off, small dots | **Fixed.** Whole rig fits x 20–462; 6 visible positions pulse with large rings (57.3–58.8). |
| S | Scene 7: subtitle vs picture | **Not fixed, and now wrong.** See MUST 1. |
| S | Scene 5: title vs callout | **Fixed.** "Đạp sâu, phanh mạnh"; "đạp ½ → ≈3 bar" (39.3) then hero "≈6 bar". The 0,6 s tag has timing problems (SHOULD 2). |
| S | Scene 4: ghost chamber, "xả nước" | **Fixed.** Ghost chamber ends at x≈428; "xả nước" is light blue and readable at 36.3 (still dim at 34.8, acceptable). |
| S | Scene 1: title repeats the hero number | **Fixed.** "Dừng bằng không khí" + hero "48 tấn". |
| S | Scene 6: pink label contrast | **Fixed.** Dark pills behind both hose labels. |
| S | Scene 3: "khí nén giữ" leader | **Fixed.** Leader at y≈568, clear of "lò xo" (y≈611); the two leaders do not cross. |

Mechanics still hold: the service rod and the spring push the same way (arrows point left towards the slack lever in scenes 2 and 3); the S-cam spreads the shoes and the shoes turn yellow on contact; turning vs locked wheel reads at once; the colour code is consistent everywhere.

## MUST

1. **Scene 7, 54.3–63.3: the subtitle "mất hơi, 12 bầu tự phanh" is factually wrong and contradicts the hero.** On a 6×4 tractor the steer axle has service-only chambers with no spring, so at most 10 chambers (4 drive + up to 6 trailer) apply by spring when air is lost. Also, the hero sub "cùng nhận hơi trong ≈0,6 s" and the yellow pulses show *service* braking, not air loss. Fix (text only), either:
   - sub → **"đạp phanh: 12 bầu cùng ăn"**, so it matches the hero and the pulses (preferred); or
   - keep a spring-brake message and make it correct, e.g. "mất hơi: lò xo tự phanh". In that case, change the hero sub so it no longer says "nhận hơi".

## SHOULD

1. **Scene 6, 49.5–50.0:** after the snap, both label leaders ("dây đỏ: cấp hơi", "dây vàng: tín hiệu") point at empty air where the hose used to be. At the snap, either swap the red pill to "đứt!" / fade both pills within ≈0.3 s, or move the leaders onto the hanging ends. Two smaller points: the flash ring is a dull dark-red disc, so make it brighter (more saturated red, ≈1.3× larger, quick scale-out). The pale puffs come from the wheel/road area (x≈20–60 and 260–310, y≈580–670), not from the open red hose end (x≈55/235, y≈490). Move one puff to the red hose mouth.
2. **Scene 5, 43.8–45.3:** the "hơi tới bầu trong ≈0,6 s" tag is still faint at 43.8 and gone at 45.3, so it shows for less than about 1.5 s. Start it around 42.5 and hold it ≥ 2 s. Also, at 45.3 the pedal is released and the chambers are grey, but "≈6 bar / đạp hết chân phanh" is still at full strength. Dim the hero together with the release, or hold the applied state until the cut.
3. **Scene 1, 6.3–7.8:** the truck drifts right while it brakes, and the cab front and headlight reach x≈481–487 in the lower half (limit 480). Shift the rig ≈15 px left or stop the drift earlier.
