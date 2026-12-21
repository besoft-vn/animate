# REVIEW2: Điểm mù xe tải

**Verdict: FIX.** One MUST is left, and it is a regression caused by the dashboard rebuild. It is a small, contained change. Everything else can ship.

I reviewed all 49 frames in dm2 and checked full-size extracts at 11.5, 15.6, 28.6, 55.6, 56.2, 56.8, 57.5 and 64 s.

## Round-1 MUSTs: status
1. **Steering wheel and dash (scene 4, 25.6–29 s): fixed.** The wheel now has a round hub, a rim and a spoke, plus a hood with 2 chrome-ring gauges, and it reads as a truck dash. The orange x-ray rider shows through the dash, under the windscreen line, and clearly reads as "hidden".
2. **Door view (scene 2, 8.1–12 s): fixed.**
   - The shot now shows the window frame, the sill, the door trim (2 grab handles), the A-pillar mirror and the street outside, so it reads as a cab.
   - "mép kính" points at the sill.
   - The ghost rider sits right under it and is clearly a seated person on a scooter. "bạn (bị che)" is anchored to the ghost.
3. **Mirror scene (scene 5, 35–44 s): fixed.**
   - The map is gone and the mirror is the only focal point.
   - The rider is seen in the mirror, grows larger as they come alongside, exits at the bottom edge, and then "✗ mất khỏi gương" appears.
   - The picture and the subtitle "Sát cửa phải: mất khỏi gương" now agree. The point reads in about 1 s.
4. **Scene 7 ✗ contact (about 55.6 s): fixed.** A red ring fires on the rider at contact, the rider turns into a red ghost, and the "chỗ bạn đứng" pin marks the spot. No mesh passes through the rider any more.

## MUST
1. **12.6–17 s, scene 2 front view: the driver has disappeared (regression).**
   - The new dash binnacle is huge and sits at head height in the cab. At full size it covers the driver's whole body.
   - The "eye" is now a beige ball resting on a dark box, so the 2,4 m sight line comes from an object, not a person. That breaks "người cho ra người".
   - A dash that tall would also block the driver's view forward, which contradicts the geometry the scene is explaining.
   - **Fix:** in the cab model, lower or shrink the binnacle so its top sits at or below the driver's chest (about 0.5 m under eye height), with the steering wheel tilted at chest height. The driver's head, shoulders and blue shirt must be visible through the windscreen as in round 1. Then re-check 25.6–29 s, since the same dash appears there.

## SHOULD
- **55.6–61 s, scene 7 ✗ panel:**
  - Once the ring fades, the red ghost stays drawn on top of the trailer roof as a small red smudge. At 56.8–57.5 s it looks like a paint stain.
  - Either keep a faint ring or outline around it until about 58 s, or drop the ghost behind the trailer (depth on) and let the "chỗ bạn đứng" pin carry it.
- **63–68 s, scene 8:** the builder says a double yellow centre line was added, but none is visible at 63.6–67.5 s (64 s checked at full size). The road still reads as a one-way road with the sidewalk on the left. Either make the centre line visible in-shot to the left of the rider, or leave it: a one-way multi-lane road is a plausible reading.
- **35–37 s, scene 5:** the first rider frame is very small (about 15 px at 540 width). Holding the "bạn" pin from the first frame (35.1 s) would help.
- **68.8–73 s, end card:** the third check mark and the footnote finish appearing at about 70.5 s, so the complete card is held for about 2.5 s. The card itself is on screen for about 4.2 s, which passes. Bringing the items in about 0.5 s faster would be better.
- **12.6–17 s, scene 2:** "mắt tài xế" was dropped, and with the driver hidden the sight line has no origin label. Restoring the driver (MUST 1) solves this.

## Passes
- **Rider:** reads as a person throughout the exteriors, with helmet, arms on the bars, legs and a seated pose on a recognisable scooter.
- **Truck:** the cab-over tractor shows its windscreen, grille, lamps, twin mirrors, exhaust stack and wheels, and pulls a ribbed container trailer with an underride bar. Shadows are present and wheels sit on the road.
- **Text rules:**
  - Titles are ≥64 px, with one subtitle each.
  - Each scene has one hero number: "≈2,4 m", "≈2 m", "≈1 làn", "0", "≈3,6 m" or "≈2×".
  - The "≈2×" is now clarified as "quãng dừng: xe tải / xe con".
  - The hero "4" was removed and the "≈2 m" box was moved off the driver.
  - "≈3,6 m" has a leader line, and the ✓ rider has a green ring.
- **Layout and language:**
  - Text stays in the safe box, with nothing in the Reels overlay zones.
  - The diacritics are correct, traffic drives on the right, and there are no logos.
  - The end card is re-broken as "Không thấy gương tài xế –" / "tài xế không thấy bạn.", with a 32 px footnote.
