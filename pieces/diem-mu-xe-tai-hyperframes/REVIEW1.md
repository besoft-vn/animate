# REVIEW1: Điểm mù xe tải

**Verdict: FIX**

I reviewed all 49 frames at 540 px and checked full-size frames at 4.5, 9.5, 15.6, 27.5, 31.5, 38.5, 57.5, 59 and 71.5 s.

The exterior models pass the "người cho ra người, xe cho ra xe" test:
- **Rider:** the helmet, arms on the bars, legs and a seated pose all read clearly on a recognisable scooter.
- **Truck:** the cab-over tractor shows its windscreen, grille, lamps, twin mirrors, exhaust stack, wheels and shadows, and pulls a ribbed container trailer with an underride bar.

The weak points are the two cab-interior shots and one scene whose picture contradicts its claim.

## MUST fix

1. **25.6–29 s (scene 4, driver's view forward): the steering wheel is broken.**
   - The rim is a partial arc that stops in mid-air at the top.
   - The hub is a polygon with a spike sticking out.
   - The dashboard is one featureless dark slab.
   - In the 540 px frames this reads as a placeholder, which breaks the "xe cho ra xe" rule.
   - **Fix:**
     - Model a full torus rim with 3 spokes and a round hub, and set the near plane or camera so the rim is not clipped.
     - Add dash detail: an instrument binnacle with 2 gauges, a lighter dash-top edge and the A-pillars.
     - Show the bonnet line or wipers, so the "bạn (bị che)" marker clearly sits below a real dash edge.

2. **8.1–12 s (scene 2, driver's view toward the right door): the shot does not read as a truck cab, and the rider's hiding is not shown.**
   - The frame is dominated by a boxy brown passenger seat.
   - The door below the glass is a flat grey wall.
   - No right mirror and no door trim are visible.
   - The viewer cannot tell where they are within 1 s.
   - "bạn (bị che)" points at the seat.
   - **Fix:**
     - Turn the camera toward the right window so the window, the door panel (handle, armrest) and the right mirror arms are the focal point. Push the seat to the bottom-right edge or drop it.
     - Draw a translucent ghost or outline of the rider's helmet just below the glass line, so "invisible" can be seen.
     - Anchor "bạn (bị che)" on the ghost.

3. **35–44 s (scene 5, right zone): the mirror contradicts the claim.**
   - The map inset shows the rider entering zone 2 (about 41–43 s, f028–f029).
   - At the same moment the mirror inset shows the rider *larger and clearly visible* (about 1/5 of the mirror height). By then they are no longer "rất nhỏ".
   - **Fix:**
     - Hold the rider at a distance where they stay small in the mirror (≤ 1/10 of the mirror height). Tiny is the stated claim.
     - Or, once the map dot enters zone 2, slide the rider out of the mirror frame and swap the label to "mất khỏi gương".
     - Either way, the map and the mirror must agree.

4. **54–62 s (scene 7, ✗ panel): the trailer passes through the rider's mesh.**
   - From about 56 s (f038) through 61 s the rider sits on top of or inside the trailer body, visible at 59 s.
   - It reads as a rendering bug, not as danger.
   - **Fix:** stop the trailer sweep at contact, then flash a red impact ring or shake on "chỗ bạn đứng". Alternatively, fade the rider to a red ghost as the trailer arrives. The meshes must not interpenetrate on screen.

## SHOULD fix

- **12.6–17 s (scene 2, front view):** there are 4 text items: "≈2,4 m", "mắt tài xế", "mép kính" and "bạn". Merge "mắt tài xế" into the hero ("≈2,4 m – mắt tài xế") or drop it. The rider's right leg is splayed out like a long stick to a foot far off the bike; bring the foot down next to the footboard.
- **17–26 s (scene 3):** the hero "4" is only about 60 px tall at full size, smaller than the title. Make it ≥140 px, or drop it, since the badges already count to 4.
- **29–34 s (scene 4):**
  - "gương trước" has no leader line and floats over the windscreen. Remove it; the scene already has "≈2 m", "trước mũi" and "bạn".
  - The "≈2 m" box covers the driver in the windscreen, the one thing that proves "can't see". Move it right, over the road, beside the red zone.
- **35–44 s (scene 5):** the scene has three things competing: the map strip, the hero and the mirror. Large black interior shapes (seat or headrest) also sweep behind the mirror at 41–44 s. Keep the mirror as the focal point and either shrink the map to a small corner chip or drop it. Freeze or blur the background.
- **54–62 s (scene 7):**
  - The "≈3,6 m" pill floats at the right with no tie to the white measurement bar on the trailer at the left. Put the pill next to that bar or add a leader line.
  - In the ✓ panel, the rider is about 20 px, near the bottom border. Add a green ring or enlarge them so the "safe" answer reads in 1 s.
  - The road arrow shows through the trailer roof at 53–55 s (f036–f037), a depth issue. Render road markings below the vehicles.
- **63–68 s (scene 8):** "≈ 2× / quãng dừng xe tải" is ambiguous (2× what?). Say "quãng phanh ≈ 2× xe máy" or drop it so the overtake is the only idea. Also confirm the road layout: the left sidewalk sits about one lane from the rider with no centre line, so it may read as riding on the wrong side. Show a centre line or say it is a one-way road.
- **68.8–73 s (end card):**
  - The yellow and white colour split falls mid-phrase. Break the lines as "Không thấy gương tài xế –" (yellow) and "tài xế không thấy bạn." (white).
  - The footnote "Vùng mù: minh hoạ, số đo ≈" is about 26–28 px; raise it to ≥30 px.
  - The end card runs about 4.2 s, which is OK.
- **0–8 s (scene 1):** this scene is OK. The "bạn" label appears late (about 6.6 s); it could come in about 1 s earlier.

## Passes
- The timings match the brief: the comparison is held about 8 s and the end card about 4.2 s.
- Titles are ≥64 px, with one subtitle each.
- Text stays inside the safe box, and nothing important falls in the Reels overlay zones.
- The Vietnamese diacritics are correct throughout.
- Traffic drives on the right, and there are no logos.
- Shadows are present, wheels are on the road, and I saw no visible z-fighting on the exterior models.
