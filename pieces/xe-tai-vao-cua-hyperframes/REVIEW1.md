# REVIEW1: xe tải vào cua (reviewed from frames only, review1/f_*.png)

## Verdict: SHIP (no blockers; SHOULD items are polish)

The main point comes across. Wheel trails are smooth and clearly coloured by group (cyan, yellow, violet). In every turning frame the inner trailer trail runs inside the inner front trail and never touches the kerb. The 3,6 m crescent (16.8–18.3) reads at a glance. Turning-centre geometry is plausible (19.8–27.3): the radius lines from both front wheels and the drive axle meet at one point, that point sits on the drive-axle line, and the inner wheel (21,7°) is steered harder than the outer (18,2°), with each label on the correct wheel. Tridem drag arrows point the right way: the front axle is pushed toward the inside (SE) and the rear axle toward the outside (NW). The wheel count is 2 + 8 + 12 = 22, drawn as dual tyres on the axles. The 6,5 m / 2,5 m arrows match in proportion (≈2.6×). Vietnamese spelling and diacritics are correct throughout. All text sits inside x 60–444 and y 140–620 (scaled), so nothing important falls in the Reels overlay zone.

## MUST
None.

## SHOULD
1. **28.8–34.8, scene 4: the ≈6° is not anchored to the wheels.** The orange and white reference lines sit at the trailer's front-right edge, far from the tridem, so the viewer cannot tell what the angle measures. Two of the four arrows also sit on top of the tyres. Fix: draw the two lines (wheel heading vs. actual travel direction) through the front axle's inner dual and place ≈6° next to it. Move the arrows just outside the tyres.
2. **37.8–43.8, scene 5: the before/after difference is carried only by the numbers.** The two panels look almost the same: the scrub bands are similar and the lifted axle is just a hatched outline. Fix: make the black scrub band visibly thinner or shorter on the right panel, add drag arrows scaled 2:1 (long on the left, short on the right), and give the lifted axle a small shadow offset or "nhấc" tag so it clearly reads as off the ground.
3. **45.3, scene 6 opening: the truck body sits at y 610–960 (scaled), mostly below y 750.** Fix: start the truck about 150 px (scaled) higher, or pan the camera, so it stays above y 750.
4. **49.8–54.3, scene 6: the motorbike slides backwards (south) out of the sweep while it faces north,** so it looks like it is reversing. Fix: either keep it in place and flash it when the trailer arrives, or fade it out and leave the dashed "ghost" box, without the motion.
5. **46.8–54.3: the timer is formatted inconsistently.** It reads "+1,1s", "+2,6s" and "+4,1s", then "+4,8 s" with a space. Fix: use one format throughout, "+4,8 s" with the space.
6. **58.8–64.5, scene 7: there are artefacts on the swept-corridor fill.** The outer edge has a saw-tooth fringe near the apex at about (130–200, 375–395) scaled. The fill also stops with a hard edge at y ≈ 855 while the trails continue below it. Fix: smooth the outer outline (use more samples, or `stroke-linejoin: round`) and fade the fill out at its tail.
7. **64.5, ending: there is no closing summary card,** which the channel rule asks for ("phần kết… thẻ kết một câu tóm vai trò"). Fix: during the final hold, add a one-line takeaway, e.g. "Xe dài vào cua: bánh sau đi vòng trong — tránh xa góc trong".
8. **9.3, scene 1 (minor): the 12 trails overlap into roughly 6 visible lines,** because each pair of trailer axles on a side shares almost the same path. That is acceptable. Optionally thin the trailer trails a little so the cyan and yellow lines stay readable where they cross.
