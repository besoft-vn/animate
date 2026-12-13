# REVIEW3: Phanh động cơ xe tải (v2, final.mp4 98.5 s)

**Verdict: FIX.** Two small but central fixes, both in the 37–58 s stretch. Everything else is ready to ship.

The pump demo now answers "why does it brake". Both rounds are physically right. Round 1: press with the hose blocked, then the handle springs back and the hand gets its effort back ("trả lại"). Round 2: press to the bottom, lift the finger, the air escapes and the handle stays down. The ghost-handle comparison at 33–36 s ("lần 1: bật lên / lần 2: nằm im") shows the difference in under a second. The "SỨC CỦA … " bar carries over from the pump to the cylinder ("SỨC CỦA TAY" → "SỨC CỦA BÁNH XE", yellow fills, green returns, red is lost), and the "bình thường: trả lại / có phanh: bay mất" comparison mirrors the pump. That is the right structure. What still breaks it for a 10-year-old is the moment the analogy should click: the exhaust valve opening.

## MUST-FIX

1. **52.8–57.2 s: you can't see the exhaust valve open, and the gas waits about 3 s before it escapes.**
   - From about 54.2 s the brake rocker and the exhaust valve turn yellow, but the valve head moves by no more than about 2 px. I measured its lower edge at y 811–813 from 54.0 s to 58.5 s.
   - The compressed (orange) gas stays in the cylinder until about 57.2 s.
   - So a child sees a "valve that is open" with the gas still trapped behind it, and never sees an opening at all. The "vẽ phóng đại" (drawn exaggerated) label promises an exaggerated gap that isn't there.
   - Fix:
     - Hold the valve closed (yellow highlight is fine) while the narrator says "…đúng lúc khí bị ép chặt nhất" (about 55–56.4 s).
     - At about 56.9 s ("Khí phụt ra"), drop the valve head clearly, by 20–30 px at 1080 width, so a visible gap opens.
     - Start the gas jet through that gap on the same frame, so the opening and the escape happen together.

2. **37–57 s: the "ngón tay" (finger) ↔ "xu páp xả" (exhaust valve) mapping is missing. This is the key link.**
   - The cylinder scene maps "bơm ≈ xi lanh" (pump ≈ cylinder) and "cán bơm ≈ pít tông" (pump handle ≈ piston).
   - Nothing on screen or in the narration says that the closed valves are the finger blocking the hose, or that opening the exhaust valve is lifting the finger.
   - Without that link, the child has to work out on their own why the pump demo explains the engine.
   - Fix:
     - At about 39–41 s, add a third label, "xu páp đóng ≈ ngón tay bịt" (closed valve ≈ finger blocking), on the closed valves. Draw a finger on the mini pump icon.
     - At about 56.9 s, show the mini pump icon again next to the cylinder, with the finger lifting and air puffing out, labelled "≈ nhấc ngón tay" (≈ lifting the finger).
     - Optional: add to the narration line "open": "…giống như nhấc ngón tay khỏi ống bơm" ("…like lifting your finger off the pump hose").

## NICE-TO-HAVE

- **27.3–28.5 s:** round 2's press starts while the title and narration are still on "Gần như hoà / ép rồi lại được trả". Start the press at "Giờ ép xuống…" (28.5 s).
- **31.9–33.0 s:** in round 2 the hand still holds the handle while the narrator says "cán bơm nằm im" (the handle stays still), so it can look as if the hand is holding it down. Lift the hand off at 32.4 s (same gesture as "Buông tay ra" in round 1) so the two rounds differ only in the finger.
- **Both rounds:** the hand-effort bar ends empty either way, and only its colour shows "returned" or "lost". Consider showing green flowing back into the hand in round 1, the same way the red dots leave through the hose in round 2.
- **83.9–86.0 s:** the "≈½" bars (exactly half: 96/193 px ✓) are on screen for only about 2 s and cut away about 0.5 s after "một nửa". Hold them about 1 s longer.
- **55–57 s:** the leader line for "ép chặt nhất" (squeezed hardest) runs straight through the piston. Route it around the cylinder wall.
- **74–76 s:** the small cool-drum icon ("tang trống vẫn mát", the brake drum stays cool) sits on top of the engine's top-right corner. Move it to a clear spot.
- **65–68 s:** the wheel rim reaches about x 1000 in the lower half, a little past the x > 960 limit. Move it about 40 px to the left.
- **0–4 s:** the hook says "xuống dốc" (going downhill), but the road looks almost flat. Tilt it a few degrees, as in the ending shot.

## Checked OK

- **Picture matches narration:** each sentence lines up with its beat (pump 13.3 s, press, back, lift/lost, cyl, drive, normal, pop/thrown, brake, six, peak, exhaust, straw, gear, moral). "Lực hãm" is drawn correctly: the wheel turns clockwise and visibly slows, and the yellow arrow points the opposite way.
- **Six cylinders (68.8–72 s):** the releases go 1-5-3-6-2-4 (cylinder 1 is on the right, marked with a badge). Pistons 1 & 6, 2 & 5 and 3 & 4 move as pairs. The release happens at the top of each stroke. The slow start speeds up to real speed with a "tốc độ thật" (real speed) tag.
- **Exhaust brake:** the butterfly flap (van bướm) is in the exhaust pipe and has a small gap ("khe hẹp").
- **Numbers vs research:** ≈10 km, 40 t, > 260 °C, 95 lần/giây ở 1.900 v/ph, 540 vs 450 hp (bar ratio 0.83 ✓), ≈½. "≈" is used where the research marks a figure as uncertain.
- **Ending:** the moral card is fully shown from about 93 s to 98.5 s, a hold of about 5.5 s.
- **Text:** no text overlaps or clipping found. All text sits inside y 288–1248 and x 120–888, and nothing important is below y 1500.
- **Vietnamese:** natural and right for a grade-5 child.
