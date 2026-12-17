# REVIEW 1: "Vì sao xe đầu kéo bị gập?" (independent review from frames only)

Source: 49 frames f001–f049 (one every 1.5 s, 540 px wide). Canvas coordinates below are frame px × 2.

## Verdict: FIX (one must-fix, small)

The story order is right: outside in the rain (f001–f006), rear axle (f007–f011), exhaust brake gripping vs. holding force (f012–f017), trailer pushing the kingpin (f018–f024), tractor yawing past 25° (f025–f029), 90° blocking both lanes (f030–f035), hold vs. release comparison (f036–f042), back outside (f043–f046), and an end card of about 4.4 s (f047–f049). Every scene has one title and exactly one subtitle (≤ 36 characters). Labels stay at 3 or fewer and each scene has one large number. All text is inside x 120–888 and y 288–1248, and nothing important sits below y 1500.

The physics is drawn correctly:
- Only the two drive axles lock. They are red, with a counter-clockwise braking arc on wheels rolling to the right, and the front axle keeps rolling.
- The trailer's push arrow points along the trailer's axis into the kingpin.
- The tractor turns about the kingpin.
- The gauge's red zone starts at about 25°.
- The gauge's degree readout matches the visible angle in magnitude (23° f026, 34° f027, 58° f029, 90° f031).

The comparison shows 90° against 0° in large text and holds for about 4.5 s (f039–f042). The Vietnamese spelling is correct throughout.

## MUST

1. **The gauge swings the opposite way from the tractor (f019–f035).** The tractor yaws counter-clockwise: the cab swings left and up, and at 90° it lies on the left. The gauge needle swings clockwise, from straight up towards the right. In a 1-second glance the needle and the cab tilt in opposite directions (f026: cab tilted left, needle tilted right; f031: cab pointing left, needle pointing right). The readout matches, but the shape on screen contradicts it.
   **Fix:** mirror the gauge so 0° points straight up and 90° points left. Keep the pivot at the right end (about canvas x 860, y 830) and sweep the arc up and to the left over about x 690–860, so it does not collide with the rig. Mirror the red zone (from 25°) and the 25° tick with it. The alternative, flipping the rig's yaw direction, would push the cab into the gauge at 90°, so mirroring the gauge is the cheaper fix.

## SHOULD

1. **Scene 2 (f008–f011): the 18 t vs ≈6 t comparison does not read.** "đầy: 18 t" is only a faint grey shaft above the white ≈6 t arrowhead, so the 3× difference cannot be seen in 1 s. Draw two separate arrows side by side, or show the 18 t arrow as a ghost first and then shrink it to 6 t. Make the 18 t arrow about 3× as long, label them "1×" / "≈ 3×" or "đầy 18 t" / "rỗng ≈ 6 t", and hold for about 2 s, as the 10/12 feedback asks for before/after comparisons.
2. **Scene 3 (f012–f017): the title and subtitle use different terms.** The title says "Phanh khí xả hãm" but the subtitle says "Phanh động cơ: chỉ hãm cầu sau". Viewers may think these are two different things. Use one term: subtitle "Phanh khí xả: chỉ hãm cầu sau" (the end card and scene 8 already say "phanh khí xả").
3. **Opening hook (f001–f006).** The question "Vì sao xe đầu kéo bị gập?" first appears at 69 s, on the end card. For the first 3 s a viewer only sees a small truck in the rain. Show the question for 1–2 s at the start (for example as the f001 title, then switch to "Đổ dốc trời mưa"), or open on a question card.
4. **The rig is small in the outside shots (f001–f006, f043–f049).** The truck is only about 180 canvas px tall at y about 1100–1280, and the band above it at y 300–1000 is empty rain. Push the camera in, for example scale about 1.4 with the tractor nearer the centre, so the rig is the obvious subject.
5. **Scene 6 (f031–f035): 90 appears three times.** It is in the title "Gập 90 độ", the large "90°" on the left and the gauge readout "90°". Drop the large left "90°", or turn it into the "chắn hai làn" fact (for example "≈ 2 làn"), which is the new information in this scene and has no number yet.
6. **Scene 5 (f025–f029): the "≈ 25°" number is far from what it refers to.** It sits on the left of the road, while the 25° red tick is on the gauge at the top right. Move it next to the red tick, or flash the tick when the needle crosses it (around f026–f027).
7. **Scene 7 (f036–f042): the rigs are small inside the panels, and the lower 40 % of the frame is empty road (y 1260–1920).** Make the panels taller (to about y 1450) and zoom each one onto the tractor plus the front half of the trailer, so the cab and the green/red tyres read clearly. Also consider letting the "nhả phanh" rig drift about 3° and then straighten (f037–f038). As drawn it never moves, so it reads as "nothing happened" rather than "releasing the brake brought it back". The green panel's right border reaches canvas x ≈ 962, which is borderline for the right-hand button column in the lower half. Pull it in to ≤ 940.
8. **Spray direction (f009, f016).** The rig is moving right, but most of the spray dots sit to the right of (ahead of) the drive wheels. Throw the spray behind the wheels (to the left) so the direction of travel reads correctly.
9. **"cầu chủ động" leader (f008–f011).** The line crosses the first wheel to point only at the second axle centre, and it runs past the corner of the "chốt kéo" line. Point it at the middle of the tandem pair, or use a small bracket under both wheels. Keep about 10 px of clear space between the two leader lines.
10. **Small text.** "minh hoạ" under "≈ 1 giây" (f019–f024) and the tags "chậm lại ×4" / "chậm lại · minh hoạ" are about 24–28 canvas px. Raise them to ≥ 30 px, or drop the duplicate "minh hoạ" under the number, since the top tag already says it.
