# REVIEW1: independent review of renders/upload.mp4 (165.5 s)

## Verdict: FIX

The order of the story, the kinematics colours, the shift table and the audio are sound. Three render defects are plainly visible, and several sentences that carry the story (stall, blue stops/orange turns, weak launch, stator, jerk, oil to the pack, brake to the case) are not visible in the picture.

Method: whole film at 5 fps, viewed as sheets every 0.6 s; enlarged crops at the arrivals and scene changes; 10-15 fps on the stall, jerk, valve-body arrival and run camera; frame-difference scan of all 4,965 frames. Times are film seconds.

## MUST

**M1. Single-frame white flashes, 9 times.** 107.10, 133.43, 135.13, 138.90, 141.00, 143.07, 145.17, 154.17, 155.33 s (frames 3213, 4003, 4054, 4167, 4230, 4292, 4355, 4625, 4660).
- For exactly one frame the hatching washes out to white and the ghost case and sump turn bright, then return. In the valve-body scene it repeats about every 2.1 s and reads as flicker. It is also in final.mp4, so it is not an encoding fault.
- Likely cause (from reading the code, not tested): `nSamples()` in lt-world.js jumps from 1 to 4/8 for one frame when a phase-wrapped `gearAngles` value steps, and the blur path renders the hatch and transparent materials brighter than the direct path.
- Fix: base `nSamples` on unwrapped speeds, and make both render paths give the same colour (always use the accumulation target, or correct the hatch shader's output colour). Re-scan for one-frame outliers after rendering.

**M2. Flickering holes in the flexplate.** 26.6-30.6 s, large and centre frame for 4 s.
- The six large holes show jagged black/grey shapes that change every frame (surface fighting).
- Fix: cut real holes in the plate shape, or move the dark hole discs clear of the surface. Check at 27-30 s at full size.

**M3. Planet pins go through the output drum.** Clear at 125.2, 132.8, 133.4, 153.6 and 155.3 s.
- The rear carrier's pins stick out through the back wall of the green output drum, although carrier and drum turn at different speeds. This is the kind of error the owner rejected before.
- Fix: end the pins at the rear carrier plate, in front of the drum wall, with a visible gap.

**M4. The engine stall is not visible.** 17.4-19.3 s.
- Shaft and engine just come to rest; no shudder can be seen. "tắt máy" starts to appear at 19.0, is never fully opaque, crosses the shaft, and the scene is already fading by 19.2.
- Fix: finish the stop by "đứng" (18.3), give a strong engine shudder from "ghì" (18.1), and show "tắt máy" fully from "tắt" (18.8), clear of the shaft. Hold it at least 0.8 s by delaying the change to the fans to about 19.7.

**M5. "Cánh xanh đứng yên, còn cánh cam vẫn quay" cannot be seen.** 35.4-41.1 s.
- The wide shot makes each half of the converter section about 60-90 px across, and orange oil covers both wheels. A viewer cannot tell which one stopped.
- Fix: show the red brake briefly, then push in to the converter by "cánh xanh" (36.2). Put one bold mark on each wheel, blue still and orange passing it, and thin the oil.

**M6. The blades, and above all the stator, are not recognisable.** 30.6-54.3 s; stator 47.2-53.4 s.
- Orange and blue look like smooth ring segments, so the link to the fans is lost. The stator is a small grey stub behind oil, arrows and shaft; its label points to a dark gap. "Một vòng cánh nhỏ" is never seen as a ring of blades.
- Fix: on "vòng cánh nhỏ" (47.3-48.0) hide both arrows, fade the oil and show the full 16-blade ring from an open angle in a strong colour, then seat it. Use the same open or exploded view for orange (30.6) and blue (32.7). Anchor the label on a blade.

**M7. Weak launch, and the contrast with "gần gấp đôi", are not shown.** 44.2-45.9 and 51.1-54.2 s.
- Only a small blue tag on the shaft turns; no car or road wheel is in view. "≈ 2×" is readable for about 0.6 s (53.6-54.2) and its caption runs over the converter.
- Fix: show the road wheel or car creeping at "khởi hành rất yếu", then the same framing pulling away clearly harder at "lực kéo mạnh lên". Bring "≈ 2×" in on "mạnh" (52.9) and hold it at least 1.5 s, off the part.

**M8. The jerk is not visible.** 94.8-96.1 s.
- The car appears to cruise smoothly. A very small dip occurs at about 95.0-95.2 and is over before "giật" (95.6); the wheels keep spinning.
- Fix: start the jolt at 95.55 with about 3 times the nose-dive (4-6 px now, aim for 25 px or more), a short forward lurch against the road and two decaying bounces. Pull the camera back so the rear is not cut off at the left.

**M9. The brake is not shown holding a part to the case.** 110.2-113.3 s.
- Brake D floats in front of faint rails with a visible gap to the case. Its hub is not connected to any part at this point, so "giữ một món đứng yên vào vỏ" has neither the part nor the case. Clutch A and the brake differ only by colour.
- Fix: light a solid section of case and show the outer plates' splines in it. Mark the hub so it is seen turning, then stopping, as the pack closes. On the clutch, colour the two sides and show both turning together.

**M10. "Mở đúng van cho dầu chạy tới đúng chồng đĩa" shows no oil.** 144.3-146.9 s.
- The brown pipes do not change and no valve visibly opens. Pack E lights only at about 146.5, as the scene starts fading. The "van điện" leader crosses the gears.
- Fix: light one valve on "van" (145.0), run bright moving oil along its channel and pipe from "dầu" to "tới" (145.5-146.0), and light pack E on "đúng chồng" (146.2). Draw the flow over the parts if it is hidden.

**M11. The pump passes through the shaft on arrival.** 139.8-140.4 s.
- The pump housing rises from below with the valve body and crosses the converter neck and input shaft. It cannot be fitted that way, and the narration does not mention it.
- Fix: have the pump already in place from the first full view (120.4), or fade it in at its final position. Only valve body and sump should rise.

## SHOULD

- **S1. 42.0-53.0 s, oil arrows.** The long yellow arrow is unexplained and the red/green arrow sits by the shaft, not on the orange wheel it is said to hinder. Use one arrow at a time, from the blue exit to the orange inlet; red against, green with the rotation.
- **S2. 71.0-71.8 s, gear clash.** Flash, sparks and "rắc!" are visible, but no tooth breaks and the gears already overlap cleanly by 70.8. Stop them at first contact, kick them apart and throw off one or two teeth.
- **S3. 62.4-63.5 s, empty stage.** About 1.1 s with only a title. Bring the hill in at 62.4. The two flat blob cars also look much cruder than the rest; reuse the red car.
- **S4. 78.8-90 s, planetary cutaway.** A planet crossing the cut loses its pin and seems to float; the yellow marker hangs in the gap at 81.8. Do not clip the pins, keep a thin carrier outline, and use a marker that stays on the ring.
- **S5. 85.6-91.2 s.** The legend covers a planet. "108 ÷ 71" means nothing to a child; remove it and keep "≈ 1,5 lần".
- **S6. 96.3-113.4 s, view is mirrored.** The converter is on the right here but on the left before and after. Keep the engine on the left.
- **S7. 102.6-105.8 s, "pít tông" label.** The piston moves left but the pointer stays on the empty drum. Make the anchor follow it. Hide or dim the planets here; they pop in and out of the cut and draw the eye.
- **S8. 117-120 s, rear set.** Planets have empty bores and the carrier is almost invisible, so they appear to float. Show pins and a readable carrier.
- **S9. 121-137 s, letters A-E.** They appear only in the badge row, never on the packs. Put a small letter beside each pack as it lights.
- **S10. 126-137 s, results not shown.** "Số 1" appears at 127.0, after it is spoken (126.1). The wheel sits below y 1700 and is cropped, so slow, fast and reverse are not visible. Raise the wheel or add an output marker with a direction arrow.
- **S11. 137.4-146.4 s, one pack lit.** Only A is lit, against "đúng hai chồng". Start in a real gear, for example 3 (A + B), then change B to E for gear 4.
- **S12. 126-155 s, loose rod.** The thin park-pawl rod by the output shaft is attached to nothing. Hide it or connect it.
- **S13. 2.3-5.0 s, pedals.** Only the accelerator lights on "hai bàn đạp", and the brake arm runs into the subtitle. Light both and lower the shot. The pedals are plain blocks; add rubber ribs and a hinge.
- **S14. 0.6-2.2 and 5.2-5.9 s.** The gear caption covers the car roof; the counter reaches only 4 while the line says six. At 5.8 a tree is behind the title.
- **S15. 6-19 and 34.5-41 s, composition.** Engine partly behind the title, small wheel at the far left, large empty area. Move the group down and right, and enlarge the wheel.
- **S16. 91.6-94.6 s.** The clamp's rod runs behind the title. Lower the setup.
- **S17. 149.2-149.8 s, run camera.** The engine block fills about half the frame while the oil it should show is at the right edge, partly beyond x 960. Shift the path toward the converter.

## Checked and accepted

- **Converter layout and lock-up:** cover on the flexplate, turbine on the engine side, impeller on the far side, stator at the inner radius. The lock-up disc arrives on "đĩa" and the oil fades as it closes.
- **Planetary set:** sun, planets and ring arrive on their words and look correctly meshed. Held red, input orange and output green are right; the carrier is slower than the ring.
- **Axial order and shift table:** A, E, B with C around it, centre support, D, rear set. Settled gears seen match the table: 1 AD, 2 AC, 3 AB, 5 BE, 6 CE, R BD. Gear 4 (AE) was seen only during its quick change.
- **Three front planets:** consistent in every scene where the front set can be counted. Not misleading for this audience: 3 is a valid count for 37/71 teeth, the ratio is unchanged and it matches the narration. No on-screen note is needed; do not present it as an exact 6HP26.
- **Continuous "run" move:** no cut from 147 to 155.5 s; engine, oil, gears and wheel follow the words.
- **Splices:** no visible jump at the documented joins (6.0, 41.2, 62.1, 71.9, 91.4, 96.3, 125.9 s).
- **Name:** first appears at about 156.6 s, after the reveal line starts. "Phát minh" was not seen on screen and is not in the page source, subtitles or facebook.md.
- **Text:** inside the safe area in the frames viewed.
- **Audio:** -15.0 LUFS, true peak -2.6 dBFS, no silence over 1 s at -40 dB. Stems: voice -16.2, effects -26.2, music -31.9 LUFS. Measured, not listened to. The three stand-in effects were skipped.
- **facebook.md:** 320 characters, exactly 5 hashtags without diacritics including #Animation, facts correct.
